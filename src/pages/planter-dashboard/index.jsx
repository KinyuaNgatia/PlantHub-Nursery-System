import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import RoleBasedNavigation from '../../components/ui/RoleBasedNavigation';
import MetricsCard from './components/MetricsCard';
import ListingCard from './components/ListingCard';
import SalesHistoryCard from './components/SalesHistoryCard';
import QuickActions from './components/QuickActions';
import RecentActivity from './components/RecentActivity';
import TabNavigation from './components/TabNavigation';

const PlanterDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock user data
  useEffect(() => {
    const mockUser = {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      role: 'planter',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      joinedDate: '2024-01-15',
      totalListings: 24,
      totalSales: 156,
      totalRevenue: 2840.50
    };
    
    setTimeout(() => {
      setUser(mockUser);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Mock listings data
  const mockListings = [
    {
      id: 1,
      name: 'Organic Tomato Seedlings',
      image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400&h=300&fit=crop',
      price: 12.99,
      quantity: 25,
      status: 'approved',
      listedDate: 'Dec 20, 2024',
      description: 'Premium organic tomato seedlings, perfect for home gardens. Disease-resistant variety with excellent yield potential.'
    },
    {
      id: 2,
      name: 'Basil Plant Collection',
      image: 'https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=400&h=300&fit=crop',
      price: 8.50,
      quantity: 15,
      status: 'pending',
      listedDate: 'Dec 22, 2024',
      description: 'Mixed basil varieties including sweet basil, Thai basil, and purple basil. Fresh and aromatic herbs for cooking.'
    },
    {
      id: 3,
      name: 'Pepper Seedling Variety Pack',
      image: 'https://images.unsplash.com/photo-1583663848850-46af132dc08e?w=400&h=300&fit=crop',
      price: 15.75,
      quantity: 30,
      status: 'approved',
      listedDate: 'Dec 18, 2024',
      description: 'Assorted pepper seedlings including bell peppers, jalapeños, and sweet peppers. Heat-tolerant and productive.'
    },
    {
      id: 4,
      name: 'Lettuce Starter Plants',
      image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400&h=300&fit=crop',
      price: 6.25,
      quantity: 0,
      status: 'sold',
      listedDate: 'Dec 15, 2024',
      description: 'Fresh lettuce varieties perfect for salads. Quick-growing and easy to maintain in any garden setting.'
    },
    {
      id: 5,
      name: 'Cucumber Seedlings',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
      price: 9.99,
      quantity: 20,
      status: 'rejected',
      listedDate: 'Dec 21, 2024',
      description: 'Climbing cucumber varieties with high yield potential. Perfect for vertical gardening and small spaces.'
    }
  ];

  // Mock sales history data
  const mockSalesHistory = [
    {
      id: 1,
      orderId: 'ORD-2024-001',
      plantName: 'Organic Tomato Seedlings',
      plantImage: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=100&h=100&fit=crop',
      buyerName: 'Michael Chen',
      quantity: 5,
      totalAmount: 64.95,
      status: 'completed',
      date: '2024-12-25'
    },
    {
      id: 2,
      orderId: 'ORD-2024-002',
      plantName: 'Basil Plant Collection',
      plantImage: 'https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=100&h=100&fit=crop',
      buyerName: 'Emma Rodriguez',
      quantity: 3,
      totalAmount: 25.50,
      status: 'processing',
      date: '2024-12-24'
    },
    {
      id: 3,
      orderId: 'ORD-2024-003',
      plantName: 'Lettuce Starter Plants',
      plantImage: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=100&h=100&fit=crop',
      buyerName: 'David Wilson',
      quantity: 8,
      totalAmount: 50.00,
      status: 'completed',
      date: '2024-12-23'
    },
    {
      id: 4,
      orderId: 'ORD-2024-004',
      plantName: 'Pepper Seedling Variety Pack',
      plantImage: 'https://images.unsplash.com/photo-1583663848850-46af132dc08e?w=100&h=100&fit=crop',
      buyerName: 'Lisa Thompson',
      quantity: 2,
      totalAmount: 31.50,
      status: 'pending',
      date: '2024-12-22'
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'listings', label: 'My Listings', icon: 'Package', count: mockListings?.length },
    { id: 'sales', label: 'Sales History', icon: 'TrendingUp', count: mockSalesHistory?.length },
    { id: 'activity', label: 'Activity', icon: 'Activity' }
  ];

  const handleLogout = () => {
    setUser(null);
    // Redirect to login page
    window.location.href = '/login-registration';
  };

  const handleEditListing = (listing) => {
    // Navigate to edit listing page with listing data
    console.log('Edit listing:', listing);
  };

  const handleDeleteListing = (listing) => {
    // Show confirmation dialog and delete listing
    console.log('Delete listing:', listing);
  };

  const handleViewListing = (listing) => {
    // Navigate to listing detail view
    console.log('View listing:', listing);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="flex items-center justify-center h-screen">
          <div className="flex items-center gap-3">
            <Icon name="Loader2" size={24} className="animate-spin text-primary" />
            <span className="text-lg font-medium text-foreground">Loading dashboard...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedNavigation 
        user={user} 
        onLogout={handleLogout}
        notificationCounts={{
          '/planter-dashboard': 3,
          '/create-edit-listing': 1
        }}
      />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Welcome back, {user?.name}!</h1>
                <p className="text-muted-foreground mt-1">
                  Manage your seedling business and track your performance
                </p>
              </div>
              <Button asChild iconName="Plus" iconPosition="left">
                <Link to="/create-edit-listing">Create New Listing</Link>
              </Button>
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricsCard
              title="Total Listings"
              value="24"
              subtitle="5 pending approval"
              icon="Package"
              trend="up"
              trendValue="+12%"
              color="primary"
            />
            <MetricsCard
              title="Active Sales"
              value="8"
              subtitle="Currently processing"
              icon="ShoppingCart"
              trend="up"
              trendValue="+25%"
              color="success"
            />
            <MetricsCard
              title="Total Revenue"
              value="$2,840.50"
              subtitle="This month"
              icon="DollarSign"
              trend="up"
              trendValue="+18%"
              color="success"
            />
            <MetricsCard
              title="Approval Rate"
              value="92%"
              subtitle="Last 30 days"
              icon="CheckCircle"
              trend="up"
              trendValue="+5%"
              color="primary"
            />
          </div>

          {/* Tab Navigation */}
          <div className="mb-6">
            <TabNavigation
              activeTab={activeTab}
              onTabChange={setActiveTab}
              tabs={tabs}
            />
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <QuickActions />
                  
                  {/* Recent Listings */}
                  <div className="bg-card border border-border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-foreground">Recent Listings</h3>
                      <Button variant="outline" size="sm" asChild>
                        <Link to="#" onClick={() => setActiveTab('listings')}>View All</Link>
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {mockListings?.slice(0, 4)?.map((listing) => (
                        <ListingCard
                          key={listing?.id}
                          listing={listing}
                          onEdit={handleEditListing}
                          onDelete={handleDeleteListing}
                          onView={handleViewListing}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
                <div>
                  <RecentActivity />
                </div>
              </div>
            )}

            {activeTab === 'listings' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">My Listings</h2>
                    <p className="text-muted-foreground">Manage your seedling inventory</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" iconName="Filter">
                      Filter
                    </Button>
                    <Button asChild iconName="Plus" iconPosition="left">
                      <Link to="/create-edit-listing">Add Listing</Link>
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockListings?.map((listing) => (
                    <ListingCard
                      key={listing?.id}
                      listing={listing}
                      onEdit={handleEditListing}
                      onDelete={handleDeleteListing}
                      onView={handleViewListing}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'sales' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">Sales History</h2>
                    <p className="text-muted-foreground">Track your transaction history</p>
                  </div>
                  <Button variant="outline" iconName="Download">
                    Export Data
                  </Button>
                </div>

                <div className="space-y-4">
                  {mockSalesHistory?.map((transaction) => (
                    <SalesHistoryCard
                      key={transaction?.id}
                      transaction={transaction}
                    />
                  ))}
                </div>

                {mockSalesHistory?.length === 0 && (
                  <div className="text-center py-12">
                    <Icon name="ShoppingCart" size={48} className="mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No sales yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Start selling by creating your first listing
                    </p>
                    <Button asChild iconName="Plus" iconPosition="left">
                      <Link to="/create-edit-listing">Create Listing</Link>
                    </Button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="max-w-2xl">
                <RecentActivity />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PlanterDashboard;