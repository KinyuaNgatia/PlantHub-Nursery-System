import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const ReportsSection = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30days');
  const [selectedChart, setSelectedChart] = useState('revenue');

  const periodOptions = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 3 Months' },
    { value: '1year', label: 'Last Year' }
  ];

  const chartOptions = [
    { value: 'revenue', label: 'Revenue Trends' },
    { value: 'users', label: 'User Growth' },
    { value: 'listings', label: 'Listing Activity' },
    { value: 'categories', label: 'Category Distribution' }
  ];

  // Mock data for charts
  const revenueData = [
    { name: 'Week 1', revenue: 2400, transactions: 24 },
    { name: 'Week 2', revenue: 1398, transactions: 18 },
    { name: 'Week 3', revenue: 9800, transactions: 45 },
    { name: 'Week 4', revenue: 3908, transactions: 32 },
    { name: 'Week 5', revenue: 4800, transactions: 38 }
  ];

  const userGrowthData = [
    { name: 'Jan', users: 400 },
    { name: 'Feb', users: 300 },
    { name: 'Mar', users: 600 },
    { name: 'Apr', users: 800 },
    { name: 'May', users: 700 },
    { name: 'Jun', users: 900 }
  ];

  const categoryData = [
    { name: 'Flowering Plants', value: 35, color: '#2D5A27' },
    { name: 'Succulents', value: 25, color: '#7B9A6B' },
    { name: 'Herbs', value: 20, color: '#D4A574' },
    { name: 'Trees', value: 15, color: '#4A7C59' },
    { name: 'Others', value: 5, color: '#B8860B' }
  ];

  const renderChart = () => {
    switch (selectedChart) {
      case 'revenue':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E9E5" />
              <XAxis dataKey="name" stroke="#5A6B5A" />
              <YAxis stroke="#5A6B5A" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E5E9E5',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="revenue" fill="#2D5A27" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'users':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E9E5" />
              <XAxis dataKey="name" stroke="#5A6B5A" />
              <YAxis stroke="#5A6B5A" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E5E9E5',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="users" 
                stroke="#2D5A27" 
                strokeWidth={3}
                dot={{ fill: '#2D5A27', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'categories':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
              >
                {categoryData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
      
      default:
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E9E5" />
              <XAxis dataKey="name" stroke="#5A6B5A" />
              <YAxis stroke="#5A6B5A" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E5E9E5',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="transactions" fill="#7B9A6B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
    }
  };

  const reportCards = [
    {
      title: 'Total Revenue',
      value: '$24,580',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'DollarSign'
    },
    {
      title: 'Active Users',
      value: '1,247',
      change: '+8.2%',
      changeType: 'positive',
      icon: 'Users'
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '-0.5%',
      changeType: 'negative',
      icon: 'TrendingUp'
    },
    {
      title: 'Avg. Order Value',
      value: '$45.60',
      change: '+5.1%',
      changeType: 'positive',
      icon: 'ShoppingCart'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Report Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportCards?.map((card, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{card?.title}</p>
                <p className="text-2xl font-bold text-foreground mt-1">{card?.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Icon 
                    name={card?.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'} 
                    size={14} 
                    className={card?.changeType === 'positive' ? 'text-success' : 'text-error'}
                  />
                  <span className={`text-sm font-medium ${card?.changeType === 'positive' ? 'text-success' : 'text-error'}`}>
                    {card?.change}
                  </span>
                </div>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={card?.icon} size={20} className="text-primary" />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Charts Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h3 className="text-lg font-semibold text-foreground">Analytics Dashboard</h3>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <Select
              options={chartOptions}
              value={selectedChart}
              onChange={setSelectedChart}
              className="w-full sm:w-48"
            />
            <Select
              options={periodOptions}
              value={selectedPeriod}
              onChange={setSelectedPeriod}
              className="w-full sm:w-40"
            />
            <Button variant="outline" iconName="Download">
              Export
            </Button>
          </div>
        </div>

        <div className="w-full h-80">
          {renderChart()}
        </div>
      </div>
      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Reports</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Button variant="outline" iconName="FileText" iconPosition="left">
            User Report
          </Button>
          <Button variant="outline" iconName="BarChart3" iconPosition="left">
            Sales Report
          </Button>
          <Button variant="outline" iconName="PieChart" iconPosition="left">
            Category Report
          </Button>
          <Button variant="outline" iconName="TrendingUp" iconPosition="left">
            Growth Report
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReportsSection;