/**
 * Multi-Peer Network Engine powered by PeerJS (WebRTC DataChannels)
 * Supports 1 to 6 players star-topology (Host manages connections & broadcasts).
 * 100% serverless, zero-cost.
 *
 * Fixes:
 * - Working STUN + TURN relays, so rooms connect across different networks and mobile data.
 * - Host retries with a fresh room code when the ID is taken (and keeps listeners).
 * - Player slots are stable (never re-numbered mid-game on disconnect).
 * - onPlayerJoined fires once per client, when its name is known.
 * - Join watchdog: retries once, then shows a clear message instead of hanging forever.
 * - Works even if the incoming connection is already open when it arrives.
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
    this._joinAttempt = 0;
    this._joinTimer = null;

    // Window unload listener to cleanly release PeerJS session
    this._unloadHandler = () => {
      this.destroy();
    };
    window.addEventListener('beforeunload', this._unloadHandler);
  }

  _peerConfig() {
    // The free PeerJS TURN relays (turn.peerjs.com) are gone. These are live
    // public relays: if a direct link is blocked (mobile data, strict Wi-Fi),
    // traffic falls back to a relay instead of hanging forever.
    return {
      config: {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
          { urls: 'stun:stun.cloudflare.com:3478' },
          {
            urls: [
              'turn:global.relay.metered.ca:80',
              'turn:global.relay.metered.ca:80?transport=tcp',
              'turn:global.relay.metered.ca:443',
              'turn:global.relay.metered.ca:443?transport=tcp'
            ],
            username: 'ca48fe25100d69ff2c575841',
            credential: 'sJLMCiNfVzAgggie'
          },
          {
            urls: [
              'turn:188.40.107.24:3478?transport=udp',
              'turn:188.40.107.24:3478?transport=tcp'
            ],
            username: 'M9DRVaByiujoXeuYAAAG',
            credential: 'TpHR9HQNZ8taxjb3'
          },
          {
            urls: 'turn:146.190.244.213:3478?transport=udp',
            username: 'quickblox',
            credential: 'baccb97ba2d92d71e26eb9886da5f1e0'
          }
        ],
        iceCandidatePoolSize: 2,
        sdpSemantics: 'unified-plan'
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
      if (this.peer !== peer) return;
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
      } else if (err.type === 'network' || err.type === 'server-error' || err.type === 'socket-error') {
        this.onStatus('Cannot reach the matchmaking server. Check your internet and try again.');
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

    const sendSlot = () => {
      if (clientObj._slotSent) return;
      clientObj._slotSent = true;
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
    };

    // The connection can already be open when this handler runs.
    if (connection.open) sendSlot();
    connection.on('open', sendSlot);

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
    // Allow pasting a full invite link or a prefixed code.
    this.rawRoomCode = cleanCode.startsWith(this.gamePrefix + '-')
      ? cleanCode.slice(this.gamePrefix.length + 1)
      : cleanCode;
    this.roomId = `${this.gamePrefix}-${this.rawRoomCode}`;
    this._joinAttempt = 0;

    this._connectToHost();
  }

  _closeJoinTimer() {
    if (this._joinTimer) {
      clearTimeout(this._joinTimer);
      this._joinTimer = null;
    }
  }

  _connectToHost() {
    this._closeJoinTimer();
    this._joinAttempt++;
    const cleanCode = this.rawRoomCode;

    if (this.peer) {
      try { this.peer.destroy(); } catch (e) {}
      this.peer = null;
    }
    this.hostConn = null;

    this.onStatus(this._joinAttempt === 1
      ? `Connecting to ${cleanCode.toUpperCase()}...`
      : `Retrying connection to ${cleanCode.toUpperCase()}...`);

    const peer = this._makePeer(null);
    this.peer = peer;
    let settled = false;

    peer.on('open', (id) => {
      if (this.peer !== peer) return;
      this.peerId = id;
      const connection = peer.connect(this.roomId, { reliable: true });
      this.hostConn = connection;

      connection.on('open', () => {
        if (this.peer !== peer) return;
        settled = true;
        this._closeJoinTimer();
        this.onStatus('Connected to room host! Waiting for match start...');
        try { connection.send({ type: 'JOIN_REQ', name: this.myName }); } catch (e) {}
        this.onConnected({ isHost: false });
      });

      connection.on('data', (data) => {
        if (this.peer !== peer) return;
        if (data && data.type === '_SYS_ASSIGN_SLOT') {
          this.myPlayerIndex = data.playerIndex;
          this.onStatus(`Joined as Player ${data.playerIndex + 1}! Waiting for host to start...`);
        }
        this.onData(data);
      });

      connection.on('close', () => {
        if (this.peer !== peer) return;
        this._closeJoinTimer();
        this.hostConn = null;
        this.onStatus('Disconnected from host.');
        this.onPlayerLeft();
      });

      connection.on('error', (err) => {
        console.error('HostConn error:', err);
        if (this.peer !== peer || settled) return;
        this._failJoinAttempt(peer);
      });

      // PeerJS gives no error when the direct link cannot be built,
      // so we enforce our own time limit.
      this._joinTimer = setTimeout(() => {
        if (this.peer !== peer || settled) return;
        this._failJoinAttempt(peer);
      }, 14000);
    });

    peer.on('disconnected', () => {
      if (this.peer !== peer || peer.destroyed) return;
      try { peer.reconnect(); } catch (e) {}
    });

    peer.on('error', (err) => {
      console.error('Client peer error:', err);
      if (this.peer !== peer) return;
      if (err.type === 'peer-unavailable') {
        settled = true;
        this._closeJoinTimer();
        this.onStatus(`Room not found. Check the code "${cleanCode.toUpperCase()}" and that the host is still on the page.`);
        return;
      }
      if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(err.type)) {
        this._failJoinAttempt(peer, 'Cannot reach the matchmaking server. Check your internet connection.');
      }
    });
  }

  _failJoinAttempt(peer, serverMsg) {
    if (this.peer !== peer) return;
    this._closeJoinTimer();
    try { peer.destroy(); } catch (e) {}
    this.peer = null;
    this.hostConn = null;
    if (this._joinAttempt < 2) {
      this.onStatus(serverMsg || 'No answer yet. Trying again...');
      setTimeout(() => {
        if (!this.isHost) this._connectToHost();
      }, 800);
    } else {
      this.onStatus(serverMsg || 'Could not connect to the host. Check the room code, stay on this page, and make sure both players have internet.');
    }
  }

  send(data) {
    if (this.isHost) {
      this.broadcast(data);
    } else if (this.hostConn && this.hostConn.open) {
      try { this.hostConn.send(data); } catch (e) {}
    }
  }

  // Host only: send private data to one player (e.g. secret card look).
  sendTo(playerIndex, data) {
    if (!this.isHost) return;
    const c = this.clientConns.find(c => c.playerIndex === playerIndex);
    if (c && c.conn && c.conn.open) {
      try { c.conn.send(data); } catch (e) {}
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
    this._closeJoinTimer();
    if (this._unloadHandler) {
      window.removeEventListener('beforeunload', this._unloadHandler);
    }
    if (this.hostConn) {
      try { this.hostConn.close(); } catch (e) {}
      this.hostConn = null;
    }
    this.clientConns.forEach(c => {
      try { c.conn.close(); } catch (e) {}
    });
    this.clientConns = [];
    if (this.peer) {
      try { this.peer.destroy(); } catch (e) {}
      this.peer = null;
    }
  }
}

window.MultiPeerEngine = MultiPeerEngine;
