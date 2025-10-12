"use client"
import React, { useState, useEffect, useCallback } from 'react';
import FilterSidebar from './FilterSidebar';
import Icon from '@/components/AppIcon';
import { Button } from '@/components/ui/button';
import OrderCard from './OrderCard';
import OrderListView from './OrderListView';
import AudioNotificationControls from './AudioNotificationControls';

const ProductionManagementDashboard = () => {
    // Mock data for orders
    const [orders, setOrders] = useState([
        {
            id: "ord_001",
            itemName: "Margherita Pizza",
            itemType: "pizza",
            quantity: 2,
            notes: "Extra cheese, thin crust",
            status: "pending",
            priority: "normal",
            createdAt: new Date(Date.now() - 900000), // 15 minutes ago
            updatedAt: new Date(Date.now() - 900000)
        },
        {
            id: "ord_002",
            itemName: "Chicken Shawarma",
            itemType: "shawarma",
            quantity: 1,
            notes: "No onions, extra sauce",
            status: "in-progress",
            priority: "high",
            createdAt: new Date(Date.now() - 1800000), // 30 minutes ago
            updatedAt: new Date(Date.now() - 600000)
        },
        {
            id: "ord_003",
            itemName: "Classic Burger",
            itemType: "burger",
            quantity: 3,
            notes: "Medium rare, no pickles",
            status: "done",
            priority: "normal",
            createdAt: new Date(Date.now() - 2700000), // 45 minutes ago
            updatedAt: new Date(Date.now() - 300000)
        },
        {
            id: "ord_004",
            itemName: "Chocolate Cake",
            itemType: "cake",
            quantity: 1,
            notes: "Birthday cake with candles",
            status: "pending",
            priority: "high",
            createdAt: new Date(Date.now() - 3600000), // 1 hour ago
            updatedAt: new Date(Date.now() - 3600000)
        },
        {
            id: "ord_005",
            itemName: "Pepperoni Pizza",
            itemType: "pizza",
            quantity: 2,
            notes: "",
            status: "in-progress",
            priority: "normal",
            createdAt: new Date(Date.now() - 1200000), // 20 minutes ago
            updatedAt: new Date(Date.now() - 300000)
        },
        {
            id: "ord_006",
            itemName: "Beef Burger",
            itemType: "burger",
            quantity: 1,
            notes: "Well done, extra fries",
            status: "pending",
            priority: "normal",
            createdAt: new Date(Date.now() - 600000), // 10 minutes ago
            updatedAt: new Date(Date.now() - 600000)
        }
    ]);

    // State management
    const [viewMode, setViewMode] = useState('list'); // 'grid' or 'list'
    const [selectedOrders, setSelectedOrders] = useState([]);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [ordersPerPage] = useState(20);
    const [searchQuery, setSearchQuery] = useState('');

    // Filter state
    const [filters, setFilters] = useState({
        status: 'all',
        itemType: 'all',
        // timeRange: 'all',
        // priority: 'all'
    });
// Get date range based on filter
const getDateRange = (timeRange) => {
    const now = new Date();
    
    switch (timeRange) {
        case 'today':
            return {
                start: startOfDay(now),
                end: endOfDay(now)
            };
        case 'yesterday':
            const yesterday = subDays(now, 1);
            return {
                start: startOfDay(yesterday),
                end: endOfDay(yesterday)
            };
        case 'this-week':
            return {
                start: startOfDay(subDays(now, 7)), // Last 7 days
                end: endOfDay(now)
            };
        case 'last-hour':
            return {
                start: new Date(now.getTime() - (60 * 60 * 1000)),
                end: now
            };
        case 'last-30min':
            return {
                start: new Date(now.getTime() - (30 * 60 * 1000)),
                end: now
            };
        default: // 'all'
            return {
                start: null,
                end: null
            };
    }
};


    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e?.ctrlKey || e?.metaKey) {
                switch (e?.key) {
                    case 's':
                        e?.preventDefault();
                        if (selectedOrders?.length > 0) {
                            handleBulkStatusUpdate('in-progress');
                        }
                        break;
                    case 'd':
                        e?.preventDefault();
                        if (selectedOrders?.length > 0) {
                            handleBulkStatusUpdate('done');
                        }
                        break;
                    case 'a':
                        e?.preventDefault();
                        setSelectedOrders(orders?.filter(order => {
                            // Apply the same filtering logic inline
                            if (filters?.status !== 'all') {
                                if (filters?.status === 'overdue') {
                                    const now = new Date();
                                    const created = new Date(order.createdAt);
                                    const diffInMinutes = Math.floor((now - created) / (1000 * 60));
                                    if (order?.status === 'done' || diffInMinutes <= 30) return false;
                                } else if (order?.status !== filters?.status) {
                                    return false;
                                }
                            }
                            if (filters?.itemType !== 'all' && order?.itemType !== filters?.itemType) {
                                return false;
                            }
                            if (filters?.priority !== 'all' && order?.priority !== filters?.priority) {
                                return false;
                            }
                            if (filters?.timeRange !== 'all') {
                                const now = new Date();
                                const created = new Date(order.createdAt);
                                const diffInMinutes = Math.floor((now - created) / (1000 * 60));
                                switch (filters?.timeRange) {
                                    case 'last-30min':
                                        if (diffInMinutes > 30) return false;
                                        break;
                                    case 'last-hour':
                                        if (diffInMinutes > 60) return false;
                                        break;
                                    case 'today':
                                        if (created?.toDateString() !== now?.toDateString()) return false;
                                        break;
                                    default:
                                        break;
                                }
                            }
                            if (searchQuery) {
                                const query = searchQuery?.toLowerCase();
                                return (order?.itemName?.toLowerCase()?.includes(query) ||
                                    order?.notes?.toLowerCase()?.includes(query) || order?.id?.toLowerCase()?.includes(query));
                            }
                            return true;
                        })?.map(order => order?.id));
                        break;
                    default:
                        break;
                }
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [selectedOrders, orders, filters, searchQuery]);

    // Filter orders
    const filteredOrders = orders?.filter(order => {
        // Status filter
        if (filters?.status !== 'all') {
            if (filters?.status === 'overdue') {
                const now = new Date();
                const created = new Date(order.createdAt);
                const diffInMinutes = Math.floor((now - created) / (1000 * 60));
                if (order?.status === 'done' || diffInMinutes <= 30) return false;
            } else if (order?.status !== filters?.status) {
                return false;
            }
        }

        // Item type filter
        if (filters?.itemType !== 'all' && order?.itemType !== filters?.itemType) {
            return false;
        }

        // Priority filter
        if (filters?.priority !== 'all' && order?.priority !== filters?.priority) {
            return false;
        }

        // Time range filter
        if (filters?.timeRange !== 'all') {
            const now = new Date();
            const created = new Date(order.createdAt);
            const diffInMinutes = Math.floor((now - created) / (1000 * 60));

            switch (filters?.timeRange) {
                case 'last-30min':
                    if (diffInMinutes > 30) return false;
                    break;
                case 'last-hour':
                    if (diffInMinutes > 60) return false;
                    break;
                case 'today':
                    if (created?.toDateString() !== now?.toDateString()) return false;
                    break;
                default:
                    break;
            }
        }

        // Search query
        if (searchQuery) {
            const query = searchQuery?.toLowerCase();
            return (order?.itemName?.toLowerCase()?.includes(query) ||
                order?.notes?.toLowerCase()?.includes(query) || order?.id?.toLowerCase()?.includes(query));
        }

        return true;
    });

    // Calculate order counts
    const orderCounts = {
        total: orders?.length,
        pending: orders?.filter(o => o?.status === 'pending')?.length,
        inProgress: orders?.filter(o => o?.status === 'in-progress')?.length,
        done: orders?.filter(o => o?.status === 'done')?.length,
        overdue: orders?.filter(o => {
            if (o?.status === 'done') return false;
            const now = new Date();
            const created = new Date(o.createdAt);
            const diffInMinutes = Math.floor((now - created) / (1000 * 60));
            return diffInMinutes > 30;
        })?.length
    };

    // Pagination
    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = filteredOrders?.slice(indexOfFirstOrder, indexOfLastOrder);
    const totalPages = Math.ceil(filteredOrders?.length / ordersPerPage);

    // Event handlers
    const handleStatusUpdate = useCallback((orderId, newStatus) => {
        setOrders(prevOrders =>
            prevOrders?.map(order =>
                order?.id === orderId
                    ? { ...order, status: newStatus, updatedAt: new Date() }
                    : order
            )
        );
    }, []);

    const handleOrderSelect = useCallback((orderId, isSelected) => {
        setSelectedOrders(prev => {
            if (isSelected) {
                return [...prev, orderId];
            } else {
                return prev?.filter(id => id !== orderId);
            }
        });
    }, []);


    const handleFilterChange = useCallback((filterType, value) => {
        setFilters(prev => ({
            ...prev,
            [filterType]: value
        }));
        setCurrentPage(1);
    }, []);

    const handleExport = useCallback(() => {
        const dataToExport = selectedOrders?.length > 0
            ? orders?.filter(order => selectedOrders?.includes(order?.id))
            : filteredOrders;

        const csvContent = [
            ['Order ID', 'Item Name', 'Type', 'Quantity', 'Status', 'Priority', 'Created', 'Notes'],
            ...dataToExport?.map(order => [
                order?.id,
                order?.itemName,
                order?.itemType,
                order?.quantity,
                order?.status,
                order?.priority,
                order?.createdAt?.toISOString(),
                order?.notes
            ])
        ]?.map(row => row?.join(','))?.join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL?.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `production-orders-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
        a?.click();
        window.URL?.revokeObjectURL(url);
    }, [selectedOrders, filteredOrders, orders]);

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 py-3 px-6">
                
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Production Dashboard</h1>
                    <p className="text-muted-foreground">
                        Manage kitchen workflow and order fulfillment
                    </p>
                </div>

                <div className="flex items-center space-x-4">
                    {/* Search */}
                    <div className="relative">
                        <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search orders..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e?.target?.value)}
                            className="pl-10 pr-4 py-2 w-64 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    {/* View Toggle */}
                    <div className="flex items-center bg-muted rounded-md p-1">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded transition-smooth ${viewMode === 'grid' ? 'bg-background text-foreground shadow-subtle' : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            <Icon name="Grid3X3" size={16} />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded transition-smooth ${viewMode === 'list' ? 'bg-background text-foreground shadow-subtle' : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            <Icon name="List" size={16} />
                        </button>
                    </div>

                  

                    {/* Export */}
                    <Button
                        variant="dafault"
                        size="sm"
                        iconPosition="left"
                        onClick={handleExport}
                    >
                        Export
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-12' : 'ml-64'}`}>
                <div className="p-6">

                    {/* Filter Sidebar */}
                    <FilterSidebar
                        isCollapsed={sidebarCollapsed}
                        filters={filters}
                        onFilterChange={handleFilterChange}
                        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
                        orderCounts={orderCounts}
                    />

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Orders</p>
                                    <p className="text-2xl font-bold text-foreground">{orderCounts?.total}</p>
                                </div>
                                <Icon name="Package" size={24} className="text-primary" />
                            </div>
                        </div>

                        <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Pending</p>
                                    <p className="text-2xl font-bold text-blue-600">{orderCounts?.pending}</p>
                                </div>
                                <Icon name="Clock" size={24} className="text-blue-600" />
                            </div>
                        </div>

                     
                        <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Completed</p>
                                    <p className="text-2xl font-bold text-green-600">{orderCounts?.done}</p>
                                </div>
                                <Icon name="CheckCircle" size={24} className="text-green-600" />
                            </div>
                        </div>
                    </div>

                    {/* Orders Display */}
                    <div className="flex gap-6">
                        {/* Main Orders Area */}
                        <div className="flex-1">
                            {currentOrders?.length === 0 ? (
                                <div className="bg-card border border-border rounded-lg p-12 text-center shadow-subtle">
                                    <Icon name="Package" size={48} className="text-muted-foreground mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-foreground mb-2">No orders found</h3>
                                    <p className="text-muted-foreground mb-4">
                                        {searchQuery || Object.values(filters)?.some(f => f !== 'all')
                                            ? 'Try adjusting your filters or search query' : 'New orders will appear here when submitted'
                                        }
                                    </p>
                                    {(searchQuery || Object.values(filters)?.some(f => f !== 'all')) && (
                                        <Button
                                            variant="outline"
                                            iconName="X"
                                            iconPosition="left"
                                            onClick={() => {
                                                setSearchQuery('');
                                                setFilters({
                                                    status: 'all',
                                                    itemType: 'all',
                                                    timeRange: 'all',
                                                    priority: 'all'
                                                });
                                            }}
                                        >
                                            Clear Filters
                                        </Button>
                                    )}
                                </div>
                            ) : (
                                <>
                                    {viewMode === 'grid' ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                            {currentOrders?.map((order) => (
                                                <OrderCard
                                                    key={order?.id}
                                                    order={order}
                                                    onStatusUpdate={handleStatusUpdate}
                                                />
                                            ))}
                                        </div>
                                    ) : (
                                        <OrderListView
                                            orders={currentOrders}
                                            onStatusUpdate={handleStatusUpdate}
                                            onSelect={handleOrderSelect}
                                            selectedOrders={selectedOrders}
                                        />
                                    )}

                                    {/* Pagination */}
                                    {totalPages > 1 && (
                                        <div className="flex items-center justify-between mt-6">
                                            <div className="text-sm text-muted-foreground">
                                                Showing {indexOfFirstOrder + 1} to {Math.min(indexOfLastOrder, filteredOrders?.length)} of {filteredOrders?.length} orders
                                            </div>

                                            <div className="flex items-center space-x-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    iconName="ChevronLeft"
                                                    disabled={currentPage === 1}
                                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                                >
                                                    Previous
                                                </Button>

                                                <div className="flex items-center space-x-1">
                                                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                                        const pageNum = i + 1;
                                                        return (
                                                            <button
                                                                key={pageNum}
                                                                onClick={() => setCurrentPage(pageNum)}
                                                                className={`px-3 py-1 text-sm rounded transition-smooth ${currentPage === pageNum
                                                                    ? 'bg-primary text-primary-foreground'
                                                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                                                    }`}
                                                            >
                                                                {pageNum}
                                                            </button>
                                                        );
                                                    })}
                                                </div>

                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    // iconName="ChevronRight"
                                                    disabled={currentPage === totalPages}
                                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                                >
                                                    Next
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Right Sidebar */}
                        {/* <div className="w-80 space-y-4">
              <AudioNotificationControls />
         
            </div> */}
                    </div>
                </div>
            </div>


        </div>
    );
};

export default ProductionManagementDashboard;