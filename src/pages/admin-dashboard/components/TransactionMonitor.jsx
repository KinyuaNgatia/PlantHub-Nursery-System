import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const TransactionMonitor = ({ transactions, onViewTransaction, onRefundTransaction }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'completed', label: 'Completed' },
    { value: 'pending', label: 'Pending' },
    { value: 'refunded', label: 'Refunded' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const filteredTransactions = transactions?.filter(transaction => {
    const matchesSearch = transaction?.buyer?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         transaction?.seller?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         transaction?.plantName?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesStatus = statusFilter === 'all' || transaction?.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sortedTransactions = [...filteredTransactions]?.sort((a, b) => {
    let aValue = a?.[sortField];
    let bValue = b?.[sortField];
    
    if (sortField === 'date') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    
    if (sortDirection === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { color: 'bg-success text-success-foreground', label: 'Completed' },
      pending: { color: 'bg-warning text-warning-foreground', label: 'Pending' },
      refunded: { color: 'bg-secondary text-secondary-foreground', label: 'Refunded' },
      cancelled: { color: 'bg-error text-error-foreground', label: 'Cancelled' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.pending;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-foreground">Transaction Monitor</h3>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
            <Input
              type="search"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full sm:w-64"
            />
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              className="w-full sm:w-40"
            />
            <Button variant="outline" iconName="Download">
              Export
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-4 font-medium text-foreground">
                <button 
                  onClick={() => handleSort('date')}
                  className="flex items-center gap-1 hover:text-primary transition-colors"
                >
                  Date
                  <Icon 
                    name={sortField === 'date' ? (sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
                    size={16} 
                  />
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">Transaction</th>
              <th className="text-left p-4 font-medium text-foreground">
                <button 
                  onClick={() => handleSort('buyer')}
                  className="flex items-center gap-1 hover:text-primary transition-colors"
                >
                  Buyer
                  <Icon 
                    name={sortField === 'buyer' ? (sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
                    size={16} 
                  />
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">
                <button 
                  onClick={() => handleSort('seller')}
                  className="flex items-center gap-1 hover:text-primary transition-colors"
                >
                  Seller
                  <Icon 
                    name={sortField === 'seller' ? (sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
                    size={16} 
                  />
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">
                <button 
                  onClick={() => handleSort('amount')}
                  className="flex items-center gap-1 hover:text-primary transition-colors"
                >
                  Amount
                  <Icon 
                    name={sortField === 'amount' ? (sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
                    size={16} 
                  />
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">Status</th>
              <th className="text-right p-4 font-medium text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedTransactions?.map((transaction) => (
              <tr key={transaction?.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="p-4 text-sm text-foreground">{formatDate(transaction?.date)}</td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <Image 
                        src={transaction?.plantImage} 
                        alt={transaction?.plantName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{transaction?.plantName}</div>
                      <div className="text-sm text-muted-foreground">Qty: {transaction?.quantity}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm text-foreground">{transaction?.buyer}</td>
                <td className="p-4 text-sm text-foreground">{transaction?.seller}</td>
                <td className="p-4 text-sm font-medium text-foreground">{formatPrice(transaction?.amount)}</td>
                <td className="p-4">{getStatusBadge(transaction?.status)}</td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-1">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => onViewTransaction(transaction?.id)}
                      iconName="Eye"
                    />
                    {transaction?.status === 'completed' && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => onRefundTransaction(transaction?.id)}
                        iconName="RotateCcw"
                        className="text-warning hover:text-warning"
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sortedTransactions?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Receipt" size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No transactions found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default TransactionMonitor;