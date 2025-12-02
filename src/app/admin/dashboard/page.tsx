'use client';

import React from 'react';
import {
  Users,
  GraduationCap,
  UserCheck,
  DollarSign,
  Plus,
  BookOpen,
  Bell,
  Clock,
  TrendingUp,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// Dummy data
const statCards = [
  {
    title: 'Total Students',
    value: '1,256',
    icon: GraduationCap,
    color: 'bg-orange-500',
    bgGradient: 'from-orange-50 to-orange-100',
    change: '+12%',
    changeType: 'positive' as const,
  },
  {
    title: 'Total Teachers',
    value: '102',
    icon: Users,
    color: 'bg-purple-500',
    bgGradient: 'from-purple-50 to-purple-100',
    change: '+5%',
    changeType: 'positive' as const,
  },
  {
    title: 'Total Parents',
    value: '1,180',
    icon: UserCheck,
    color: 'bg-blue-500',
    bgGradient: 'from-blue-50 to-blue-100',
    change: '+8%',
    changeType: 'positive' as const,
  },
  {
    title: 'Total Earnings',
    value: '$45,230',
    icon: DollarSign,
    color: 'bg-green-500',
    bgGradient: 'from-green-50 to-green-100',
    change: '+18%',
    changeType: 'positive' as const,
  },
];

const attendanceData = [
  { name: 'Week 1', present: 85, absent: 15, late: 5 },
  { name: 'Week 2', present: 92, absent: 8, late: 3 },
  { name: 'Week 3', present: 88, absent: 12, late: 4 },
  { name: 'Week 4', present: 95, absent: 5, late: 2 },
  { name: 'Week 5', present: 90, absent: 10, late: 3 },
  { name: 'Week 6', present: 93, absent: 7, late: 2 },
];

const feesCollectionData = [
  { month: 'Jan', collected: 42000, pending: 8000 },
  { month: 'Feb', collected: 45000, pending: 5000 },
  { month: 'Mar', collected: 48000, pending: 7000 },
  { month: 'Apr', collected: 46000, pending: 6000 },
  { month: 'May', collected: 49000, pending: 4000 },
  { month: 'Jun', collected: 52000, pending: 3000 },
];

const recentActivities = [
  {
    id: 1,
    type: 'student',
    action: 'New student enrolled',
    name: 'Sarah Johnson',
    time: '2 minutes ago',
    icon: CheckCircle2,
    color: 'text-green-500',
  },
  {
    id: 2,
    type: 'class',
    action: 'Class created',
    name: 'Mathematics - Grade 10',
    time: '15 minutes ago',
    icon: BookOpen,
    color: 'text-blue-500',
  },
  {
    id: 3,
    type: 'notice',
    action: 'Notice sent',
    name: 'Parent-Teacher Meeting',
    time: '1 hour ago',
    icon: Bell,
    color: 'text-purple-500',
  },
  {
    id: 4,
    type: 'payment',
    action: 'Fee payment received',
    name: 'John Doe - $500',
    time: '2 hours ago',
    icon: DollarSign,
    color: 'text-green-500',
  },
  {
    id: 5,
    type: 'attendance',
    action: 'Attendance marked',
    name: 'Grade 8 - Morning Session',
    time: '3 hours ago',
    icon: CheckCircle2,
    color: 'text-blue-500',
  },
];

const quickActions = [
  {
    label: 'Add Student',
    icon: Plus,
    color: 'bg-primary hover:bg-primary/90',
  },
  {
    label: 'Create Class',
    icon: BookOpen,
    color: 'bg-blue-500 hover:bg-blue-600',
  },
  {
    label: 'Send Notice',
    icon: Bell,
    color: 'bg-purple-500 hover:bg-purple-600',
  },
];

const DashboardPage = () => {
  return (
    <div className='space-y-6'>
      {/* Page Header */}
      <div>
        <h1 className='text-3xl font-bold text-foreground'>Dashboard</h1>
        <p className='text-muted-foreground mt-1'>
          Welcome back! Here's what's happening with your school today.
        </p>
      </div>

      {/* Stat Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              className='overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow duration-300'
            >
              <CardContent className='p-6'>
                <div className='flex items-center justify-between'>
                  <div className='flex-1'>
                    <p className='text-sm font-medium text-muted-foreground mb-1'>
                      {stat.title}
                    </p>
                    <h3 className='text-3xl font-bold text-foreground mb-2'>
                      {stat.value}
                    </h3>
                    <div className='flex items-center gap-1 text-sm'>
                      <TrendingUp className='h-4 w-4 text-green-500' />
                      <span className='text-green-600 font-medium'>
                        {stat.change}
                      </span>
                      <span className='text-muted-foreground'>vs last month</span>
                    </div>
                  </div>
                  <div
                    className={`${stat.color} p-4 rounded-xl shadow-sm`}
                  >
                    <Icon className='h-6 w-6 text-white' />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {/* Attendance Overview Graph */}
        <Card className='border-0 shadow-md'>
          <CardHeader>
            <CardTitle className='text-xl font-semibold'>
              Attendance Overview
            </CardTitle>
            <p className='text-sm text-muted-foreground mt-1'>
              Weekly attendance statistics
            </p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width='100%' height={300}>
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray='3 3' stroke='#e5e7eb' />
                <XAxis
                  dataKey='name'
                  stroke='#6b7280'
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis
                  stroke='#6b7280'
                  fontSize={12}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Legend />
                <Line
                  type='monotone'
                  dataKey='present'
                  stroke='#10b981'
                  strokeWidth={2}
                  dot={{ fill: '#10b981', r: 4 }}
                  name='Present'
                />
                <Line
                  type='monotone'
                  dataKey='absent'
                  stroke='#ef4444'
                  strokeWidth={2}
                  dot={{ fill: '#ef4444', r: 4 }}
                  name='Absent'
                />
                <Line
                  type='monotone'
                  dataKey='late'
                  stroke='#f59e0b'
                  strokeWidth={2}
                  dot={{ fill: '#f59e0b', r: 4 }}
                  name='Late'
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fees Collection Chart */}
        <Card className='border-0 shadow-md'>
          <CardHeader>
            <CardTitle className='text-xl font-semibold'>
              Fees Collection
            </CardTitle>
            <p className='text-sm text-muted-foreground mt-1'>
              Monthly collection vs pending
            </p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width='100%' height={300}>
              <BarChart data={feesCollectionData}>
                <CartesianGrid strokeDasharray='3 3' stroke='#e5e7eb' />
                <XAxis
                  dataKey='month'
                  stroke='#6b7280'
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis
                  stroke='#6b7280'
                  fontSize={12}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Legend />
                <Bar
                  dataKey='collected'
                  fill='#10b981'
                  radius={[8, 8, 0, 0]}
                  name='Collected'
                />
                <Bar
                  dataKey='pending'
                  fill='#f59e0b'
                  radius={[8, 8, 0, 0]}
                  name='Pending'
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Recent Activities and Quick Actions */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        {/* Recent Activities */}
        <Card className='lg:col-span-2 border-0 shadow-md'>
          <CardHeader>
            <CardTitle className='text-xl font-semibold'>
              Recent Activities
            </CardTitle>
            <p className='text-sm text-muted-foreground mt-1'>
              Latest updates and events
            </p>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {recentActivities.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div
                    key={activity.id}
                    className='flex items-start gap-4 pb-4 border-b last:border-0 last:pb-0'
                  >
                    <div
                      className={`${activity.color} bg-opacity-10 p-2 rounded-lg`}
                    >
                      <Icon className={`h-5 w-5 ${activity.color}`} />
                    </div>
                    <div className='flex-1 min-w-0'>
                      <p className='text-sm font-medium text-foreground'>
                        {activity.action}
                      </p>
                      <p className='text-sm text-muted-foreground mt-0.5'>
                        {activity.name}
                      </p>
                      <div className='flex items-center gap-1 mt-2 text-xs text-muted-foreground'>
                        <Clock className='h-3 w-3' />
                        {activity.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className='border-0 shadow-md'>
          <CardHeader>
            <CardTitle className='text-xl font-semibold'>Quick Actions</CardTitle>
            <p className='text-sm text-muted-foreground mt-1'>
              Frequently used actions
            </p>
          </CardHeader>
          <CardContent>
            <div className='space-y-3'>
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={index}
                    className={`w-full justify-start ${action.color} text-white shadow-sm hover:shadow-md transition-shadow`}
                    size='lg'
                  >
                    <Icon className='h-5 w-5 mr-2' />
                    {action.label}
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
