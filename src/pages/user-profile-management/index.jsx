import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import RoleBasedNavigation from '../../components/ui/RoleBasedNavigation';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import ProfileHeader from './components/ProfileHeader';
import TabNavigation from './components/TabNavigation';
import PersonalInfoTab from './components/PersonalInfoTab';
import BusinessDetailsTab from './components/BusinessDetailsTab';
import PaymentSettingsTab from './components/PaymentSettingsTab';
import PreferencesTab from './components/PreferencesTab';

const UserProfileManagement = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [user, setUser] = useState({
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    location: "Portland, Oregon, USA",
    bio: "Passionate organic gardener with 8+ years of experience growing heirloom vegetables and native plants. I specialize in sustainable growing practices and love sharing my knowledge with fellow plant enthusiasts.",
    profilePhoto: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    joinDate: "2023-03-15",
    role: "planter",
    nurseryName: "Green Haven Nursery",
    nurseryDescription: "Family-owned organic nursery specializing in heirloom vegetables, native plants, and sustainable gardening solutions. We've been serving the Portland community for over 5 years with high-quality, locally-grown seedlings.",
    specialties: ['vegetables', 'herbs', 'native', 'organic'],
    businessType: 'small_nursery',
    yearsExperience: '6-10',
    serviceArea: '25',
    businessHours: {
      monday: { open: '08:00', close: '17:00', closed: false },
      tuesday: { open: '08:00', close: '17:00', closed: false },
      wednesday: { open: '08:00', close: '17:00', closed: false },
      thursday: { open: '08:00', close: '17:00', closed: false },
      friday: { open: '08:00', close: '17:00', closed: false },
      saturday: { open: '09:00', close: '16:00', closed: false },
      sunday: { open: '10:00', close: '15:00', closed: false }
    },
    bankAccount: {
      accountHolderName: "Sarah Johnson",
      bankName: "First National Bank",
      accountNumber: "****5678",
      routingNumber: "123456789",
      accountType: "checking"
    },
    paypalEmail: "sarah.payments@email.com",
    preferredPaymentMethod: "bank",
    autoWithdraw: true,
    withdrawalThreshold: "150",
    taxInfo: {
      taxId: "***-**-4567",
      businessName: "Green Haven Nursery LLC",
      address: "1234 Garden Lane, Portland, OR 97201"
    },
    privacy: {
      showEmail: true,
      showPhone: false,
      showLocation: true
    },
    notifications: {
      email: {
        newOrders: true,
        orderUpdates: true,
        paymentReceived: true,
        listingApproved: true,
        listingRejected: true,
        marketingEmails: false,
        weeklyDigest: true
      },
      push: {
        newOrders: true,
        orderUpdates: true,
        paymentReceived: false,
        listingApproved: true,
        listingRejected: true
      },
      sms: {
        newOrders: false,
        orderUpdates: false,
        paymentReceived: false
      }
    },
    marketplace: {
      visibility: 'public',
      autoAcceptOrders: false,
      showInventoryCount: true,
      allowBulkOrders: true,
      requireOrderNotes: false
    },
    communication: {
      allowDirectMessages: true,
      showOnlineStatus: true,
      autoReplyEnabled: true,
      autoReplyMessage: "Thank you for your interest! I\'ll respond within 24 hours with availability and pricing details."
    },
    language: 'en',
    timezone: 'America/Los_Angeles',
    currency: 'USD'
  });

  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/planter-dashboard' },
    { label: 'Profile Management', path: '/user-profile-management' }
  ];

  const notificationCounts = {
    '/planter-dashboard': 3,
    '/create-edit-listing': 1
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
    window.location.href = '/login-registration';
  };

  const handleUserUpdate = (updatedData) => {
    setUser(prevUser => ({
      ...prevUser,
      ...updatedData
    }));
    
    // Simulate API call success
    setTimeout(() => {
      alert('Profile updated successfully!');
    }, 100);
  };

  const handlePhotoUpdate = (newPhotoUrl) => {
    setUser(prevUser => ({
      ...prevUser,
      profilePhoto: newPhotoUrl
    }));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return <PersonalInfoTab user={user} onUpdate={handleUserUpdate} />;
      case 'business':
        return <BusinessDetailsTab user={user} onUpdate={handleUserUpdate} />;
      case 'payment':
        return <PaymentSettingsTab user={user} onUpdate={handleUserUpdate} />;
      case 'preferences':
        return <PreferencesTab user={user} onUpdate={handleUserUpdate} />;
      default:
        return <PersonalInfoTab user={user} onUpdate={handleUserUpdate} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Profile Management - PlantHub Nursery</title>
        <meta name="description" content="Manage your profile, business details, payment settings, and preferences on PlantHub Nursery marketplace." />
      </Helmet>

      <RoleBasedNavigation 
        user={user} 
        notificationCounts={notificationCounts}
        onLogout={handleLogout}
      />

      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <BreadcrumbTrail items={breadcrumbItems} className="mb-6" />

          {/* Profile Header */}
          <ProfileHeader 
            user={user} 
            onPhotoUpdate={handlePhotoUpdate}
          />

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Tab Navigation */}
            <TabNavigation 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />

            {/* Tab Content */}
            <div className="flex-1">
              <div className="bg-background">
                {renderTabContent()}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserProfileManagement;