


import React from 'react'

function OrderListSkeleton() {
  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle overflow-hidden">
  {/* Table Header */}
  <div className="bg-muted/30 border-b border-border">
    <div className="grid grid-cols-12 gap-4 px-4 py-3 text-sm font-medium text-muted-foreground">
      <div className="col-span-3">Item</div>
      <div className="col-span-1">Qty</div>
      <div className="col-span-2">Notes</div>
      <div className="col-span-2">Created</div>
      <div className="col-span-1">Status</div>
      <div className="col-span-2">Time</div>
      <div className="col-span-1">Actions</div>
    </div>
  </div>
  
  {/* Table Body - Skeleton */}
  <div className="divide-y divide-border">
    {[...Array(5)].map((_, index) => (
      <div key={index} className="grid grid-cols-12 gap-4 px-4 py-3">
        {/* Item Column */}
        <div className="col-span-3 flex items-center space-x-2">
          <div className="p-1.5 bg-muted rounded">
            <div className="w-3.5 h-3.5 bg-muted-foreground/20 rounded animate-pulse" />
          </div>
          <div className="space-y-1.5">
            <div className="h-4 bg-muted-foreground/20 rounded w-24 animate-pulse" />
            <div className="h-3 bg-muted-foreground/10 rounded w-16 animate-pulse" />
          </div>
        </div>

        {/* Quantity Column */}
        <div className="col-span-1 flex items-center">
          <div className="h-4 bg-muted-foreground/20 rounded w-6 animate-pulse" />
        </div>

        {/* Notes Column */}
        <div className="col-span-2 flex items-center">
          <div className="h-4 bg-muted-foreground/20 rounded w-full animate-pulse" />
        </div>

        {/* Created Column */}
        <div className="col-span-2 flex items-center">
          <div className="h-4 bg-muted-foreground/20 rounded w-20 animate-pulse" />
        </div>

        {/* Status Column */}
        <div className="col-span-1 flex items-center">
          <div className="h-6 bg-muted-foreground/20 rounded-full w-16 animate-pulse" />
        </div>

        {/* Time Column */}
        <div className="col-span-2 flex items-center">
          <div className="h-3 bg-muted-foreground/10 rounded w-20 animate-pulse" />
        </div>

        {/* Actions Column */}
        <div className="col-span-1 flex items-center">
          <div className="h-8 bg-muted-foreground/20 rounded w-8 animate-pulse" />
        </div>
      </div>
    ))}
  </div>
</div>
  )
}

export default OrderListSkeleton