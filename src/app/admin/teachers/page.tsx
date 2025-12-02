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
  BookOpen,
  GraduationCap,
  Award,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

// Dummy teacher data
interface Teacher {
  id: string;
  name: string;
  subject: string;
  phone: string;
  email?: string;
  address?: string;
  experience?: string;
  qualification?: string;
  joinDate?: string;
  avatar?: string;
  status?: 'active' | 'on-leave';
}

const dummyTeachers: Teacher[] = [
  {
    id: '1',
    name: 'Dr. Sarah Williams',
    subject: 'Mathematics',
    phone: '+1 234-567-8900',
    email: 'sarah.williams@example.com',
    address: '123 Main St, City, State',
    experience: '10 years',
    qualification: 'Ph.D. in Mathematics',
    joinDate: '2014-08-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'Prof. Michael Chen',
    subject: 'Physics',
    phone: '+1 234-567-8901',
    email: 'michael.chen@example.com',
    address: '456 Oak Ave, City, State',
    experience: '8 years',
    qualification: 'M.Sc. in Physics',
    joinDate: '2016-01-20',
    status: 'active',
  },
  {
    id: '3',
    name: 'Ms. Emily Rodriguez',
    subject: 'English',
    phone: '+1 234-567-8902',
    email: 'emily.rodriguez@example.com',
    address: '789 Pine Rd, City, State',
    experience: '12 years',
    qualification: 'M.A. in English Literature',
    joinDate: '2012-09-10',
    status: 'active',
  },
  {
    id: '4',
    name: 'Dr. David Kim',
    subject: 'Chemistry',
    phone: '+1 234-567-8903',
    email: 'david.kim@example.com',
    address: '321 Elm St, City, State',
    experience: '15 years',
    qualification: 'Ph.D. in Chemistry',
    joinDate: '2009-03-05',
    status: 'active',
  },
  {
    id: '5',
    name: 'Mr. James Brown',
    subject: 'Biology',
    phone: '+1 234-567-8904',
    email: 'james.brown@example.com',
    address: '654 Maple Dr, City, State',
    experience: '7 years',
    qualification: 'M.Sc. in Biology',
    joinDate: '2017-04-12',
    status: 'active',
  },
  {
    id: '6',
    name: 'Ms. Olivia Davis',
    subject: 'History',
    phone: '+1 234-567-8905',
    email: 'olivia.davis@example.com',
    address: '987 Cedar Ln, City, State',
    experience: '9 years',
    qualification: 'M.A. in History',
    joinDate: '2015-08-25',
    status: 'active',
  },
  {
    id: '7',
    name: 'Dr. William Martinez',
    subject: 'Computer Science',
    phone: '+1 234-567-8906',
    email: 'william.martinez@example.com',
    address: '147 Birch Way, City, State',
    experience: '6 years',
    qualification: 'Ph.D. in Computer Science',
    joinDate: '2018-11-30',
    status: 'active',
  },
  {
    id: '8',
    name: 'Ms. Sophia Anderson',
    subject: 'Mathematics',
    phone: '+1 234-567-8907',
    email: 'sophia.anderson@example.com',
    address: '258 Spruce Ct, City, State',
    experience: '5 years',
    qualification: 'M.Sc. in Mathematics',
    joinDate: '2019-02-14',
    status: 'active',
  },
  {
    id: '9',
    name: 'Mr. Daniel Taylor',
    subject: 'Physics',
    phone: '+1 234-567-8908',
    email: 'daniel.taylor@example.com',
    address: '369 Willow St, City, State',
    experience: '11 years',
    qualification: 'M.Sc. in Physics',
    joinDate: '2013-05-22',
    status: 'on-leave',
  },
  {
    id: '10',
    name: 'Dr. Isabella Thomas',
    subject: 'English',
    phone: '+1 234-567-8909',
    email: 'isabella.thomas@example.com',
    address: '741 Ash Ave, City, State',
    experience: '14 years',
    qualification: 'Ph.D. in English',
    joinDate: '2010-06-08',
    status: 'active',
  },
  {
    id: '11',
    name: 'Ms. Matthew Jackson',
    subject: 'Chemistry',
    phone: '+1 234-567-8910',
    email: 'matthew.jackson@example.com',
    address: '852 Poplar Rd, City, State',
    experience: '4 years',
    qualification: 'M.Sc. in Chemistry',
    joinDate: '2020-09-15',
    status: 'active',
  },
  {
    id: '12',
    name: 'Prof. Emma Wilson',
    subject: 'Biology',
    phone: '+1 234-567-8911',
    email: 'emma.wilson@example.com',
    address: '963 Cherry Blvd, City, State',
    experience: '13 years',
    qualification: 'Ph.D. in Biology',
    joinDate: '2011-01-20',
    status: 'active',
  },
];

const TeacherManagementPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  // Get unique subjects for filter
  const uniqueSubjects = useMemo(() => {
    const subjects = new Set(dummyTeachers.map((t) => t.subject));
    return Array.from(subjects).sort();
  }, []);

  // Filter teachers
  const filteredTeachers = useMemo(() => {
    return dummyTeachers.filter((teacher) => {
      const matchesSearch =
        searchQuery === '' ||
        teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.phone.includes(searchQuery);

      const matchesSubject =
        subjectFilter === 'all' || teacher.subject === subjectFilter;

      return matchesSearch && matchesSubject;
    });
  }, [searchQuery, subjectFilter]);

  const handleTeacherClick = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setIsSheetOpen(true);
  };

  const getStatusBadge = (status?: Teacher['status']) => {
    if (!status || status === 'active') {
      return (
        <Badge className='bg-green-100 text-green-700 hover:bg-green-100 border-green-200'>
          <CheckCircle2 className='h-3 w-3 mr-1' />
          Active
        </Badge>
      );
    }
    return (
      <Badge className='bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-yellow-200'>
        <Clock className='h-3 w-3 mr-1' />
        On Leave
      </Badge>
    );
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
          <h1 className='text-3xl font-bold text-foreground'>Teacher Management</h1>
          <p className='text-muted-foreground mt-1'>
            Manage and view all teacher information
          </p>
        </div>
        <Button className='shadow-sm'>
          <Plus className='h-4 w-4 mr-2' />
          Add Teacher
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
                placeholder='Search by name, subject, or phone...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='pl-10'
              />
            </div>

            {/* Subject Filter */}
            <Select value={subjectFilter} onValueChange={setSubjectFilter}>
              <SelectTrigger className='w-full md:w-[200px]'>
                <SelectValue placeholder='All Subjects' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Subjects</SelectItem>
                {uniqueSubjects.map((subject) => (
                  <SelectItem key={subject} value={subject}>
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Clear Filters */}
            {(subjectFilter !== 'all' || searchQuery !== '') && (
              <Button
                variant='outline'
                onClick={() => {
                  setSubjectFilter('all');
                  setSearchQuery('');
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

      {/* Teachers Grid */}
      <div>
        <div className='flex items-center justify-between mb-4'>
          <h2 className='text-xl font-semibold'>
            Teachers ({filteredTeachers.length})
          </h2>
        </div>

        {filteredTeachers.length === 0 ? (
          <Card className='border-0 shadow-md'>
            <CardContent className='py-12 text-center text-muted-foreground'>
              No teachers found
            </CardContent>
          </Card>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {filteredTeachers.map((teacher) => (
              <Card
                key={teacher.id}
                className='border-0 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden'
                onClick={() => handleTeacherClick(teacher)}
              >
                <CardContent className='p-6'>
                  {/* Profile Section */}
                  <div className='flex flex-col items-center text-center mb-4'>
                    <Avatar className='h-20 w-20 mb-3 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all'>
                      <AvatarImage src={teacher.avatar} alt={teacher.name} />
                      <AvatarFallback className='text-xl bg-primary text-primary-foreground'>
                        {getInitials(teacher.name)}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className='font-semibold text-lg text-foreground mb-1'>
                      {teacher.name}
                    </h3>
                    <div className='flex items-center gap-2 mb-2'>
                      <BookOpen className='h-4 w-4 text-muted-foreground' />
                      <span className='text-sm font-medium text-primary'>
                        {teacher.subject}
                      </span>
                    </div>
                    {getStatusBadge(teacher.status)}
                  </div>

                  {/* Contact Info */}
                  <div className='space-y-2 pt-4 border-t'>
                    <div className='flex items-center gap-2 text-sm'>
                      <Phone className='h-3 w-3 text-muted-foreground' />
                      <span className='text-muted-foreground truncate'>
                        {teacher.phone}
                      </span>
                    </div>
                    {teacher.email && (
                      <div className='flex items-center gap-2 text-sm'>
                        <Mail className='h-3 w-3 text-muted-foreground' />
                        <span className='text-muted-foreground truncate'>
                          {teacher.email}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Teacher Profile Sidebar */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className='w-full sm:max-w-lg overflow-y-auto'>
          {selectedTeacher && (
            <>
              <SheetHeader>
                <SheetTitle>Teacher Profile</SheetTitle>
                <SheetDescription>
                  Detailed information about the teacher
                </SheetDescription>
              </SheetHeader>

              <div className='mt-6 space-y-6'>
                {/* Profile Header */}
                <div className='flex flex-col items-center gap-4 pb-6 border-b'>
                  <Avatar className='h-24 w-24'>
                    <AvatarImage
                      src={selectedTeacher.avatar}
                      alt={selectedTeacher.name}
                    />
                    <AvatarFallback className='text-2xl bg-primary text-primary-foreground'>
                      {getInitials(selectedTeacher.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className='text-center'>
                    <h3 className='text-2xl font-bold text-foreground'>
                      {selectedTeacher.name}
                    </h3>
                    <div className='flex items-center justify-center gap-2 mt-2'>
                      <BookOpen className='h-4 w-4 text-muted-foreground' />
                      <p className='text-lg font-medium text-primary'>
                        {selectedTeacher.subject}
                      </p>
                    </div>
                    <div className='mt-2'>{getStatusBadge(selectedTeacher.status)}</div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className='space-y-4'>
                  <h4 className='font-semibold text-lg flex items-center gap-2'>
                    <User className='h-5 w-5' />
                    Contact Information
                  </h4>
                  <div className='space-y-3 pl-7'>
                    {selectedTeacher.phone && (
                      <div className='flex items-start gap-3'>
                        <Phone className='h-4 w-4 text-muted-foreground mt-1' />
                        <div>
                          <p className='text-sm text-muted-foreground'>Phone</p>
                          <p className='text-foreground'>{selectedTeacher.phone}</p>
                        </div>
                      </div>
                    )}
                    {selectedTeacher.email && (
                      <div className='flex items-start gap-3'>
                        <Mail className='h-4 w-4 text-muted-foreground mt-1' />
                        <div>
                          <p className='text-sm text-muted-foreground'>Email</p>
                          <p className='text-foreground'>{selectedTeacher.email}</p>
                        </div>
                      </div>
                    )}
                    {selectedTeacher.address && (
                      <div className='flex items-start gap-3'>
                        <MapPin className='h-4 w-4 text-muted-foreground mt-1' />
                        <div>
                          <p className='text-sm text-muted-foreground'>Address</p>
                          <p className='text-foreground'>{selectedTeacher.address}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Professional Information */}
                <div className='space-y-4'>
                  <h4 className='font-semibold text-lg flex items-center gap-2'>
                    <GraduationCap className='h-5 w-5' />
                    Professional Information
                  </h4>
                  <div className='space-y-3 pl-7'>
                    {selectedTeacher.qualification && (
                      <div className='flex items-start gap-3'>
                        <Award className='h-4 w-4 text-muted-foreground mt-1' />
                        <div>
                          <p className='text-sm text-muted-foreground'>
                            Qualification
                          </p>
                          <p className='text-foreground'>
                            {selectedTeacher.qualification}
                          </p>
                        </div>
                      </div>
                    )}
                    {selectedTeacher.experience && (
                      <div className='flex items-start gap-3'>
                        <Clock className='h-4 w-4 text-muted-foreground mt-1' />
                        <div>
                          <p className='text-sm text-muted-foreground'>Experience</p>
                          <p className='text-foreground'>{selectedTeacher.experience}</p>
                        </div>
                      </div>
                    )}
                    {selectedTeacher.joinDate && (
                      <div className='flex items-start gap-3'>
                        <Calendar className='h-4 w-4 text-muted-foreground mt-1' />
                        <div>
                          <p className='text-sm text-muted-foreground'>Join Date</p>
                          <p className='text-foreground'>
                            {new Date(selectedTeacher.joinDate).toLocaleDateString(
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

export default TeacherManagementPage;

