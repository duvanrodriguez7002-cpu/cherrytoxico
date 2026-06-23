import React from 'react';
import { syncData } from './src/utils/cloudEngine';

function App() {
  const handleSync = async () => {
    const result = await syncData('https://api.example.com/telemetry', {
      timestamp: Date.now(),
      source: 'frontend-app',
    });

    if (result.success) {
      console.log('Sync successful:', result.data);
    } else {
      console.error('Sync failed:', result.error);
    }
  };

  return (
    <div className="App">
      <h1>Telemetry Dashboard</h1>
      <button
        onClick={handleSync}
        style={{
          padding: '12px 24px',
          fontSize: '16px',
          backgroundColor: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        Sincronizar Datos
      </button>
    </div>
  );
}

export default App;