'use client';

import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Calculator,
  FileText,
  GraduationCap,
  Send,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Award,
  Users,
  Calendar,
  Clock,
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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Types
interface Subject {
  id: string;
  name: string;
  code: string;
  maxMarks: number;
  passingMarks: number;
}

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
}

interface Exam {
  id: string;
  name: string;
  type: 'mid-term' | 'final' | 'quiz' | 'assignment';
  date: string;
  status: 'draft' | 'published';
  subjects: Subject[];
}

interface MarksRecord {
  studentId: string;
  subjectId: string;
  marks: number;
}

interface StudentResult {
  studentId: string;
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  gpa: number;
  grade: string;
}

// Dummy data
const exams: Exam[] = [
  {
    id: '1',
    name: 'Mid-Term Examination 2024',
    type: 'mid-term',
    date: '2024-03-15',
    status: 'draft',
    subjects: [
      { id: 's1', name: 'Mathematics', code: 'MATH101', maxMarks: 100, passingMarks: 40 },
      { id: 's2', name: 'Physics', code: 'PHY101', maxMarks: 100, passingMarks: 40 },
      { id: 's3', name: 'Chemistry', code: 'CHEM101', maxMarks: 100, passingMarks: 40 },
      { id: 's4', name: 'English', code: 'ENG101', maxMarks: 100, passingMarks: 40 },
      { id: 's5', name: 'Computer Science', code: 'CS101', maxMarks: 100, passingMarks: 40 },
    ],
  },
  {
    id: '2',
    name: 'Final Examination 2024',
    type: 'final',
    date: '2024-06-20',
    status: 'draft',
    subjects: [
      { id: 's1', name: 'Mathematics', code: 'MATH101', maxMarks: 100, passingMarks: 40 },
      { id: 's2', name: 'Physics', code: 'PHY101', maxMarks: 100, passingMarks: 40 },
      { id: 's3', name: 'Chemistry', code: 'CHEM101', maxMarks: 100, passingMarks: 40 },
      { id: 's4', name: 'English', code: 'ENG101', maxMarks: 100, passingMarks: 40 },
      { id: 's5', name: 'Computer Science', code: 'CS101', maxMarks: 100, passingMarks: 40 },
    ],
  },
  {
    id: '3',
    name: 'Quiz Test - March',
    type: 'quiz',
    date: '2024-03-10',
    status: 'published',
    subjects: [
      { id: 's1', name: 'Mathematics', code: 'MATH101', maxMarks: 50, passingMarks: 20 },
      { id: 's2', name: 'Physics', code: 'PHY101', maxMarks: 50, passingMarks: 20 },
    ],
  },
  {
    id: '4',
    name: 'Assignment - Project Work',
    type: 'assignment',
    date: '2024-03-05',
    status: 'published',
    subjects: [
      { id: 's5', name: 'Computer Science', code: 'CS101', maxMarks: 100, passingMarks: 40 },
    ],
  },
];

const generateDummyStudents = (count: number): Student[] => {
  const firstNames = [
    'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason',
    'Isabella', 'James', 'Mia', 'Benjamin', 'Charlotte', 'Lucas', 'Amelia',
    'Henry', 'Harper', 'Alexander', 'Evelyn', 'Michael', 'Abigail', 'Daniel',
    'Emily', 'Matthew', 'Elizabeth', 'David', 'Sofia', 'Joseph', 'Avery',
  ];
  const lastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
    'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson',
    'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee',
  ];

  return Array.from({ length: count }, (_, i) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    return {
      id: `student-${i + 1}`,
      name: `${firstName} ${lastName}`,
      rollNumber: `R${String(i + 1).padStart(3, '0')}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@school.com`,
    };
  });
};

const calculateGrade = (percentage: number): string => {
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B+';
  if (percentage >= 60) return 'B';
  if (percentage >= 50) return 'C+';
  if (percentage >= 40) return 'C';
  return 'F';
};

const calculateGPA = (percentage: number): number => {
  if (percentage >= 90) return 4.0;
  if (percentage >= 80) return 3.5;
  if (percentage >= 70) return 3.0;
  if (percentage >= 60) return 2.5;
  if (percentage >= 50) return 2.0;
  if (percentage >= 40) return 1.5;
  return 0.0;
};

const ExamResultManagementPage = () => {
  const [selectedExam, setSelectedExam] = useState<string>('');
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [marks, setMarks] = useState<Record<string, Record<string, number>>>({});
  const [isPublished, setIsPublished] = useState<Record<string, boolean>>({});

  const classes = [
    { id: '1', name: 'Grade 10 - Section A', totalStudents: 32 },
    { id: '2', name: 'Grade 10 - Section B', totalStudents: 30 },
    { id: '3', name: 'Grade 9 - Section A', totalStudents: 28 },
    { id: '4', name: 'Grade 11 - Section A', totalStudents: 35 },
  ];

  const currentExam = exams.find((e) => e.id === selectedExam);
  const students = useMemo(() => {
    if (!selectedClass) return [];
    const classData = classes.find((c) => c.id === selectedClass);
    if (!classData) return [];
    return generateDummyStudents(classData.totalStudents);
  }, [selectedClass]);

  // Initialize marks with random values for demo
  React.useEffect(() => {
    if (selectedExam && selectedClass && students.length > 0 && currentExam) {
      const initialMarks: Record<string, Record<string, number>> = {};
      students.forEach((student) => {
        initialMarks[student.id] = {};
        currentExam.subjects.forEach((subject) => {
          // Generate random marks between 30-95 for demo
          initialMarks[student.id][subject.id] = Math.floor(
            Math.random() * 65 + 30
          );
        });
      });
      setMarks(initialMarks);
    }
  }, [selectedExam, selectedClass, students.length, currentExam]);

  const handleMarksChange = (
    studentId: string,
    subjectId: string,
    value: string
  ) => {
    const numValue = value === '' ? 0 : Math.max(0, Math.min(100, parseFloat(value) || 0));
    setMarks((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [subjectId]: numValue,
      },
    }));
  };

  // Calculate results for all students
  const studentResults = useMemo(() => {
    if (!currentExam || students.length === 0) return [];

    return students.map((student) => {
      const studentMarks = marks[student.id] || {};
      let totalMarks = 0;
      let obtainedMarks = 0;

      currentExam.subjects.forEach((subject) => {
        totalMarks += subject.maxMarks;
        obtainedMarks += studentMarks[subject.id] || 0;
      });

      const percentage = totalMarks > 0 ? (obtainedMarks / totalMarks) * 100 : 0;
      const gpa = calculateGPA(percentage);
      const grade = calculateGrade(percentage);

      return {
        studentId: student.id,
        totalMarks,
        obtainedMarks,
        percentage: Number(percentage.toFixed(2)),
        gpa: Number(gpa.toFixed(2)),
        grade,
      };
    });
  }, [currentExam, students, marks]);

  // Calculate summary statistics
  const summary = useMemo(() => {
    if (studentResults.length === 0) {
      return {
        totalStudents: 0,
        averagePercentage: 0,
        averageGPA: 0,
        passed: 0,
        failed: 0,
        topGrade: 'N/A',
      };
    }

    const totalPercentage = studentResults.reduce(
      (sum, r) => sum + r.percentage,
      0
    );
    const totalGPA = studentResults.reduce((sum, r) => sum + r.gpa, 0);
    const passed = studentResults.filter((r) => r.percentage >= 40).length;
    const failed = studentResults.length - passed;

    // Find most common grade
    const gradeCounts: Record<string, number> = {};
    studentResults.forEach((r) => {
      gradeCounts[r.grade] = (gradeCounts[r.grade] || 0) + 1;
    });
    const topGrade = Object.entries(gradeCounts).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] || 'N/A';

    return {
      totalStudents: studentResults.length,
      averagePercentage: Number((totalPercentage / studentResults.length).toFixed(2)),
      averageGPA: Number((totalGPA / studentResults.length).toFixed(2)),
      passed,
      failed,
      topGrade,
    };
  }, [studentResults]);

  const handlePublish = () => {
    if (!selectedExam) return;

    const allMarksEntered = students.every((student) => {
      if (!currentExam) return false;
      return currentExam.subjects.every((subject) => {
        const mark = marks[student.id]?.[subject.id];
        return mark !== undefined && mark !== null && mark >= 0;
      });
    });

    if (!allMarksEntered) {
      alert('Please enter marks for all students in all subjects before publishing.');
      return;
    }

    setIsPublished((prev) => ({
      ...prev,
      [selectedExam]: true,
    }));

    alert(
      `Results published successfully!\n\nSummary:\n- Total Students: ${summary.totalStudents}\n- Average GPA: ${summary.averageGPA}\n- Passed: ${summary.passed}\n- Failed: ${summary.failed}`
    );
  };

  const examTypeColors: Record<string, string> = {
    'mid-term': 'bg-blue-500',
    final: 'bg-purple-500',
    quiz: 'bg-green-500',
    assignment: 'bg-orange-500',
  };

  const examTypeLabels: Record<string, string> = {
    'mid-term': 'Mid-Term',
    final: 'Final',
    quiz: 'Quiz',
    assignment: 'Assignment',
  };

  return (
    <div className='flex h-[calc(100vh-80px-2.5rem)] max-h-[calc(100vh-80px-2.5rem)] overflow-hidden gap-4 w-full'>
      {/* Main Content */}
      <div className='flex-1 flex flex-col gap-4 overflow-hidden min-w-0'>
        {/* Header */}
        <div>
          <h1 className='text-3xl font-bold text-foreground'>
            Exam & Result Management
          </h1>
          <p className='text-muted-foreground mt-1'>
            Manage exams, enter marks, and publish results
          </p>
        </div>

        {/* Filters */}
        <Card className='border-0 shadow-md flex-shrink-0'>
          <CardContent className='p-4'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label htmlFor='exam-select'>Select Exam</Label>
                <Select value={selectedExam} onValueChange={setSelectedExam}>
                  <SelectTrigger id='exam-select' className='w-full'>
                    <SelectValue placeholder='Choose an exam' />
                  </SelectTrigger>
                  <SelectContent>
                    {exams.map((exam) => (
                      <SelectItem key={exam.id} value={exam.id}>
                        <div className='flex items-center gap-2'>
                          <span>{exam.name}</span>
                          <Badge
                            variant={exam.status === 'published' ? 'default' : 'secondary'}
                            className='text-xs'
                          >
                            {exam.status}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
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
            </div>
          </CardContent>
        </Card>

        {/* Exam Info & Marks Input */}
        {selectedExam && selectedClass && currentExam ? (
          <>
            {/* Exam Info Card */}
            <Card className='border-0 shadow-md flex-shrink-0'>
              <CardContent className='p-4'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-4'>
                    <div
                      className={`${examTypeColors[currentExam.type]} p-3 rounded-lg`}
                    >
                      <BookOpen className='h-6 w-6 text-white' />
                    </div>
                    <div>
                      <h3 className='font-semibold text-lg'>{currentExam.name}</h3>
                      <div className='flex items-center gap-4 mt-1 text-sm text-muted-foreground'>
                        <div className='flex items-center gap-1'>
                          <Badge
                            className={`${examTypeColors[currentExam.type]} text-white`}
                          >
                            {examTypeLabels[currentExam.type]}
                          </Badge>
                        </div>
                        <div className='flex items-center gap-1'>
                          <Calendar className='h-4 w-4' />
                          {new Date(currentExam.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </div>
                        <div className='flex items-center gap-1'>
                          <FileText className='h-4 w-4' />
                          {currentExam.subjects.length} Subjects
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={handlePublish}
                    disabled={isPublished[selectedExam]}
                    className='shadow-sm'
                    size='lg'
                  >
                    <Send className='h-4 w-4 mr-2' />
                    {isPublished[selectedExam] ? 'Published' : 'Publish Results'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Marks Input Table */}
            <Card className='flex-1 border-0 shadow-md overflow-hidden flex flex-col min-h-0'>
              <CardHeader className='pb-3 flex-shrink-0'>
                <CardTitle className='text-lg font-semibold'>
                  Enter Marks for Students
                </CardTitle>
                <p className='text-sm text-muted-foreground mt-1'>
                  Enter marks for each subject. Results will be calculated automatically.
                </p>
              </CardHeader>
              <CardContent className='flex-1 overflow-auto p-4'>
                {isPublished[selectedExam] && (
                  <Alert className='mb-4 border-green-200 bg-green-50'>
                    <CheckCircle2 className='h-4 w-4 text-green-600' />
                    <AlertTitle className='text-green-800'>
                      Results Published
                    </AlertTitle>
                    <AlertDescription className='text-green-700'>
                      These results have been published and are visible to students.
                    </AlertDescription>
                  </Alert>
                )}

                <div className='overflow-x-auto'>
                  <table className='w-full border-collapse'>
                    <thead className='sticky top-0 bg-background z-10'>
                      <tr>
                        <th className='border p-3 text-left font-semibold bg-muted/50 sticky left-0 z-20 bg-muted'>
                          Student
                        </th>
                        {currentExam.subjects.map((subject) => (
                          <th
                            key={subject.id}
                            className='border p-3 text-center font-semibold bg-muted/50 min-w-[120px]'
                          >
                            <div className='flex flex-col gap-1'>
                              <span className='text-sm'>{subject.name}</span>
                              <span className='text-xs text-muted-foreground font-normal'>
                                Max: {subject.maxMarks}
                              </span>
                            </div>
                          </th>
                        ))}
                        <th className='border p-3 text-center font-semibold bg-muted/50'>
                          Total
                        </th>
                        <th className='border p-3 text-center font-semibold bg-muted/50'>
                          %
                        </th>
                        <th className='border p-3 text-center font-semibold bg-muted/50'>
                          GPA
                        </th>
                        <th className='border p-3 text-center font-semibold bg-muted/50'>
                          Grade
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student) => {
                        const result = studentResults.find(
                          (r) => r.studentId === student.id
                        );
                        const studentMarks = marks[student.id] || {};

                        return (
                          <tr key={student.id} className='hover:bg-muted/50'>
                            <td className='border p-3 sticky left-0 z-10 bg-background'>
                              <div className='flex items-center gap-2'>
                                <div className='w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0'>
                                  <span className='text-xs font-semibold text-primary'>
                                    {student.name.charAt(0)}
                                  </span>
                                </div>
                                <div className='min-w-0'>
                                  <p className='font-medium text-sm truncate'>
                                    {student.name}
                                  </p>
                                  <p className='text-xs text-muted-foreground'>
                                    {student.rollNumber}
                                  </p>
                                </div>
                              </div>
                            </td>
                            {currentExam.subjects.map((subject) => (
                              <td key={subject.id} className='border p-2'>
                                <Input
                                  type='number'
                                  min={0}
                                  max={subject.maxMarks}
                                  value={
                                    studentMarks[subject.id]?.toString() || ''
                                  }
                                  onChange={(e) =>
                                    handleMarksChange(
                                      student.id,
                                      subject.id,
                                      e.target.value
                                    )
                                  }
                                  className='w-20 mx-auto text-center'
                                  disabled={isPublished[selectedExam]}
                                />
                              </td>
                            ))}
                            <td className='border p-3 text-center font-medium'>
                              {result ? (
                                <span>
                                  {result.obtainedMarks} / {result.totalMarks}
                                </span>
                              ) : (
                                <span className='text-muted-foreground'>-</span>
                              )}
                            </td>
                            <td className='border p-3 text-center font-medium'>
                              {result ? (
                                <Badge
                                  variant={
                                    result.percentage >= 40
                                      ? 'default'
                                      : 'destructive'
                                  }
                                >
                                  {result.percentage}%
                                </Badge>
                              ) : (
                                <span className='text-muted-foreground'>-</span>
                              )}
                            </td>
                            <td className='border p-3 text-center font-medium'>
                              {result ? (
                                <span className='font-semibold'>
                                  {result.gpa}
                                </span>
                              ) : (
                                <span className='text-muted-foreground'>-</span>
                              )}
                            </td>
                            <td className='border p-3 text-center'>
                              {result ? (
                                <Badge
                                  className={
                                    result.grade === 'F'
                                      ? 'bg-red-500'
                                      : result.grade.startsWith('A')
                                      ? 'bg-green-500'
                                      : 'bg-blue-500'
                                  }
                                >
                                  {result.grade}
                                </Badge>
                              ) : (
                                <span className='text-muted-foreground'>-</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          <Card className='flex-1 border-0 shadow-md flex items-center justify-center'>
            <CardContent className='text-center py-12'>
              <GraduationCap className='h-16 w-16 text-muted-foreground mx-auto mb-4' />
              <p className='text-lg font-semibold text-foreground mb-2'>
                No Exam Selected
              </p>
              <p className='text-muted-foreground'>
                Please select an exam and class to start entering marks
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Summary Sidebar */}
      <Card className='w-80 border-0 shadow-md flex-shrink-0 overflow-hidden flex flex-col max-h-full'>
        <CardHeader className='pb-3'>
          <CardTitle className='text-lg font-semibold'>Result Summary</CardTitle>
        </CardHeader>
        <CardContent className='flex-1 overflow-y-auto space-y-4'>
          {selectedExam && selectedClass && currentExam ? (
            <>
              {/* Overall Statistics */}
              <div className='space-y-3'>
                <div className='p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-900'>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='flex items-center gap-2'>
                      <Users className='h-5 w-5 text-blue-600' />
                      <span className='font-semibold text-blue-700 dark:text-blue-400'>
                        Total Students
                      </span>
                    </div>
                    <Badge className='bg-blue-500 text-white text-lg px-3 py-1'>
                      {summary.totalStudents}
                    </Badge>
                  </div>
                </div>

                <div className='p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-900'>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='flex items-center gap-2'>
                      <TrendingUp className='h-5 w-5 text-green-600' />
                      <span className='font-semibold text-green-700 dark:text-green-400'>
                        Average GPA
                      </span>
                    </div>
                    <Badge className='bg-green-500 text-white text-lg px-3 py-1'>
                      {summary.averageGPA}
                    </Badge>
                  </div>
                </div>

                <div className='p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-900'>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='flex items-center gap-2'>
                      <Calculator className='h-5 w-5 text-purple-600' />
                      <span className='font-semibold text-purple-700 dark:text-purple-400'>
                        Average %
                      </span>
                    </div>
                    <Badge className='bg-purple-500 text-white text-lg px-3 py-1'>
                      {summary.averagePercentage}%
                    </Badge>
                  </div>
                </div>

                <div className='grid grid-cols-2 gap-3'>
                  <div className='p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-900'>
                    <div className='text-center'>
                      <p className='text-2xl font-bold text-green-600 dark:text-green-400'>
                        {summary.passed}
                      </p>
                      <p className='text-xs text-green-700 dark:text-green-500 mt-1'>
                        Passed
                      </p>
                    </div>
                  </div>
                  <div className='p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-900'>
                    <div className='text-center'>
                      <p className='text-2xl font-bold text-red-600 dark:text-red-400'>
                        {summary.failed}
                      </p>
                      <p className='text-xs text-red-700 dark:text-red-500 mt-1'>
                        Failed
                      </p>
                    </div>
                  </div>
                </div>

                <div className='p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-900'>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='flex items-center gap-2'>
                      <Award className='h-5 w-5 text-orange-600' />
                      <span className='font-semibold text-orange-700 dark:text-orange-400'>
                        Top Grade
                      </span>
                    </div>
                    <Badge className='bg-orange-500 text-white text-lg px-3 py-1'>
                      {summary.topGrade}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Subject-wise Summary */}
              <div className='pt-4 border-t'>
                <h4 className='font-semibold text-sm mb-3'>Subject Statistics</h4>
                <div className='space-y-2'>
                  {currentExam.subjects.map((subject) => {
                    const subjectMarks = students.map((student) => {
                      return marks[student.id]?.[subject.id] || 0;
                    });
                    const avgMarks =
                      subjectMarks.length > 0
                        ? (
                            subjectMarks.reduce((a, b) => a + b, 0) /
                            subjectMarks.length
                          ).toFixed(1)
                        : '0';
                    const passed = subjectMarks.filter(
                      (m) => m >= subject.passingMarks
                    ).length;

                    return (
                      <div
                        key={subject.id}
                        className='p-3 border rounded-lg bg-muted/30'
                      >
                        <div className='flex items-center justify-between mb-1'>
                          <span className='text-sm font-medium'>
                            {subject.name}
                          </span>
                          <span className='text-xs text-muted-foreground'>
                            {passed}/{students.length} passed
                          </span>
                        </div>
                        <div className='flex items-center gap-2 mt-1'>
                          <div className='flex-1 bg-muted rounded-full h-2'>
                            <div
                              className='bg-primary h-2 rounded-full'
                              style={{
                                width: `${(passed / students.length) * 100}%`,
                              }}
                            />
                          </div>
                          <span className='text-xs font-medium'>
                            Avg: {avgMarks}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Exam Info */}
              <div className='pt-4 border-t space-y-2'>
                <div className='flex items-center justify-between text-sm'>
                  <span className='text-muted-foreground'>Exam Date</span>
                  <span className='font-medium'>
                    {new Date(currentExam.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className='flex items-center justify-between text-sm'>
                  <span className='text-muted-foreground'>Status</span>
                  <Badge
                    variant={
                      isPublished[selectedExam] ? 'default' : 'secondary'
                    }
                  >
                    {isPublished[selectedExam] ? 'Published' : 'Draft'}
                  </Badge>
                </div>
              </div>
            </>
          ) : (
            <div className='text-center py-8'>
              <Calculator className='h-12 w-12 text-muted-foreground mx-auto mb-3' />
              <p className='text-sm text-muted-foreground'>
                Select an exam and class to view summary
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ExamResultManagementPage;

