/**
 * Shared P2P Network Engine powered by PeerJS (WebRTC DataChannels)
 * Zero external servers, 100% free, client-side only.
 *
 * Fixes:
 * - Explicit STUN servers so connections work across different networks more often.
 * - Host retries with a fresh room code if the ID is already taken, and keeps
 *   listening for connections after the retry.
 * - Connection cleanup so the host can accept a new opponent after a disconnect.
 */
class PeerEngine {
  constructor(options = {}) {
    this.gamePrefix = options.gamePrefix || 'bg';
    this.onConnected = options.onConnected || (() => {});
    this.onDisconnected = options.onDisconnected || (() => {});
    this.onData = options.onData || (() => {});
    this.onStatus = options.onStatus || (() => {});

    this.peer = null;
    this.conn = null;
    this.isHost = false;
    this.peerId = null;
    this.roomId = null;
    this.rawRoomCode = null;
    this._retriedId = false;
    this._joinTimer = null;
    this._unloadHandler = () => this.destroy();
    window.addEventListener('beforeunload', this._unloadHandler);
  }

  _peerConfig() {
    // Working STUN + public TURN relays, so players on different networks
    // (mobile data, strict Wi-Fi) can connect through a relay.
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

  // Generate random room code
  generateRoomCode() {
    const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  initHost(customCode) {
    this.isHost = true;
    this._retriedId = false;
    const rawCode = (customCode && customCode.trim())
      ? customCode.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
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
      this.onStatus(`Host ready! Room code: ${this.rawRoomCode.toUpperCase()}`);
    });

    peer.on('connection', (connection) => {
      if (this.conn && this.conn.open) {
        try { connection.close(); } catch (e) {}
        return;
      }
      this.conn = connection;
      this._setupConnListeners(connection);
    });

    peer.on('disconnected', () => {
      if (this.peer !== peer || peer.destroyed) return;
      this.onStatus('Network dropped. Reconnecting...');
      try { peer.reconnect(); } catch (e) {}
    });

    peer.on('error', (err) => {
      if (this.peer !== peer) return;
      console.error('Peer error:', err);
      if (err.type === 'unavailable-id' && !this._retriedId) {
        this._retriedId = true;
        const fallbackCode = `${this.rawRoomCode}-${Math.floor(10 + Math.random() * 89)}`;
        this.rawRoomCode = fallbackCode;
        this.roomId = `${this.gamePrefix}-${fallbackCode}`;
        this.onStatus(`Room code in use. New code: ${fallbackCode.toUpperCase()}`);
        const shareInput = document.getElementById('shareLinkInput');
        if (shareInput) {
          shareInput.value = `${window.location.origin}${window.location.pathname}?room=${fallbackCode}`;
        }
        this._createHostPeer();
      } else {
        this.onStatus(`Connection error: ${err.type || err.message}`);
      }
    });
  }

  initJoin(roomCode) {
    this.isHost = false;
    const cleanCode = String(roomCode || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    this.rawRoomCode = cleanCode.startsWith(this.gamePrefix + '-')
      ? cleanCode.slice(this.gamePrefix.length + 1)
      : cleanCode;
    this.roomId = `${this.gamePrefix}-${this.rawRoomCode}`;
    this._joinAttempt = 0;
    this._connectToHost();
  }

  _connectToHost() {
    if (this._joinTimer) { clearTimeout(this._joinTimer); this._joinTimer = null; }
    this._joinAttempt = (this._joinAttempt || 0) + 1;
    const cleanCode = this.rawRoomCode;

    this.onStatus(this._joinAttempt === 1
      ? `Connecting to room ${cleanCode.toUpperCase()}...`
      : `Retrying connection to room ${cleanCode.toUpperCase()}...`);

    if (this.peer) {
      try { this.peer.destroy(); } catch (e) {}
      this.peer = null;
    }
    this.conn = null;
    const peer = this._makePeer(null);
    this.peer = peer;
    let settled = false;

    peer.on('open', (id) => {
      if (this.peer !== peer) return;
      this.peerId = id;
      const connection = peer.connect(this.roomId, { reliable: true });
      this.conn = connection;
      connection.on('open', () => {
        settled = true;
        if (this._joinTimer) { clearTimeout(this._joinTimer); this._joinTimer = null; }
      });
      this._setupConnListeners(connection);
      this._joinTimer = setTimeout(() => {
        if (this.peer !== peer || settled || connection.open) return;
        this._failJoinAttempt(peer);
      }, 14000);
    });

    peer.on('disconnected', () => {
      if (this.peer !== peer || peer.destroyed) return;
      try { peer.reconnect(); } catch (e) {}
    });

    peer.on('error', (err) => {
      console.error('Peer error:', err);
      if (this.peer !== peer) return;
      if (err.type === 'peer-unavailable') {
        settled = true;
        if (this._joinTimer) { clearTimeout(this._joinTimer); this._joinTimer = null; }
        this.onStatus(`Room not found! Check the code "${cleanCode.toUpperCase()}" or host connection.`);
      } else if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(err.type)) {
        this._failJoinAttempt(peer, 'Cannot reach the matchmaking server. Check your internet connection.');
      } else {
        this.onStatus(`Connection error: ${err.type || err.message}`);
      }
    });
  }

  _failJoinAttempt(peer, serverMsg) {
    if (this.peer !== peer) return;
    if (this._joinTimer) { clearTimeout(this._joinTimer); this._joinTimer = null; }
    try { peer.destroy(); } catch (e) {}
    this.peer = null;
    this.conn = null;
    if ((this._joinAttempt || 0) < 2) {
      this.onStatus(serverMsg || 'No answer yet. Trying again...');
      setTimeout(() => { if (!this.isHost) this._connectToHost(); }, 800);
    } else {
      this.onStatus(serverMsg || 'Could not connect to the host. Check the room code and make sure the host is still on the page.');
    }
  }

  _setupConnListeners(conn) {
    if (!conn) return;
    conn.on('open', () => {
      if (this.conn !== conn) return;
      this.onStatus('Connected to opponent!');
      this.onConnected({ isHost: this.isHost });
    });

    conn.on('data', (data) => {
      if (this.conn !== conn) return;
      this.onData(data);
    });

    conn.on('close', () => {
      if (this.conn === conn) this.conn = null;
      this.onStatus('Opponent disconnected.');
      this.onDisconnected();
    });

    conn.on('error', (err) => {
      console.error('Conn error:', err);
      this.onStatus('Data error occurred.');
    });
  }

  send(data) {
    if (this.conn && this.conn.open) {
      try { this.conn.send(data); } catch (e) {}
    }
  }

  destroy() {
    if (this._joinTimer) { clearTimeout(this._joinTimer); this._joinTimer = null; }
    if (this._unloadHandler) {
      window.removeEventListener('beforeunload', this._unloadHandler);
    }
    if (this.conn) {
      try { this.conn.close(); } catch (e) {}
    }
    if (this.peer) {
      try { this.peer.destroy(); } catch (e) {}
    }
  }
}

window.PeerEngine = PeerEngine;
