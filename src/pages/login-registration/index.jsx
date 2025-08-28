import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import AuthTabs from './components/AuthTabs';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import SocialLogin from './components/SocialLogin';
import PromotionalContent from './components/PromotionalContent';

const LoginRegistration = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Mock credentials for testing
  const mockCredentials = {
    planter: { email: 'planter@planthub.com', password: 'planter123' },
    admin: { email: 'admin@planthub.com', password: 'admin123' }
  };

  const handleLogin = async (formData) => {
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Check mock credentials
      if (formData?.email === mockCredentials?.admin?.email && formData?.password === mockCredentials?.admin?.password) {
        // Admin login
        const adminUser = {
          id: 1,
          name: 'Admin User',
          email: formData?.email,
          role: 'admin'
        };
        localStorage.setItem('user', JSON.stringify(adminUser));
        navigate('/admin-dashboard');
      } else if (formData?.email === mockCredentials?.planter?.email && formData?.password === mockCredentials?.planter?.password) {
        // Planter login
        const planterUser = {
          id: 2,
          name: 'John Planter',
          email: formData?.email,
          role: 'planter',
          phone: '+1 (555) 123-4567',
          location: 'San Francisco, CA'
        };
        localStorage.setItem('user', JSON.stringify(planterUser));
        navigate('/planter-dashboard');
      } else {
        setError('Invalid email or password. Use planter@planthub.com/planter123 or admin@planthub.com/admin123');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (formData) => {
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create new planter user
      const newUser = {
        id: Date.now(),
        name: formData?.name,
        email: formData?.email,
        role: 'planter',
        phone: formData?.phone,
        location: formData?.location,
        createdAt: new Date()?.toISOString()
      };
      
      localStorage.setItem('user', JSON.stringify(newUser));
      navigate('/planter-dashboard');
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate social login
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const socialUser = {
        id: Date.now(),
        name: `${provider} User`,
        email: `user@${provider}.com`,
        role: 'planter',
        phone: '+1 (555) 987-6543',
        location: 'New York, NY'
      };
      
      localStorage.setItem('user', JSON.stringify(socialUser));
      navigate('/planter-dashboard');
    } catch (err) {
      setError(`${provider} login failed. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo and Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Sprout" size={32} color="white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">PlantHub Nursery</h1>
            <p className="text-muted-foreground">
              {activeTab === 'login' ?'Welcome back! Sign in to your account' :'Join our community of plant enthusiasts'
              }
            </p>
          </div>

          {/* Auth Tabs */}
          <AuthTabs activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Auth Forms */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-organic">
            {activeTab === 'login' ? (
              <LoginForm
                onSubmit={handleLogin}
                isLoading={isLoading}
                error={error}
              />
            ) : (
              <RegisterForm
                onSubmit={handleRegister}
                isLoading={isLoading}
                error={error}
              />
            )}

            {/* Social Login */}
            <div className="mt-6">
              <SocialLogin
                onSocialLogin={handleSocialLogin}
                isLoading={isLoading}
              />
            </div>
          </div>

          {/* Footer Links */}
          <div className="text-center mt-6 space-y-2">
            <p className="text-sm text-muted-foreground">
              By continuing, you agree to our{' '}
              <button className="text-primary hover:text-primary/80 transition-colors duration-200">
                Terms of Service
              </button>{' '}
              and{' '}
              <button className="text-primary hover:text-primary/80 transition-colors duration-200">
                Privacy Policy
              </button>
            </p>
            
            <div className="flex items-center justify-center gap-4 text-sm">
              <button 
                onClick={() => navigate('/marketplace-browse')}
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                Browse Marketplace
              </button>
              <span className="text-border">•</span>
              <button className="text-muted-foreground hover:text-primary transition-colors duration-200">
                Help & Support
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Promotional Content - Desktop Only */}
      <div className="hidden lg:block lg:w-1/2 p-8">
        <PromotionalContent />
      </div>
    </div>
  );
};

export default LoginRegistration;