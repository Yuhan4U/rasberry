import React, { useState, useEffect, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import './App.css';

function App() {
  const [ledOn, setLedOn] = useState(false);
  const [connected, setConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState('--');
  const clientRef = useRef(null);

  useEffect(() => {
    const serverUrl = window.location.hostname === 'localhost'
      ? 'http://localhost:8080/ws'
      : `http://${window.location.hostname}:8080/ws`;

    const client = new Client({
      webSocketFactory: () => new SockJS(serverUrl),
      reconnectDelay: 3000,
      onConnect: () => {
        setConnected(true);

        client.subscribe('/topic/led-state', (message) => {
          const state = JSON.parse(message.body);
          setLedOn(state.on);
          setLastUpdate(state.timestamp);
        });

        // Request current state
        client.publish({ destination: '/app/led/state' });
      },
      onDisconnect: () => {
        setConnected(false);
      },
      onStompError: (frame) => {
        console.error('STOMP error:', frame.headers['message']);
        setConnected(false);
      },
    });

    client.activate();
    clientRef.current = client;

    return () => {
      if (client.active) {
        client.deactivate();
      }
    };
  }, []);

  const sendCommand = (command) => {
    if (clientRef.current && clientRef.current.active) {
      clientRef.current.publish({ destination: `/app/led/${command}` });
    }
  };

  return (
    <div className="app">
      <div className="dashboard">
        <h1 className="title">Raspberry Pi LED Controller</h1>
        <p className="subtitle">Raspberry Pi 3 Model B v1.2 &bull; GPIO 17</p>

        {/* Connection Status */}
        <div className={`connection-status ${connected ? 'connected' : 'disconnected'}`}>
          <span className="status-dot"></span>
          {connected ? 'Connected' : 'Disconnected'}
        </div>

        {/* LED Visual Indicator */}
        <div className="led-container">
          <div className={`led-indicator ${ledOn ? 'led-on' : 'led-off'}`}>
            <div className="led-glow"></div>
          </div>
          <p className="led-label">{ledOn ? 'ON' : 'OFF'}</p>
        </div>

        {/* Control Buttons */}
        <div className="controls">
          <button
            className="btn btn-on"
            onClick={() => sendCommand('on')}
            disabled={!connected}
          >
            SWITCH ON
          </button>

          <button
            className="btn btn-toggle"
            onClick={() => sendCommand('toggle')}
            disabled={!connected}
          >
            TOGGLE
          </button>

          <button
            className="btn btn-off"
            onClick={() => sendCommand('off')}
            disabled={!connected}
          >
            SWITCH OFF
          </button>
        </div>

        {/* Last Update */}
        <p className="last-update">Last update: {lastUpdate}</p>
      </div>
    </div>
  );
}

export default App;
