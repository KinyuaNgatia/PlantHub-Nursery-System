import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const RoleBasedNavigation = ({ user, notificationCounts = {}, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = {
    public: [
      { label: 'Browse Marketplace', path: '/marketplace-browse', icon: 'Store', roles: ['public', 'planter', 'admin'] },
    ],
    planter: [
      { label: 'My Dashboard', path: '/planter-dashboard', icon: 'LayoutDashboard', roles: ['planter'] },
      { label: 'My Listings', path: '/create-edit-listing', icon: 'Plus', roles: ['planter'] },
      { label: 'My Profile', path: '/user-profile-management', icon: 'User', roles: ['planter'] },
    ],
    admin: [
      { label: 'Admin Dashboard', path: '/admin-dashboard', icon: 'Shield', roles: ['admin'] },
    ],
    auth: [
      { label: 'Login', path: '/login-registration', icon: 'LogIn', roles: ['public'] },
    ]
  };

  const getVisibleItems = () => {
    if (!user) {
      return [...navigationItems?.public, ...navigationItems?.auth];
    }
    
    if (user?.role === 'admin') {
      return [...navigationItems?.public, ...navigationItems?.admin];
    }
    
    if (user?.role === 'planter') {
      return [...navigationItems?.public, ...navigationItems?.planter];
    }
    
    return navigationItems?.public;
  };

  const visibleItems = getVisibleItems();
  const primaryItems = visibleItems?.slice(0, 4);
  const moreItems = visibleItems?.slice(4);

  const isActive = (path) => location?.pathname === path;

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMoreMenuToggle = () => {
    setIsMoreMenuOpen(!isMoreMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const closeMoreMenu = () => {
    setIsMoreMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMoreMenuOpen && !event?.target?.closest('.more-menu-container')) {
        setIsMoreMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMoreMenuOpen]);

  const renderNotificationBadge = (path) => {
    const count = notificationCounts?.[path];
    if (!count || count === 0) return null;
    
    return (
      <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs font-medium rounded-full h-5 w-5 flex items-center justify-center min-w-[20px] animate-scale-in">
        {count > 99 ? '99+' : count}
      </span>
    );
  };

  const renderNavItem = (item, isMobile = false) => (
    <Link
      key={item?.path}
      to={item?.path}
      onClick={isMobile ? closeMobileMenu : undefined}
      className={`relative flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ease-organic hover:bg-muted ${
        isActive(item?.path)
          ? 'bg-primary text-primary-foreground shadow-organic'
          : 'text-foreground hover:text-primary'
      }`}
    >
      <Icon name={item?.icon} size={18} />
      <span>{item?.label}</span>
      {renderNotificationBadge(item?.path)}
    </Link>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-navigation bg-background border-b border-border shadow-organic">
      <nav className="w-full px-4 h-20">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link to="/marketplace-browse" className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-200">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Sprout" size={24} color="white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-heading font-bold text-xl text-primary">PlantHub</h1>
              <p className="font-caption text-xs text-muted-foreground -mt-1">Nursery</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {primaryItems?.map(item => renderNavItem(item))}
            
            {moreItems?.length > 0 && (
              <div className="relative more-menu-container">
                <Button
                  variant="ghost"
                  onClick={handleMoreMenuToggle}
                  className="flex items-center gap-2"
                >
                  <Icon name="MoreHorizontal" size={18} />
                  <span>More</span>
                </Button>
                
                {isMoreMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-organic-lg z-dropdown animate-slide-in">
                    <div className="py-2">
                      {moreItems?.map(item => (
                        <Link
                          key={item?.path}
                          to={item?.path}
                          onClick={closeMoreMenu}
                          className={`relative flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors duration-200 ${
                            isActive(item?.path) ? 'bg-primary text-primary-foreground' : 'text-popover-foreground'
                          }`}
                        >
                          <Icon name={item?.icon} size={16} />
                          <span>{item?.label}</span>
                          {renderNotificationBadge(item?.path)}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{user?.name}</p>
                  <p className="text-xs text-muted-foreground font-caption capitalize">{user?.role}</p>
                </div>
                <Button variant="outline" onClick={onLogout} iconName="LogOut" iconPosition="left">
                  Logout
                </Button>
              </div>
            ) : (
              <Button asChild>
                <Link to="/login-registration">Get Started</Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            className="md:hidden"
            onClick={handleMobileMenuToggle}
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
          </Button>
        </div>

        {/* Mobile Navigation Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 top-20 z-mobile-nav bg-background border-t border-border md:hidden animate-slide-in">
            <div className="p-4 space-y-2">
              {visibleItems?.map(item => renderNavItem(item, true))}
              
              {user && (
                <div className="pt-4 mt-4 border-t border-border">
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-md mb-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="User" size={16} color="white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{user?.name}</p>
                      <p className="text-xs text-muted-foreground font-caption capitalize">{user?.role}</p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    fullWidth 
                    onClick={() => {
                      onLogout();
                      closeMobileMenu();
                    }}
                    iconName="LogOut"
                    iconPosition="left"
                  >
                    Logout
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default RoleBasedNavigation;