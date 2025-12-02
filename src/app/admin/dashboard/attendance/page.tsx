'use client';

import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  Calendar,
  Users,
  FileCheck,
  Clock,
  TrendingUp,
  Save,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Types
interface Student {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
}

type AttendanceStatus = 'present' | 'absent' | null;

interface AttendanceRecord {
  studentId: string;
  status: AttendanceStatus;
}

// Dummy data
const classes = [
  { id: '1', name: 'Grade 10 - Section A', totalStudents: 32 },
  { id: '2', name: 'Grade 10 - Section B', totalStudents: 30 },
  { id: '3', name: 'Grade 9 - Section A', totalStudents: 28 },
  { id: '4', name: 'Grade 9 - Section B', totalStudents: 29 },
  { id: '5', name: 'Grade 11 - Section A', totalStudents: 35 },
  { id: '6', name: 'Grade 11 - Section B', totalStudents: 33 },
  { id: '7', name: 'Grade 12 - Section A', totalStudents: 31 },
  { id: '8', name: 'Grade 12 - Section B', totalStudents: 34 },
];

const generateDummyStudents = (count: number): Student[] => {
  const firstNames = [
    'Emma',
    'Liam',
    'Olivia',
    'Noah',
    'Ava',
    'Ethan',
    'Sophia',
    'Mason',
    'Isabella',
    'James',
    'Mia',
    'Benjamin',
    'Charlotte',
    'Lucas',
    'Amelia',
    'Henry',
    'Harper',
    'Alexander',
    'Evelyn',
    'Michael',
  ];
  const lastNames = [
    'Smith',
    'Johnson',
    'Williams',
    'Brown',
    'Jones',
    'Garcia',
    'Miller',
    'Davis',
    'Rodriguez',
    'Martinez',
    'Hernandez',
    'Lopez',
    'Wilson',
    'Anderson',
    'Thomas',
    'Taylor',
    'Moore',
    'Jackson',
    'Martin',
    'Lee',
  ];

  return Array.from({ length: count }, (_, i) => {
    const firstName =
      firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    return {
      id: `student-${i + 1}`,
      name: `${firstName} ${lastName}`,
      rollNumber: `R${String(i + 1).padStart(3, '0')}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@school.com`,
    };
  });
};

const StudentAttendancePage = () => {
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>(
    {}
  );

  // Get students for selected class
  const students = useMemo(() => {
    if (!selectedClass) return [];
    const classData = classes.find((c) => c.id === selectedClass);
    if (!classData) return [];
    return generateDummyStudents(classData.totalStudents);
  }, [selectedClass]);

  // Update attendance when class changes
  React.useEffect(() => {
    if (selectedClass && students.length > 0) {
      const initialAttendance: Record<string, AttendanceStatus> = {};
      students.forEach((student) => {
        // Randomly set some students as present for demo
        initialAttendance[student.id] =
          Math.random() > 0.3 ? 'present' : null;
      });
      setAttendance(initialAttendance);
    }
  }, [selectedClass, students.length]);

  const handleAttendanceChange = (studentId: string, status: AttendanceStatus) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: prev[studentId] === status ? null : status,
    }));
  };

  const handleSubmit = () => {
    const presentCount = Object.values(attendance).filter(
      (s) => s === 'present'
    ).length;
    const absentCount = Object.values(attendance).filter(
      (s) => s === 'absent'
    ).length;
    const totalCount = students.length;

    if (presentCount + absentCount !== totalCount) {
      alert(
        `Please mark attendance for all students. Currently marked: ${presentCount + absentCount} out of ${totalCount}`
      );
      return;
    }

    // Here you would typically send the data to your API
    console.log('Attendance Data:', {
      classId: selectedClass,
      date: selectedDate,
      attendance,
    });

    alert(
      `Attendance submitted successfully!\nPresent: ${presentCount}\nAbsent: ${absentCount}`
    );
  };

  // Calculate summary statistics
  const presentCount = Object.values(attendance).filter(
    (s) => s === 'present'
  ).length;
  const absentCount = Object.values(attendance).filter(
    (s) => s === 'absent'
  ).length;
  const unmarkedCount = students.length - presentCount - absentCount;
  const attendanceRate =
    students.length > 0
      ? ((presentCount / students.length) * 100).toFixed(1)
      : '0';

  const selectedClassName = classes.find((c) => c.id === selectedClass)?.name || '';

  return (
    <div className='flex h-[calc(100vh-80px-2.5rem)] max-h-[calc(100vh-80px-2.5rem)] overflow-hidden gap-4 w-full'>
      {/* Main Content */}
      <div className='flex-1 flex flex-col gap-4 overflow-hidden min-w-0'>
        {/* Header */}
        <div>
          <h1 className='text-3xl font-bold text-foreground'>
            Student Attendance
          </h1>
          <p className='text-muted-foreground mt-1'>
            Mark and manage student attendance for classes
          </p>
        </div>

        {/* Filters */}
        <Card className='border-0 shadow-md flex-shrink-0'>
          <CardContent className='p-4'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label htmlFor='class-select'>Select Class</Label>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger id='class-select' className='w-full'>
                    <SelectValue placeholder='Choose a class' />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((classItem) => (
                      <SelectItem key={classItem.id} value={classItem.id}>
                        {classItem.name} ({classItem.totalStudents} students)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className='space-y-2'>
                <Label htmlFor='date-select'>Select Date</Label>
                <Input
                  id='date-select'
                  type='date'
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className='w-full'
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Student List */}
        {selectedClass && students.length > 0 ? (
          <Card className='flex-1 border-0 shadow-md overflow-hidden flex flex-col min-h-0'>
            <CardHeader className='pb-3 flex-shrink-0'>
              <div className='flex items-center justify-between'>
                <div>
                  <CardTitle className='text-lg font-semibold'>
                    {selectedClassName}
                  </CardTitle>
                  <p className='text-sm text-muted-foreground mt-1'>
                    {students.length} students • {new Date(selectedDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <Button
                  onClick={handleSubmit}
                  className='shadow-sm'
                  size='lg'
                >
                  <Save className='h-4 w-4 mr-2' />
                  Submit Attendance
                </Button>
              </div>
            </CardHeader>
            <CardContent className='flex-1 overflow-y-auto p-4'>
              <div className='space-y-3'>
                {students.map((student) => {
                  const status = attendance[student.id] || null;
                  return (
                    <div
                      key={student.id}
                      className='flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors'
                    >
                      <div className='flex-1 min-w-0'>
                        <div className='flex items-center gap-3'>
                          <div className='flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center'>
                            <span className='text-sm font-semibold text-primary'>
                              {student.name.charAt(0)}
                            </span>
                          </div>
                          <div className='flex-1 min-w-0'>
                            <p className='font-semibold text-foreground truncate'>
                              {student.name}
                            </p>
                            <div className='flex items-center gap-3 mt-1'>
                              <span className='text-xs text-muted-foreground'>
                                Roll: {student.rollNumber}
                              </span>
                              <span className='text-xs text-muted-foreground'>
                                {student.email}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className='flex items-center gap-2 flex-shrink-0'>
                        <Button
                          variant={status === 'present' ? 'default' : 'outline'}
                          size='sm'
                          onClick={() =>
                            handleAttendanceChange(student.id, 'present')
                          }
                          className={`${
                            status === 'present'
                              ? 'bg-green-500 hover:bg-green-600 text-white border-green-500'
                              : ''
                          }`}
                        >
                          <CheckCircle2 className='h-4 w-4 mr-1' />
                          Present
                        </Button>
                        <Button
                          variant={status === 'absent' ? 'default' : 'outline'}
                          size='sm'
                          onClick={() =>
                            handleAttendanceChange(student.id, 'absent')
                          }
                          className={`${
                            status === 'absent'
                              ? 'bg-red-500 hover:bg-red-600 text-white border-red-500'
                              : ''
                          }`}
                        >
                          <XCircle className='h-4 w-4 mr-1' />
                          Absent
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className='flex-1 border-0 shadow-md flex items-center justify-center'>
            <CardContent className='text-center py-12'>
              <Users className='h-16 w-16 text-muted-foreground mx-auto mb-4' />
              <p className='text-lg font-semibold text-foreground mb-2'>
                No Class Selected
              </p>
              <p className='text-muted-foreground'>
                Please select a class and date to start marking attendance
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Summary Sidebar */}
      <Card className='w-80 border-0 shadow-md flex-shrink-0 overflow-hidden flex flex-col max-h-full'>
        <CardHeader className='pb-3'>
          <CardTitle className='text-lg font-semibold'>Attendance Summary</CardTitle>
        </CardHeader>
        <CardContent className='flex-1 overflow-y-auto space-y-4'>
          {selectedClass ? (
            <>
              <div className='space-y-3'>
                <div className='p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-900'>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='flex items-center gap-2'>
                      <CheckCircle2 className='h-5 w-5 text-green-600' />
                      <span className='font-semibold text-green-700 dark:text-green-400'>
                        Present
                      </span>
                    </div>
                    <Badge className='bg-green-500 text-white text-lg px-3 py-1'>
                      {presentCount}
                    </Badge>
                  </div>
                  <div className='w-full bg-green-200 dark:bg-green-900 rounded-full h-2'>
                    <div
                      className='bg-green-500 h-2 rounded-full transition-all'
                      style={{
                        width: `${students.length > 0 ? (presentCount / students.length) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className='p-4 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-900'>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='flex items-center gap-2'>
                      <XCircle className='h-5 w-5 text-red-600' />
                      <span className='font-semibold text-red-700 dark:text-red-400'>
                        Absent
                      </span>
                    </div>
                    <Badge className='bg-red-500 text-white text-lg px-3 py-1'>
                      {absentCount}
                    </Badge>
                  </div>
                  <div className='w-full bg-red-200 dark:bg-red-900 rounded-full h-2'>
                    <div
                      className='bg-red-500 h-2 rounded-full transition-all'
                      style={{
                        width: `${students.length > 0 ? (absentCount / students.length) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>

                {unmarkedCount > 0 && (
                  <div className='p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-900'>
                    <div className='flex items-center justify-between mb-2'>
                      <div className='flex items-center gap-2'>
                        <Clock className='h-5 w-5 text-yellow-600' />
                        <span className='font-semibold text-yellow-700 dark:text-yellow-400'>
                          Unmarked
                        </span>
                      </div>
                      <Badge className='bg-yellow-500 text-white text-lg px-3 py-1'>
                        {unmarkedCount}
                      </Badge>
                    </div>
                  </div>
                )}
              </div>

              <div className='pt-4 border-t space-y-3'>
                <div className='flex items-center justify-between'>
                  <span className='text-sm text-muted-foreground'>Total Students</span>
                  <span className='font-semibold text-foreground'>
                    {students.length}
                  </span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-sm text-muted-foreground'>
                    Attendance Rate
                  </span>
                  <div className='flex items-center gap-2'>
                    <TrendingUp className='h-4 w-4 text-green-500' />
                    <span className='font-semibold text-foreground'>
                      {attendanceRate}%
                    </span>
                  </div>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-sm text-muted-foreground'>Date</span>
                  <span className='font-semibold text-foreground text-sm'>
                    {new Date(selectedDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>

              <div className='pt-4 border-t'>
                <div className='p-3 bg-muted rounded-lg'>
                  <div className='flex items-center gap-2 mb-2'>
                    <FileCheck className='h-4 w-4 text-muted-foreground' />
                    <span className='text-sm font-medium text-foreground'>
                      Status
                    </span>
                  </div>
                  {unmarkedCount === 0 ? (
                    <p className='text-sm text-green-600 dark:text-green-400'>
                      ✓ All students marked
                    </p>
                  ) : (
                    <p className='text-sm text-yellow-600 dark:text-yellow-400'>
                      ⚠ {unmarkedCount} student{unmarkedCount !== 1 ? 's' : ''} remaining
                    </p>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className='text-center py-8'>
              <Calendar className='h-12 w-12 text-muted-foreground mx-auto mb-3' />
              <p className='text-sm text-muted-foreground'>
                Select a class to view attendance summary
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentAttendancePage;

