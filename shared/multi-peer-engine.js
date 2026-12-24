/**
 * Multi-Peer Network Engine powered by PeerJS (WebRTC DataChannels)
 * Supports 1 to 6 players star-topology (Host manages connections & broadcasts).
 * 100% serverless, zero-cost.
 *
 * Fixes:
 * - Explicit STUN servers so rooms connect across different networks more often.
 * - Host retries with a fresh room code when the ID is taken (and keeps listeners).
 * - Player slots are stable (never re-numbered mid-game on disconnect).
 * - onPlayerJoined fires once per client, when its name is known.
 */
class MultiPeerEngine {
  constructor(options = {}) {
    this.gamePrefix = options.gamePrefix || 'ludo';
    this.maxPlayers = options.maxPlayers || 6;
    this.onConnected = options.onConnected || (() => {});
    // Support both onPlayerJoined and onPlayerJoin callbacks
    this.onPlayerJoined = options.onPlayerJoined || options.onPlayerJoin || (() => {});
    this.onPlayerJoin = this.onPlayerJoined;
    this.onPlayerLeft = options.onPlayerLeft || (() => {});
    this.onData = options.onData || (() => {});
    this.onStatus = options.onStatus || (() => {});

    this.peer = null;
    this.hostConn = null; // Client side
    this.clientConns = []; // Host side: array of { id, conn, playerIndex, name }
    this.isHost = false;
    this.peerId = null;
    this.roomId = null;
    this.rawRoomCode = null;
    this.myPlayerIndex = 0;
    this.myName = 'Player';
    this._retriedId = false;

    // Window unload listener to cleanly release PeerJS session
    this._unloadHandler = () => {
      this.destroy();
    };
    window.addEventListener('beforeunload', this._unloadHandler);
  }

  _peerConfig() {
    return {
      config: {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
          { urls: 'stun:global.stun.twilio.com:3478' }
        ]
      }
    };
  }

  _makePeer(id) {
    const opts = Object.assign({ debug: 1 }, this._peerConfig());
    return id ? new Peer(id, opts) : new Peer(opts);
  }

  generateRoomCode() {
    const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  _nextSlot() {
    const used = new Set(this.clientConns.map(c => c.playerIndex));
    let i = 1;
    while (used.has(i)) i++;
    return i;
  }

  initHost(customCode) {
    this.isHost = true;
    this.myPlayerIndex = 0;
    this._retriedId = false;
    const rawCode = (customCode && customCode.trim())
      ? customCode.trim().toLowerCase().replace(/[^a-z0-9-]/g, '')
      : this.generateRoomCode();

    this.rawRoomCode = rawCode || this.generateRoomCode();
    this.roomId = `${this.gamePrefix}-${this.rawRoomCode}`;

    this.onStatus(`Initializing Host room: ${this.rawRoomCode.toUpperCase()}...`);
    this._createHostPeer();
    return this.rawRoomCode;
  }

  _createHostPeer() {
    if (this.peer) {
      try { this.peer.destroy(); } catch (e) {}
      this.peer = null;
    }

    const peer = this._makePeer(this.roomId);
    this.peer = peer;

    peer.on('open', (id) => {
      this.peerId = id;
      this.onStatus(`Room ready: ${this.rawRoomCode.toUpperCase()} (${this.clientConns.length + 1}/${this.maxPlayers})`);
    });

    peer.on('connection', (connection) => this._handleIncoming(connection));

    peer.on('disconnected', () => {
      if (this.peer !== peer || peer.destroyed) return;
      this.onStatus('Network dropped. Reconnecting...');
      try { peer.reconnect(); } catch (e) {}
    });

    peer.on('error', (err) => {
      if (this.peer !== peer) return;
      console.warn('Host peer error:', err);
      if (err.type === 'unavailable-id' && !this._retriedId) {
        // ID still registered on the signaling broker (e.g. from a recent refresh).
        this._retriedId = true;
        const fallbackCode = `${this.rawRoomCode}-${Math.floor(10 + Math.random() * 89)}`;
        this.rawRoomCode = fallbackCode;
        this.roomId = `${this.gamePrefix}-${fallbackCode}`;
        this.onStatus(`Room code in use. New code: ${fallbackCode.toUpperCase()}...`);

        const shareInput = document.getElementById('shareLinkInput');
        if (shareInput) {
          const base = `${window.location.origin}${window.location.pathname}`;
          shareInput.value = `${base}?room=${fallbackCode}`;
        }
        const roomNameInput = document.getElementById('roomNameInput');
        if (roomNameInput) roomNameInput.value = fallbackCode;

        this._createHostPeer();
      } else {
        this.onStatus(`Error: ${err.type || err.message}`);
      }
    });
  }

  _handleIncoming(connection) {
    if (this.clientConns.length >= this.maxPlayers - 1) {
      try { connection.close(); } catch (e) {}
      return;
    }

    const slot = this._nextSlot();
    const clientObj = {
      id: connection.peer,
      conn: connection,
      playerIndex: slot,
      name: `Player ${slot + 1}`,
      _joined: false
    };
    this.clientConns.push(clientObj);

    connection.on('open', () => {
      try {
        connection.send({
          type: '_SYS_ASSIGN_SLOT',
          playerIndex: clientObj.playerIndex,
          totalConnected: this.clientConns.length + 1,
          maxPlayers: this.maxPlayers,
          roomId: this.rawRoomCode
        });
      } catch (e) {
        console.error('Failed to send _SYS_ASSIGN_SLOT:', e);
      }
      this._broadcastLobbyRoster();
    });

    connection.on('data', (data) => {
      if (data && data.type === 'JOIN_REQ') {
        if (data.name) clientObj.name = String(data.name).slice(0, 24);
        if (!clientObj._joined) {
          clientObj._joined = true;
          this.onPlayerJoined(clientObj);
        }
        this._broadcastLobbyRoster();
        return;
      }
      this.onData(data, clientObj);
      // Relay to other peers if needed
      this.broadcast(data, connection.peer);
    });

    connection.on('close', () => {
      if (!this.clientConns.includes(clientObj)) return;
      this.clientConns = this.clientConns.filter(c => c !== clientObj);
      // Slots stay stable: never re-number clients mid-game.
      this.onPlayerLeft(clientObj);
      this._broadcastLobbyRoster();
    });

    connection.on('error', (err) => {
      console.error('Peer connection error:', err);
    });
  }

  _broadcastLobbyRoster() {
    const roster = [
      { playerIndex: 0, name: this.myName || 'Host', isHost: true },
      ...this.clientConns.map(c => ({ playerIndex: c.playerIndex, name: c.name, isHost: false }))
    ];
    this.broadcast({
      type: '_SYS_LOBBY_UPDATE',
      roster: roster,
      totalConnected: this.clientConns.length + 1,
      maxPlayers: this.maxPlayers
    });
    this.onStatus(`Connected: ${this.clientConns.length + 1} / ${this.maxPlayers}`);
  }

  initJoin(roomCode, myName = 'Player') {
    this.isHost = false;
    this.myName = myName;
    this.myPlayerIndex = 0;
    const cleanCode = String(roomCode || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    this.rawRoomCode = cleanCode;
    this.roomId = cleanCode.startsWith(this.gamePrefix + '-') ? cleanCode : `${this.gamePrefix}-${cleanCode}`;

    this.onStatus(`Connecting to ${cleanCode.toUpperCase()}...`);

    if (this.peer) {
      try { this.peer.destroy(); } catch (e) {}
    }
    const peer = this._makePeer(null);
    this.peer = peer;

    peer.on('open', (id) => {
      if (this.peer !== peer) return;
      this.peerId = id;
      const connection = peer.connect(this.roomId, { reliable: true });
      this.hostConn = connection;

      connection.on('open', () => {
        this.onStatus('Connected to room host! Waiting for match start...');
        try { connection.send({ type: 'JOIN_REQ', name: myName }); } catch (e) {}
        this.onConnected({ isHost: false });
      });

      connection.on('data', (data) => {
        if (data && data.type === '_SYS_ASSIGN_SLOT') {
          this.myPlayerIndex = data.playerIndex;
          this.onStatus(`Joined as Player ${data.playerIndex + 1}! Waiting for host to start...`);
        }
        this.onData(data);
      });

      connection.on('close', () => {
        this.onStatus('Disconnected from host.');
        this.onPlayerLeft();
      });

      connection.on('error', (err) => {
        console.error('HostConn error:', err);
      });
    });

    peer.on('disconnected', () => {
      if (this.peer !== peer || peer.destroyed) return;
      try { peer.reconnect(); } catch (e) {}
    });

    peer.on('error', (err) => {
      console.error('Client peer error:', err);
      if (err.type === 'peer-unavailable') {
        this.onStatus(`Room not found! Host may be offline or room code "${cleanCode.toUpperCase()}" is incorrect.`);
      } else {
        this.onStatus(`Connection failed: ${err.type || err.message}`);
      }
    });
  }

  send(data) {
    if (this.isHost) {
      this.broadcast(data);
    } else if (this.hostConn && this.hostConn.open) {
      try { this.hostConn.send(data); } catch (e) {}
    }
  }

  broadcast(data, excludePeerId = null) {
    if (!this.isHost) return;
    this.clientConns.forEach(c => {
      if (c.id !== excludePeerId && c.conn && c.conn.open) {
        try { c.conn.send(data); } catch (e) {}
      }
    });
  }

  destroy() {
    if (this._unloadHandler) {
      window.removeEventListener('beforeunload', this._unloadHandler);
    }
    if (this.hostConn) {
      try { this.hostConn.close(); } catch (e) {}
    }
    this.clientConns.forEach(c => {
      try { c.conn.close(); } catch (e) {}
    });
    this.clientConns = [];
    if (this.peer) {
      try { this.peer.destroy(); } catch (e) {}
    }
  }
}

window.MultiPeerEngine = MultiPeerEngine;
