import React, { useState } from 'react';
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FunnelPlus } from 'lucide-react';

function FilterRecentOrder({ setFilter }) {
  const [selectedFilter, setSelectedFilter] = useState('today');

  const timeFilters = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
   
  ];

  const handleFilterChange = (filterValue) => {
    setSelectedFilter(filterValue);
    setFilter(filterValue);
  };

  const getCurrentFilterLabel = () => {
    const filter = timeFilters.find(f => f.value === selectedFilter);
    return filter ? filter.label : 'Today';
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <FunnelPlus size={16} />
          <span>{getCurrentFilterLabel()}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Time Filter</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {timeFilters.map((filter) => (
          <DropdownMenuCheckboxItem
            key={filter.value}
            checked={selectedFilter === filter.value}
            onCheckedChange={() => handleFilterChange(filter.value)}
            className="flex items-center justify-between"
          >
            <span>{filter.label}</span>
           
          </DropdownMenuCheckboxItem>
        ))}
      
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default FilterRecentOrder;