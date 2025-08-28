import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import MarketplaceBrowse from './pages/marketplace-browse';
import AdminDashboard from './pages/admin-dashboard';
import CreateEditListing from './pages/create-edit-listing';
import LoginRegistration from './pages/login-registration';
import UserProfileManagement from './pages/user-profile-management';
import PlanterDashboard from './pages/planter-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/marketplace-browse" element={<MarketplaceBrowse />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/create-edit-listing" element={<CreateEditListing />} />
        <Route path="/login-registration" element={<LoginRegistration />} />
        <Route path="/user-profile-management" element={<UserProfileManagement />} />
        <Route path="/planter-dashboard" element={<PlanterDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
