import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedNavigation from '../../components/ui/RoleBasedNavigation';
import StatsCard from './components/StatsCard';
import PendingApprovalCard from './components/PendingApprovalCard';
import UserManagementTable from './components/UserManagementTable';
import TransactionMonitor from './components/TransactionMonitor';
import ReportsSection from './components/ReportsSection';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(null);

  // Mock admin user data
  const adminUser = {
    id: 'admin-001',
    name: 'Admin User',
    email: 'admin@planthub.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  };

  // Mock dashboard statistics
  const dashboardStats = [
    {
      title: 'Total Users',
      value: '1,247',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'Users',
      color: 'primary'
    },
    {
      title: 'Pending Approvals',
      value: '23',
      change: '+5',
      changeType: 'warning',
      icon: 'Clock',
      color: 'warning'
    },
    {
      title: 'Active Listings',
      value: '892',
      change: '+8.2%',
      changeType: 'positive',
      icon: 'Store',
      color: 'success'
    },
    {
      title: 'Total Revenue',
      value: '$24,580',
      change: '+15.3%',
      changeType: 'positive',
      icon: 'DollarSign',
      color: 'primary'
    }
  ];

  // Mock pending approvals data
  const pendingApprovals = [
    {
      id: 'listing-001',
      name: 'Monstera Deliciosa',
      category: 'Indoor Plants',
      price: 45.99,
      quantity: 12,
      seller: 'Green Thumb Gardens',
      image: 'https://images.unsplash.com/photo-1545239705-1564e58b9e4a?w=300&h=300&fit=crop',
      submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: 'listing-002',
      name: 'Snake Plant',
      category: 'Air Purifying',
      price: 28.50,
      quantity: 8,
      seller: 'Urban Jungle Co',
      image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=300&h=300&fit=crop',
      submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    },
    {
      id: 'listing-003',
      name: 'Fiddle Leaf Fig',
      category: 'Statement Plants',
      price: 89.99,
      quantity: 5,
      seller: 'Plant Paradise',
      image: 'https://images.unsplash.com/photo-1509423350716-97f2360af2e4?w=300&h=300&fit=crop',
      submittedAt: new Date(Date.now() - 3 * 60 * 60 * 1000)
    }
  ];

  // Mock users data
  const usersData = [
    {
      id: 'user-001',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      joinedAt: new Date('2024-01-15'),
      listingsCount: 12,
      totalSales: 1250,
      status: 'active'
    },
    {
      id: 'user-002',
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      joinedAt: new Date('2024-02-20'),
      listingsCount: 8,
      totalSales: 890,
      status: 'active'
    },
    {
      id: 'user-003',
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@email.com',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      joinedAt: new Date('2024-03-10'),
      listingsCount: 15,
      totalSales: 2100,
      status: 'suspended'
    },
    {
      id: 'user-004',
      name: 'David Wilson',
      email: 'david.wilson@email.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      joinedAt: new Date('2024-01-05'),
      listingsCount: 20,
      totalSales: 3200,
      status: 'active'
    }
  ];

  // Mock transactions data
  const transactionsData = [
    {
      id: 'txn-001',
      date: new Date(Date.now() - 2 * 60 * 60 * 1000),
      plantName: 'Monstera Deliciosa',
      plantImage: 'https://images.unsplash.com/photo-1545239705-1564e58b9e4a?w=100&h=100&fit=crop',
      buyer: 'Alice Cooper',
      seller: 'Green Thumb Gardens',
      quantity: 2,
      amount: 91.98,
      status: 'completed'
    },
    {
      id: 'txn-002',
      date: new Date(Date.now() - 4 * 60 * 60 * 1000),
      plantName: 'Snake Plant',
      plantImage: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=100&h=100&fit=crop',
      buyer: 'Bob Martinez',
      seller: 'Urban Jungle Co',
      quantity: 1,
      amount: 28.50,
      status: 'pending'
    },
    {
      id: 'txn-003',
      date: new Date(Date.now() - 6 * 60 * 60 * 1000),
      plantName: 'Fiddle Leaf Fig',
      plantImage: 'https://images.unsplash.com/photo-1509423350716-97f2360af2e4?w=100&h=100&fit=crop',
      buyer: 'Carol Davis',
      seller: 'Plant Paradise',
      quantity: 1,
      amount: 89.99,
      status: 'completed'
    }
  ];

  useEffect(() => {
    // Check if user is admin
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const userData = JSON.parse(currentUser);
      if (userData?.role !== 'admin') {
        navigate('/marketplace-browse');
        return;
      }
      setUser(userData);
    } else {
      setUser(adminUser);
      localStorage.setItem('currentUser', JSON.stringify(adminUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    navigate('/marketplace-browse');
  };

  const handleApproveListing = (listingId) => {
    console.log('Approving listing:', listingId);
    // Implementation would update listing status
  };

  const handleRejectListing = (listingId) => {
    console.log('Rejecting listing:', listingId);
    // Implementation would update listing status
  };

  const handleViewListingDetails = (listingId) => {
    console.log('Viewing listing details:', listingId);
    // Implementation would show detailed listing view
  };

  const handleUserStatusChange = (userId, newStatus) => {
    console.log('Changing user status:', userId, newStatus);
    // Implementation would update user status
  };

  const handleViewUserProfile = (userId) => {
    console.log('Viewing user profile:', userId);
    // Implementation would navigate to user profile
  };

  const handleDeleteUser = (userId) => {
    console.log('Deleting user:', userId);
    // Implementation would delete user account
  };

  const handleViewTransaction = (transactionId) => {
    console.log('Viewing transaction:', transactionId);
    // Implementation would show transaction details
  };

  const handleRefundTransaction = (transactionId) => {
    console.log('Refunding transaction:', transactionId);
    // Implementation would process refund
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'approvals', label: 'Pending Approvals', icon: 'Clock' },
    { id: 'users', label: 'User Management', icon: 'Users' },
    { id: 'transactions', label: 'Transactions', icon: 'Receipt' },
    { id: 'reports', label: 'Reports', icon: 'BarChart3' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {dashboardStats?.map((stat, index) => (
                <StatsCard key={index} {...stat} />
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">Recent Approvals</h3>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setActiveTab('approvals')}
                  >
                    View All
                  </Button>
                </div>
                <div className="space-y-3">
                  {pendingApprovals?.slice(0, 3)?.map((listing) => (
                    <PendingApprovalCard
                      key={listing?.id}
                      listing={listing}
                      onApprove={handleApproveListing}
                      onReject={handleRejectListing}
                      onViewDetails={handleViewListingDetails}
                    />
                  ))}
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setActiveTab('transactions')}
                  >
                    View All
                  </Button>
                </div>
                <div className="space-y-3">
                  {transactionsData?.slice(0, 3)?.map((transaction) => (
                    <div key={transaction?.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-background">
                        <img 
                          src={transaction?.plantImage} 
                          alt={transaction?.plantName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">{transaction?.plantName}</p>
                        <p className="text-sm text-muted-foreground">{transaction?.buyer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">${transaction?.amount}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          transaction?.status === 'completed' 
                            ? 'bg-success text-success-foreground' :'bg-warning text-warning-foreground'
                        }`}>
                          {transaction?.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'approvals':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Pending Approvals</h2>
              <div className="flex items-center gap-2">
                <Button variant="outline" iconName="Filter">
                  Filter
                </Button>
                <Button variant="outline" iconName="Download">
                  Export
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {pendingApprovals?.map((listing) => (
                <PendingApprovalCard
                  key={listing?.id}
                  listing={listing}
                  onApprove={handleApproveListing}
                  onReject={handleRejectListing}
                  onViewDetails={handleViewListingDetails}
                />
              ))}
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">User Management</h2>
              <Button variant="outline" iconName="UserPlus">
                Add User
              </Button>
            </div>
            <UserManagementTable
              users={usersData}
              onStatusChange={handleUserStatusChange}
              onViewProfile={handleViewUserProfile}
              onDeleteUser={handleDeleteUser}
            />
          </div>
        );

      case 'transactions':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Transaction Monitor</h2>
              <Button variant="outline" iconName="RefreshCw">
                Refresh
              </Button>
            </div>
            <TransactionMonitor
              transactions={transactionsData}
              onViewTransaction={handleViewTransaction}
              onRefundTransaction={handleRefundTransaction}
            />
          </div>
        );

      case 'reports':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Reports & Analytics</h2>
              <Button variant="outline" iconName="Settings">
                Configure
              </Button>
            </div>
            <ReportsSection />
          </div>
        );

      default:
        return null;
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Icon name="Loader2" size={48} className="mx-auto text-primary animate-spin mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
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
          '/admin-dashboard': pendingApprovals?.length
        }}
      />
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Shield" size={24} color="white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-muted-foreground">Manage your PlantHub marketplace</p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mb-8">
            <div className="border-b border-border">
              <nav className="flex space-x-8 overflow-x-auto">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                    }`}
                  >
                    <Icon name={tab?.icon} size={18} />
                    {tab?.label}
                    {tab?.id === 'approvals' && pendingApprovals?.length > 0 && (
                      <span className="bg-warning text-warning-foreground text-xs font-medium rounded-full h-5 w-5 flex items-center justify-center min-w-[20px]">
                        {pendingApprovals?.length}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="min-h-[600px]">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;