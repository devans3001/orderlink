

import Icon from '@/components/AppIcon';
import { Button } from '@/components/ui/button';
import React from 'react';

const OrderCard = ({ 
  order, 
  onStatusUpdate, 
  isSelected, 
}) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'done':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getItemIcon = (itemType) => {
    switch (itemType?.toLowerCase()) {
      case 'pizza':
        return 'Pizza';
      case 'burger':
        return 'Beef';
      case 'shawarma':
        return 'Sandwich';
      case 'cake':
        return 'Cake';
      default:
        return 'Package';
    }
  };

  const getElapsedTime = (createdAt) => {
    const now = new Date();
    const created = new Date(createdAt);
    const diffInMinutes = Math.floor((now - created) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ${diffInMinutes % 60}m`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d`;
    }
  };

  const isOverdue = (createdAt, status) => {
    if (status === 'done') return false;
    const now = new Date();
    const created = new Date(createdAt);
    const diffInMinutes = Math.floor((now - created) / (1000 * 60));
    return diffInMinutes > 30; // Consider overdue after 30 minutes
  };

  const handleKeyPress = (e) => {
    if (e?.key === 's' || e?.key === 'S') {
      e?.preventDefault();
      if (order?.status === 'pending') {
        onStatusUpdate(order?.id, 'in-progress');
      }
    } else if (e?.key === 'd' || e?.key === 'D') {
      e?.preventDefault();
      if (order?.status === 'in-progress') {
        onStatusUpdate(order?.id, 'done');
      }
    }
  };

  return (
    <div 
      className={`bg-card border rounded-lg p-4 shadow-subtle hover:shadow-hover transition-smooth ${
        isSelected ? 'ring-2 ring-primary border-primary' : 'border-border'
      } ${isOverdue(order?.createdAt, order?.status) ? 'border-l-4 border-l-error' : ''}`}
      tabIndex={0}
      onKeyDown={handleKeyPress}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
         
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-muted rounded-md">
              <Icon name={getItemIcon(order?.itemType)} size={16} className="text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-medium text-foreground">{order?.itemName}</h3>
              <p className="text-sm text-muted-foreground">#{order?.id?.slice(-6)}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {order?.priority === 'high' && (
            <Icon name="AlertTriangle" size={16} className="text-warning" />
          )}
          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(order?.status)}`}>
            {order?.status?.replace('-', ' ')?.toUpperCase()}
          </span>
        </div>
      </div>
      {/* Content */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Quantity:</span>
          <span className="text-sm font-medium text-foreground">{order?.quantity}</span>
        </div>
        
        {order?.notes && (
          <div>
            <span className="text-sm text-muted-foreground">Notes:</span>
            <p className="text-sm text-foreground mt-1 p-2 bg-muted rounded-md">
              {order?.notes}
            </p>
          </div>
        )}
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Created: {new Date(order.createdAt)?.toLocaleTimeString()}</span>
          <span className={isOverdue(order?.createdAt, order?.status) ? 'text-error font-medium' : ''}>
            {getElapsedTime(order?.createdAt)} ago
          </span>
        </div>
      </div>
      {/* Actions */}
      <div className="flex space-x-2">
        {order?.status === 'pending' && (
          <Button
            variant="outline"
            size="sm"
            iconName="Play"
            iconPosition="left"
            onClick={() => onStatusUpdate(order?.id, 'in-progress')}
            className="flex-1"
          >
            Start (S)
          </Button>
        )}
        
        {order?.status === 'in-progress' && (
          <Button
            variant="success"
            size="sm"
            iconName="Check"
            iconPosition="left"
            onClick={() => onStatusUpdate(order?.id, 'done')}
            className="flex-1"
          >
            Done (D)
          </Button>
        )}
        
        {order?.status === 'done' && (
          <div className="flex-1 flex items-center justify-center py-2 text-sm text-success font-medium">
            <Icon name="CheckCircle" size={16} className="mr-2" />
            Completed
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderCard;