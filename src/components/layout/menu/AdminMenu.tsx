'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Mail,
  MonitorPlay,
  PieChartIcon,
  File,
  Workflow,
  History,
  FileText,
  LockKeyhole,
  ChevronDown,
  Users,
  GraduationCap,
  Calendar,
  ClipboardCheck,
  BookOpen,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupContent,
} from '@/components/ui/sidebar';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { useAdminLayoutContext } from '@/contexts';

type MenuItem = {
  label: string;
  href?: string;
  key: string;
  icon: React.ReactNode;
  children?: Array<{
    label: string;
    href: string;
    key: string;
    icon: React.ReactNode;
  }>;
};

export const AdminMenu = () => {
  const { collapsed } = useAdminLayoutContext();
  const [selectedKey, setSelectedKey] = useState<string>('dashboard');
  // const router = useRouter();
  const pathName = usePathname();

  useEffect(() => {
    if (pathName) {
      const pathParts = pathName.split('/');
      // Handle nested routes like /admin/dashboard/attendance or /admin/dashboard/exams
      if (pathParts.length > 3 && pathParts[2] === 'dashboard') {
        setSelectedKey(pathParts[3] || 'dashboard');
      } else {
        setSelectedKey(pathParts[2] || 'dashboard');
      }
    }
  }, [pathName]);

  const menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      href: '/admin/dashboard',
      key: 'dashboard',
      icon: <PieChartIcon className='h-4 w-4' />,
    },
    {
      label: 'Students',
      href: '/admin/students',
      key: 'students',
      icon: <GraduationCap className='h-4 w-4' />,
    },
    {
      label: 'Teachers',
      href: '/admin/teachers',
      key: 'teachers',
      icon: <Users className='h-4 w-4' />,
    },
    {
      label: 'Class & Routine',
      href: '/admin/routine',
      key: 'routine',
      icon: <Calendar className='h-4 w-4' />,
    },
    {
      label: 'Attendance',
      href: '/admin/dashboard/attendance',
      key: 'attendance',
      icon: <ClipboardCheck className='h-4 w-4' />,
    },
    {
      label: 'Exams & Results',
      href: '/admin/dashboard/exams',
      key: 'exams',
      icon: <BookOpen className='h-4 w-4' />,
    },
    // {
    //   label: 'Email Management',
    //   key: 'email-management',
    //   icon: <Mail className='h-4 w-4' />,
    //   children: [
    //     {
    //       label: 'Email Credentials',
    //       href: '/admin/email-credential',
    //       key: 'email-credential',
    //       icon: <LockKeyhole className='h-4 w-4' />,
    //     },
    //     {
    //       label: 'Email Templates',
    //       href: '/admin/email-templates',
    //       key: 'email-templates',
    //       icon: <File className='h-4 w-4' />,
    //     },
    //     {
    //       label: 'Email Automations',
    //       href: '/admin/email-automations',
    //       key: 'email-automations',
    //       icon: <Workflow className='h-4 w-4' />,
    //     },
    //     {
    //       label: 'Email Promotion',
    //       href: '/admin/email-promotion',
    //       key: 'email-promotion',
    //       icon: <FileText className='h-4 w-4' />,
    //     },
    //     {
    //       label: 'Email History',
    //       href: '/admin/email-history',
    //       key: 'email-history',
    //       icon: <History className='h-4 w-4' />,
    //     },
    //   ],
    // },
    // {
    //   label: 'Template',
    //   href: '/admin/template',
    //   key: 'template',
    //   icon: <MonitorPlay className='h-4 w-4' />,
    // },
  ];

  return (
    <SidebarGroupContent>
      <SidebarMenu>
        {menuItems.map((item) =>
          item?.children ? (
            <SidebarMenuItem key={item.key}>
              <Collapsible defaultOpen>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    className={cn(
                      'flex w-full items-center justify-between',
                      selectedKey === item.key &&
                        'bg-accent text-accent-foreground'
                    )}
                  >
                    <div className='flex items-center gap-2'>
                      {item.icon}
                      {!collapsed && <span>{item.label}</span>}
                    </div>
                    {!collapsed && <ChevronDown className='h-4 w-4' />}
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent className='ml-4 flex flex-col gap-1'>
                  {item.children.map((child) => (
                    <SidebarMenuItem key={child.key}>
                      <SidebarMenuButton asChild>
                        <Link
                          href={child.href}
                          className={cn(
                            'flex items-center gap-2',
                            selectedKey === child.key &&
                              'bg-accent font-semibold text-accent-foreground'
                          )}
                        >
                          {child.icon}
                          {!collapsed && <span>{child.label}</span>}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            </SidebarMenuItem>
          ) : (
            <SidebarMenuItem key={item.key}>
              <SidebarMenuButton asChild>
                <Link
                  href={item.href!}
                  className={cn(
                    'flex items-center gap-2',
                    selectedKey === item.key &&
                      'bg-accent font-semibold text-accent-foreground'
                  )}
                >
                  {item.icon}
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        )}
      </SidebarMenu>
    </SidebarGroupContent>
  );
};
