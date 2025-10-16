// OrderCardSkeleton.tsx
export function OrderCardSkeleton() {
    return (
      <div className="bg-card border border-border rounded-lg p-4 shadow-subtle transition-smooth animate-pulse">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-muted rounded-md">
              <div className="w-4 h-4 bg-muted-foreground/20 rounded" />
            </div>
            <div className="space-y-1.5">
              <div className="h-4 bg-muted-foreground/20 rounded w-28" />
              <div className="h-3 bg-muted-foreground/10 rounded w-16" />
            </div>
          </div>
          <div className="h-6 bg-muted-foreground/20 rounded-full w-16" />
        </div>
        
        {/* Content */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between">
            <div className="h-3 bg-muted-foreground/10 rounded w-14" />
            <div className="h-4 bg-muted-foreground/20 rounded w-6" />
          </div>
          
          {/* Notes (random appearance) */}
          {Math.random() > 0.6 && (
            <div>
              <div className="h-3 bg-muted-foreground/10 rounded w-10 mb-1" />
              <div className="p-2 bg-muted rounded-md space-y-1">
                <div className="h-3 bg-muted-foreground/20 rounded w-full" />
                <div className="h-3 bg-muted-foreground/20 rounded w-2/3" />
              </div>
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <div className="h-3 bg-muted-foreground/10 rounded w-28" />
            <div className="h-3 bg-muted-foreground/10 rounded w-16" />
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex space-x-2">
          {Math.random() > 0.4 ? (
            <div className="flex-1 h-8 bg-muted-foreground/20 rounded" />
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="h-4 bg-muted-foreground/20 rounded w-20" />
            </div>
          )}
        </div>
      </div>
    );
  }