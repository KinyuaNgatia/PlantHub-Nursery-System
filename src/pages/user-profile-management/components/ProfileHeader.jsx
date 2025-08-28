import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';


const ProfileHeader = ({ user, onPhotoUpdate }) => {
  const [isUploading, setIsUploading] = useState(false);

  const handlePhotoUpload = async (event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;

    setIsUploading(true);
    
    // Simulate upload process
    setTimeout(() => {
      const reader = new FileReader();
      reader.onload = (e) => {
        onPhotoUpdate(e?.target?.result);
        setIsUploading(false);
      };
      reader?.readAsDataURL(file);
    }, 1500);
  };

  const completionPercentage = () => {
    const fields = [
      user?.name, user?.email, user?.phone, user?.location,
      user?.nurseryName, user?.nurseryDescription, user?.specialties,
      user?.bankAccount, user?.paypalEmail
    ];
    const completed = fields?.filter(field => field && field?.trim() !== '')?.length;
    return Math.round((completed / fields?.length) * 100);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        {/* Profile Photo */}
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-muted border-4 border-background shadow-organic">
            <Image
              src={user?.profilePhoto || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"}
              alt={`${user?.name}'s profile`}
              className="w-full h-full object-cover"
            />
          </div>
          
          <label className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-2 cursor-pointer hover:bg-primary/90 transition-colors duration-200 shadow-organic">
            <Icon name={isUploading ? "Loader2" : "Camera"} size={16} className={isUploading ? "animate-spin" : ""} />
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
              disabled={isUploading}
            />
          </label>
        </div>

        {/* User Info */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{user?.name}</h1>
              <p className="text-muted-foreground font-caption">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <Icon name="MapPin" size={14} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{user?.location || "Location not set"}</span>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-2">
              <div className="flex items-center gap-2">
                <Icon name="Shield" size={16} className="text-success" />
                <span className="text-sm font-medium text-success">Verified Planter</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Member since {new Date(user.joinDate)?.toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Profile Completion */}
      <div className="mt-6 p-4 bg-muted rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Profile Completion</span>
          <span className="text-sm font-bold text-primary">{completionPercentage()}%</span>
        </div>
        <div className="w-full bg-background rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-500 ease-organic"
            style={{ width: `${completionPercentage()}%` }}
          />
        </div>
        {completionPercentage() < 100 && (
          <p className="text-xs text-muted-foreground mt-2">
            Complete your profile to increase visibility and build trust with buyers
          </p>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;