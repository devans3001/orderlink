
import Icon from '@/components/AppIcon';
import { Button } from '@/components/ui/button';
import React from 'react';


const BulkActionToolbar = ({ 
  selectedCount, 
  onBulkStatusUpdate, 
  onClearSelection,
  onExport 
}) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-card border border-border rounded-lg shadow-hover p-4 min-w-96">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Icon name="CheckSquare" size={20} className="text-primary" />
              <span className="text-sm font-medium text-foreground">
                {selectedCount} order{selectedCount > 1 ? 's' : ''} selected
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Bulk Status Updates */}
            <Button
              variant="outline"
              size="sm"
              iconName="Play"
              iconPosition="left"
              onClick={() => onBulkStatusUpdate('in-progress')}
            >
              Start All
            </Button>

            <Button
              variant="success"
              size="sm"
              iconName="Check"
              iconPosition="left"
              onClick={() => onBulkStatusUpdate('done')}
            >
              Mark Done
            </Button>

            {/* Export Selected */}
            <Button
              variant="secondary"
              size="sm"
              iconName="Download"
              iconPosition="left"
              onClick={onExport}
            >
              Export
            </Button>

            {/* Clear Selection */}
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={onClearSelection}
            >
              Clear
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Zap" size={14} />
            <span>Quick actions:</span>
            <button 
              onClick={() => onBulkStatusUpdate('in-progress')}
              className="text-primary hover:underline"
            >
              Bulk Start (Ctrl+S)
            </button>
            <span>•</span>
            <button 
              onClick={() => onBulkStatusUpdate('done')}
              className="text-success hover:underline"
            >
              Bulk Complete (Ctrl+D)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkActionToolbar;