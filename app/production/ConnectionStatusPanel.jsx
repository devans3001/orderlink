import Icon from '@/components/AppIcon';
import React, { useState, useEffect } from 'react';

const ConnectionStatusPanel = () => {
  const [connectionStatus, setConnectionStatus] = useState({
    websocket: 'connected',
    pos: 'connected',
    inventory: 'warning',
    database: 'connected'
  });

  const [lastSync, setLastSync] = useState(new Date());

  useEffect(() => {
    // Simulate connection status updates
    const interval = setInterval(() => {
      setLastSync(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'error':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  const connections = [
    { key: 'websocket', label: 'Real-time Sync', status: connectionStatus?.websocket },
    { key: 'pos', label: 'POS System', status: connectionStatus?.pos },
    { key: 'inventory', label: 'Inventory', status: connectionStatus?.inventory },
    { key: 'database', label: 'Database', status: connectionStatus?.database }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground">System Status</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full pulse-gentle" />
          <span className="text-xs text-muted-foreground">Online</span>
        </div>
      </div>
      <div className="space-y-3">
        {connections?.map((connection) => (
          <div key={connection?.key} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon 
                name={getStatusIcon(connection?.status)} 
                size={14} 
                className={getStatusColor(connection?.status)} 
              />
              <span className="text-sm text-foreground">{connection?.label}</span>
            </div>
            <span className={`text-xs font-medium ${getStatusColor(connection?.status)}`}>
              {connection?.status?.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Last sync:</span>
          <span>{lastSync?.toLocaleTimeString()}</span>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="mt-3 flex space-x-2">
        <button 
          onClick={() => window.location?.reload()}
          className="flex-1 px-2 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-smooth"
        >
          <Icon name="RefreshCw" size={12} className="inline mr-1" />
          Refresh
        </button>
        <button className="flex-1 px-2 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-smooth">
          <Icon name="Settings" size={12} className="inline mr-1" />
          Settings
        </button>
      </div>
    </div>
  );
};

export default ConnectionStatusPanel;