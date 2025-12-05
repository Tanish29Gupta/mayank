import React from 'react';
import { IndianRupee, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import StatCard from '../shared/StatCard';

interface BudgetOverviewProps {
  selectedProject: string;
}

const BudgetOverview: React.FC<BudgetOverviewProps> = ({ selectedProject }) => {
  // Mock data - in real app, this would come from API based on selectedProject
  const budgetStats = [
    {
      title: 'Total Budget',
      value: '₹1.75M',
      change: '+12% from last month',
      changeType: 'positive' as const,
      icon: IndianRupee,
      color: 'blue' as const,
    },
    {
      title: 'Spent to Date',
      value: '₹1.2M',
      change: '68% of budget used',
      changeType: 'neutral' as const,
      icon: TrendingUp,
      color: 'green' as const,
    },
    {
      title: 'Remaining Budget',
      value: '₹550K',
      change: '32% remaining',
      changeType: 'positive' as const,
      icon: TrendingDown,
      color: 'orange' as const,
    },
    {
      title: 'Over Budget Items',
      value: '3',
      change: 'Requires attention',
      changeType: 'negative' as const,
      icon: AlertTriangle,
      color: 'red' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {budgetStats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default BudgetOverview;