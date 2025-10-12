import Icon from '@/components/AppIcon';
import { Button } from '@/components/ui/button';
import React from 'react';


const OrderListView = ({ 
  orders, 
  onStatusUpdate, 
  selectedOrders, 
}) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'done':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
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
    return diffInMinutes > 30;
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle overflow-hidden">
      {/* Table Header */}
      <div className="bg-muted/30 border-b border-border">
        <div className="grid grid-cols-12 gap-4 px-4 py-3 text-sm font-medium text-muted-foreground">
         
          <div className={"col-span-3"}>Item</div>
          <div className="col-span-1">Qty</div>
          <div className="col-span-2">Notes</div>
          <div className="col-span-2">Created</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-1">Time</div>
          <div className="col-span-2">Actions</div>
        </div>
      </div>
      {/* Table Body */}
      <div className="divide-y divide-border">
        {orders?.map((order) => (
          <div 
            key={order?.id}
            className={`grid grid-cols-12 gap-4 px-4 py-3 hover:bg-muted/20 transition-smooth ${
              selectedOrders?.includes(order?.id) ? 'bg-primary/5' : ''
            } ${isOverdue(order?.createdAt, order?.status) ? 'border-l-4 border-l-error' : ''}`}
          >
          
            
            <div className={`flex items-center space-x-2 col-span-3`}>
              <div className="p-1.5 bg-muted rounded">
                <Icon name={getItemIcon(order?.itemType)} size={14} className="text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm">{order?.itemName}</p>
                <p className="text-xs text-muted-foreground">#{order?.id?.slice(-6)}</p>
              </div>
              {order?.priority === 'high' && (
                <Icon name="AlertTriangle" size={14} className="text-warning" />
              )}
            </div>
            
            <div className="col-span-1 flex items-center">
              <span className="text-sm font-medium text-foreground">{order?.quantity}</span>
            </div>
            
            <div className="col-span-2 flex items-center">
              <p className="text-sm text-muted-foreground truncate" title={order?.notes}>
                {order?.notes || '-'}
              </p>
            </div>
            
            <div className="col-span-2 flex items-center">
              <div className="text-sm">
                <p className="text-foreground">{new Date(order.createdAt)?.toLocaleDateString()}</p>
                <p className="text-muted-foreground text-xs">{new Date(order.createdAt)?.toLocaleTimeString()}</p>
              </div>
            </div>
            
            <div className="col-span-1 flex items-center">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order?.status)}`}>
                {order?.status?.replace('-', ' ')?.toUpperCase()}
              </span>
            </div>
            
            <div className="col-span-1 flex items-center">
              <span className={`text-xs ${isOverdue(order?.createdAt, order?.status) ? 'text-error font-medium' : 'text-muted-foreground'}`}>
                {getElapsedTime(order?.createdAt)}
              </span>
            </div>
            
            <div className="col-span-2 flex items-center space-x-1">
              {order?.status === 'pending' && (
                <Button
                  variant="outline"
                  size="xs"
                  iconName="Play"
                  onClick={() => onStatusUpdate(order?.id, 'in-progress')}
                >
                  Start
                </Button>
              )}
              
              {order?.status === 'in-progress' && (
                <Button
                  variant="success"
                  size="xs"
                  iconName="Check"
                  onClick={() => onStatusUpdate(order?.id, 'done')}
                >
                  Done
                </Button>
              )}
              
              {order?.status === 'done' && (
                <div className="flex items-center text-success text-xs">
                  <Icon name="CheckCircle" size={14} className="mr-1" />
                  Complete
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderListView;