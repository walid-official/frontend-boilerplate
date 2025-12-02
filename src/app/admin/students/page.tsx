'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Filter,
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  User,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  XCircle,
  Clock,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

// Dummy student data
interface Student {
  id: string;
  name: string;
  class: string;
  roll: string;
  phone: string;
  status: 'active' | 'inactive' | 'pending';
  email?: string;
  address?: string;
  admissionDate?: string;
  avatar?: string;
}

const dummyStudents: Student[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    class: 'Grade 10',
    roll: '101',
    phone: '+1 234-567-8900',
    status: 'active',
    email: 'sarah.johnson@example.com',
    address: '123 Main St, City, State',
    admissionDate: '2023-01-15',
  },
  {
    id: '2',
    name: 'Michael Chen',
    class: 'Grade 9',
    roll: '102',
    phone: '+1 234-567-8901',
    status: 'active',
    email: 'michael.chen@example.com',
    address: '456 Oak Ave, City, State',
    admissionDate: '2023-02-20',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    class: 'Grade 11',
    roll: '103',
    phone: '+1 234-567-8902',
    status: 'active',
    email: 'emily.rodriguez@example.com',
    address: '789 Pine Rd, City, State',
    admissionDate: '2022-09-10',
  },
  {
    id: '4',
    name: 'David Kim',
    class: 'Grade 8',
    roll: '104',
    phone: '+1 234-567-8903',
    status: 'pending',
    email: 'david.kim@example.com',
    address: '321 Elm St, City, State',
    admissionDate: '2024-01-05',
  },
  {
    id: '5',
    name: 'Jessica Williams',
    class: 'Grade 10',
    roll: '105',
    phone: '+1 234-567-8904',
    status: 'active',
    email: 'jessica.williams@example.com',
    address: '654 Maple Dr, City, State',
    admissionDate: '2023-03-12',
  },
  {
    id: '6',
    name: 'James Brown',
    class: 'Grade 12',
    roll: '106',
    phone: '+1 234-567-8905',
    status: 'inactive',
    email: 'james.brown@example.com',
    address: '987 Cedar Ln, City, State',
    admissionDate: '2021-08-25',
  },
  {
    id: '7',
    name: 'Olivia Davis',
    class: 'Grade 9',
    roll: '107',
    phone: '+1 234-567-8906',
    status: 'active',
    email: 'olivia.davis@example.com',
    address: '147 Birch Way, City, State',
    admissionDate: '2023-04-18',
  },
  {
    id: '8',
    name: 'William Martinez',
    class: 'Grade 11',
    roll: '108',
    phone: '+1 234-567-8907',
    status: 'active',
    email: 'william.martinez@example.com',
    address: '258 Spruce Ct, City, State',
    admissionDate: '2022-11-30',
  },
  {
    id: '9',
    name: 'Sophia Anderson',
    class: 'Grade 8',
    roll: '109',
    phone: '+1 234-567-8908',
    status: 'pending',
    email: 'sophia.anderson@example.com',
    address: '369 Willow St, City, State',
    admissionDate: '2024-02-14',
  },
  {
    id: '10',
    name: 'Daniel Taylor',
    class: 'Grade 10',
    roll: '110',
    phone: '+1 234-567-8909',
    status: 'active',
    email: 'daniel.taylor@example.com',
    address: '741 Ash Ave, City, State',
    admissionDate: '2023-05-22',
  },
  {
    id: '11',
    name: 'Isabella Thomas',
    class: 'Grade 9',
    roll: '111',
    phone: '+1 234-567-8910',
    status: 'active',
    email: 'isabella.thomas@example.com',
    address: '852 Poplar Rd, City, State',
    admissionDate: '2023-06-08',
  },
  {
    id: '12',
    name: 'Matthew Jackson',
    class: 'Grade 12',
    roll: '112',
    phone: '+1 234-567-8911',
    status: 'active',
    email: 'matthew.jackson@example.com',
    address: '963 Cherry Blvd, City, State',
    admissionDate: '2021-09-15',
  },
];

const StudentManagementPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Get unique classes for filter
  const uniqueClasses = useMemo(() => {
    const classes = new Set(dummyStudents.map((s) => s.class));
    return Array.from(classes).sort();
  }, []);

  // Filter and search students
  const filteredStudents = useMemo(() => {
    return dummyStudents.filter((student) => {
      const matchesSearch =
        searchQuery === '' ||
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.roll.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.phone.includes(searchQuery) ||
        student.class.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesClass = classFilter === 'all' || student.class === classFilter;
      const matchesStatus = statusFilter === 'all' || student.status === statusFilter;

      return matchesSearch && matchesClass && matchesStatus;
    });
  }, [searchQuery, classFilter, statusFilter]);

  // Paginate students
  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredStudents.slice(startIndex, endIndex);
  }, [filteredStudents, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredStudents.length / pageSize);

  const handleStudentClick = (student: Student) => {
    setSelectedStudent(student);
    setIsSheetOpen(true);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const getStatusBadge = (status: Student['status']) => {
    switch (status) {
      case 'active':
        return (
          <Badge className='bg-green-100 text-green-700 hover:bg-green-100 border-green-200'>
            <CheckCircle2 className='h-3 w-3 mr-1' />
            Active
          </Badge>
        );
      case 'inactive':
        return (
          <Badge className='bg-red-100 text-red-700 hover:bg-red-100 border-red-200'>
            <XCircle className='h-3 w-3 mr-1' />
            Inactive
          </Badge>
        );
      case 'pending':
        return (
          <Badge className='bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-yellow-200'>
            <Clock className='h-3 w-3 mr-1' />
            Pending
          </Badge>
        );
      default:
        return null;
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className='space-y-6'>
      {/* Page Header */}
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold text-foreground'>Student Management</h1>
          <p className='text-muted-foreground mt-1'>
            Manage and view all student information
          </p>
        </div>
        <Button className='shadow-sm'>
          <Plus className='h-4 w-4 mr-2' />
          Add Student
        </Button>
      </div>

      {/* Search and Filter Bar */}
      <Card className='border-0 shadow-md'>
        <CardContent className='p-4'>
          <div className='flex flex-col md:flex-row gap-4'>
            {/* Search Input */}
            <div className='flex-1 relative'>
              <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground' />
              <Input
                placeholder='Search by name, roll, phone, or class...'
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className='pl-10'
              />
            </div>

            {/* Class Filter */}
            <Select value={classFilter} onValueChange={setClassFilter}>
              <SelectTrigger className='w-full md:w-[180px]'>
                <SelectValue placeholder='All Classes' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Classes</SelectItem>
                {uniqueClasses.map((className) => (
                  <SelectItem key={className} value={className}>
                    {className}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className='w-full md:w-[180px]'>
                <SelectValue placeholder='All Status' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Status</SelectItem>
                <SelectItem value='active'>Active</SelectItem>
                <SelectItem value='inactive'>Inactive</SelectItem>
                <SelectItem value='pending'>Pending</SelectItem>
              </SelectContent>
            </Select>

            {/* Clear Filters */}
            {(classFilter !== 'all' ||
              statusFilter !== 'all' ||
              searchQuery !== '') && (
              <Button
                variant='outline'
                onClick={() => {
                  setClassFilter('all');
                  setStatusFilter('all');
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                className='whitespace-nowrap'
              >
                <X className='h-4 w-4 mr-2' />
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card className='border-0 shadow-md'>
        <CardHeader>
          <CardTitle className='text-xl font-semibold'>
            Students ({filteredStudents.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='rounded-md border'>
            <Table>
              <TableHeader>
                <TableRow className='bg-muted/50'>
                  <TableHead className='font-semibold'>Name</TableHead>
                  <TableHead className='font-semibold'>Class</TableHead>
                  <TableHead className='font-semibold'>Roll</TableHead>
                  <TableHead className='font-semibold'>Phone</TableHead>
                  <TableHead className='font-semibold'>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedStudents.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className='text-center py-8 text-muted-foreground'
                    >
                      No students found
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedStudents.map((student) => (
                    <TableRow
                      key={student.id}
                      className='cursor-pointer hover:bg-muted/50 transition-colors'
                      onClick={() => handleStudentClick(student)}
                    >
                      <TableCell className='font-medium'>{student.name}</TableCell>
                      <TableCell>
                        <div className='flex items-center gap-2'>
                          <GraduationCap className='h-4 w-4 text-muted-foreground' />
                          {student.class}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant='outline' className='font-mono'>
                          {student.roll}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className='flex items-center gap-2'>
                          <Phone className='h-3 w-3 text-muted-foreground' />
                          {student.phone}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(student.status)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination */}
      {filteredStudents.length > 0 && (
        <div className='flex justify-center'>
          <div className='flex items-center gap-4'>
            <div className='text-sm text-muted-foreground'>
              Showing {(currentPage - 1) * pageSize + 1} to{' '}
              {Math.min(currentPage * pageSize, filteredStudents.length)} of{' '}
              {filteredStudents.length} students
            </div>
            <div className='flex items-center gap-2'>
              <Button
                variant='outline'
                size='sm'
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <div className='flex items-center gap-1'>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((page) => {
                    if (totalPages <= 7) return true;
                    if (page === 1 || page === totalPages) return true;
                    if (Math.abs(page - currentPage) <= 1) return true;
                    return false;
                  })
                  .map((page, index, array) => {
                    const prevPage = array[index - 1];
                    const showEllipsis = prevPage && page - prevPage > 1;

                    return (
                      <React.Fragment key={page}>
                        {showEllipsis && (
                          <span className='px-2 text-muted-foreground'>...</span>
                        )}
                        <Button
                          variant={currentPage === page ? 'default' : 'outline'}
                          size='sm'
                          onClick={() => handlePageChange(page)}
                          className={
                            currentPage === page
                              ? 'bg-primary text-primary-foreground'
                              : ''
                          }
                        >
                          {page}
                        </Button>
                      </React.Fragment>
                    );
                  })}
              </div>
              <Button
                variant='outline'
                size='sm'
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
            <Select
              value={pageSize.toString()}
              onValueChange={(value) => {
                setPageSize(Number(value));
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className='w-[100px]'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='10'>10</SelectItem>
                <SelectItem value='20'>20</SelectItem>
                <SelectItem value='50'>50</SelectItem>
                <SelectItem value='100'>100</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {/* Student Profile Sidebar */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className='w-full sm:max-w-lg overflow-y-auto'>
          {selectedStudent && (
            <>
              <SheetHeader>
                <SheetTitle>Student Profile</SheetTitle>
                <SheetDescription>
                  Detailed information about the student
                </SheetDescription>
              </SheetHeader>

              <div className='mt-6 space-y-6'>
                {/* Profile Header */}
                <div className='flex items-center gap-4 pb-6 border-b'>
                  <Avatar className='h-20 w-20'>
                    <AvatarFallback className='text-xl bg-primary text-primary-foreground'>
                      {getInitials(selectedStudent.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className='text-2xl font-bold text-foreground'>
                      {selectedStudent.name}
                    </h3>
                    <p className='text-muted-foreground mt-1'>
                      {selectedStudent.class} • Roll: {selectedStudent.roll}
                    </p>
                    <div className='mt-2'>{getStatusBadge(selectedStudent.status)}</div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className='space-y-4'>
                  <h4 className='font-semibold text-lg flex items-center gap-2'>
                    <User className='h-5 w-5' />
                    Contact Information
                  </h4>
                  <div className='space-y-3 pl-7'>
                    {selectedStudent.phone && (
                      <div className='flex items-start gap-3'>
                        <Phone className='h-4 w-4 text-muted-foreground mt-1' />
                        <div>
                          <p className='text-sm text-muted-foreground'>Phone</p>
                          <p className='text-foreground'>{selectedStudent.phone}</p>
                        </div>
                      </div>
                    )}
                    {selectedStudent.email && (
                      <div className='flex items-start gap-3'>
                        <Mail className='h-4 w-4 text-muted-foreground mt-1' />
                        <div>
                          <p className='text-sm text-muted-foreground'>Email</p>
                          <p className='text-foreground'>{selectedStudent.email}</p>
                        </div>
                      </div>
                    )}
                    {selectedStudent.address && (
                      <div className='flex items-start gap-3'>
                        <MapPin className='h-4 w-4 text-muted-foreground mt-1' />
                        <div>
                          <p className='text-sm text-muted-foreground'>Address</p>
                          <p className='text-foreground'>{selectedStudent.address}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Academic Information */}
                <div className='space-y-4'>
                  <h4 className='font-semibold text-lg flex items-center gap-2'>
                    <BookOpen className='h-5 w-5' />
                    Academic Information
                  </h4>
                  <div className='space-y-3 pl-7'>
                    <div className='flex items-start gap-3'>
                      <GraduationCap className='h-4 w-4 text-muted-foreground mt-1' />
                      <div>
                        <p className='text-sm text-muted-foreground'>Class</p>
                        <p className='text-foreground'>{selectedStudent.class}</p>
                      </div>
                    </div>
                    <div className='flex items-start gap-3'>
                      <BookOpen className='h-4 w-4 text-muted-foreground mt-1' />
                      <div>
                        <p className='text-sm text-muted-foreground'>Roll Number</p>
                        <p className='text-foreground font-mono'>
                          {selectedStudent.roll}
                        </p>
                      </div>
                    </div>
                    {selectedStudent.admissionDate && (
                      <div className='flex items-start gap-3'>
                        <Calendar className='h-4 w-4 text-muted-foreground mt-1' />
                        <div>
                          <p className='text-sm text-muted-foreground'>
                            Admission Date
                          </p>
                          <p className='text-foreground'>
                            {new Date(selectedStudent.admissionDate).toLocaleDateString(
                              'en-US',
                              {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              }
                            )}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default StudentManagementPage;

