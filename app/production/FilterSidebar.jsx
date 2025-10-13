import Icon from '@/components/AppIcon';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChevronLeft, ChevronRight, PanelLeftClose, PanelRightClose } from 'lucide-react';
import React from 'react';

const FilterSidebar = ({ 
  isCollapsed, 
  filters, 
  onFilterChange, 
  onToggleCollapse,
  orderCounts 
}) => {
  const statusFilters = [
    { value: 'all', label: 'All Orders', count: orderCounts?.total },
    { value: 'pending', label: 'Pending', count: orderCounts?.pending },
    { value: 'done', label: 'Completed', count: orderCounts?.done },
  ];

  const itemTypeFilters = [
    { value: 'all', label: 'All Items', icon: 'Package' },
    { value: 'pizza', label: 'Pizza', icon: 'Pizza' },
    { value: 'shawarma', label: 'Shawarma', icon: 'Sandwich' },
    { value: 'cake', label: 'Cake', icon: 'Cake' },
    { value: 'sandwich', label: 'Sandwich', icon: 'Beef' }
  ];

  const timeRangeFilters = [
      { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    // { value: 'this-week', label: 'This Week' },
    // { value: 'last-hour', label: 'Last Hour' },
    // { value: 'last-30min', label: 'Last 30 min' },
  ];

  return (
    <aside className={`fixed left-0 top-16 bottom-0 z-30 bg-card border-border shadow-subtle transition-all duration-300 ${
      isCollapsed ? 'w-12' : 'w-64'
    }`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <h2 className="text-lg font-semibold text-foreground">Filters</h2>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className=""
          >
            {isCollapsed ? <PanelRightClose size={16} /> : <PanelLeftClose size={16} />}
          </Button>
        </div>

        {!isCollapsed && (
          <ScrollArea className="h-[calc(100dvh-200px)]">

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
          

            {/* Status Filters */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Order Status</h3>
              <div className="space-y-2">
                {statusFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => onFilterChange('status', filter.value)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-smooth ${
                      filters.status === filter.value
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <span>{filter.label}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      filters.status === filter.value
                        ? 'bg-primary-foreground text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {filter.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Item Type Filters */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Item Type</h3>
              <div className="space-y-2">
                {itemTypeFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => onFilterChange('itemType', filter.value)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 text-sm rounded-md transition-smooth ${
                      filters.itemType === filter.value
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={filter.icon} size={16} />
                    <span>{filter.label}</span>
                  </button>
                ))}
              </div>
            </div>

              {/* Time Range Filters - Moved to top */}
              <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Time Range</h3>
              <div className="space-y-2">
                {timeRangeFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => onFilterChange('timeRange', filter.value)}
                    className={`w-full flex items-center px-3 py-2 text-sm rounded-md transition-smooth ${
                      filters.timeRange === filter.value
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            <div className="pt-4 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onFilterChange('status', 'all');
                  onFilterChange('itemType', 'all');
                  onFilterChange('timeRange', 'all'); // Reset to today instead of all
                }}
                className="w-full flex items-center gap-2"
              >
                <Icon name="X" size={16} />
                Clear All Filters
              </Button>
            </div>
          </div>
          </ScrollArea>

        )}

        {/* Collapsed State Icons */}
        {isCollapsed && (
          <div className="flex-1 p-2 space-y-4">
            <button
              onClick={onToggleCollapse}
              className="w-full p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-smooth"
              title="Expand filters"
            >
              <Icon name="Filter" size={20} />
            </button>
            <button
              onClick={() => onFilterChange('status', 'pending')}
              className="w-full p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-smooth"
              title="Quick filter: Pending"
            >
              <Icon name="Clock" size={20} />
            </button>
            <button
              onClick={() => onFilterChange('status', 'done')}
              className="w-full p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-smooth"
              title="Quick filter: Completed"
            >
              <Icon name="CheckCircle" size={20} />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default FilterSidebar;