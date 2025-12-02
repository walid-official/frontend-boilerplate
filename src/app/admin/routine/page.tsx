'use client';

import React, { useState, useMemo } from 'react';
import {
  Download,
  AlertTriangle,
  GripVertical,
  X,
  Clock,
  Users,
  BookOpen,
  MapPin,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  useDroppable,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

// Types
interface ClassBlock {
  id: string;
  className: string;
  subject: string;
  teacher: string;
  room: string;
  duration: number;
  color: string;
}

interface TimeSlot {
  time: string;
  day: string;
  classBlock?: ClassBlock;
}

interface Conflict {
  id: string;
  message: string;
  type: 'teacher' | 'room' | 'class';
}

// Dummy class data
const availableClasses: ClassBlock[] = [
  {
    id: '1',
    className: 'Grade 10 - Math',
    subject: 'Mathematics',
    teacher: 'Dr. Sarah Williams',
    room: 'Room 101',
    duration: 60,
    color: 'bg-blue-500',
  },
  {
    id: '2',
    className: 'Grade 10 - Physics',
    subject: 'Physics',
    teacher: 'Prof. Michael Chen',
    room: 'Room 102',
    duration: 60,
    color: 'bg-green-500',
  },
  {
    id: '3',
    className: 'Grade 9 - English',
    subject: 'English',
    teacher: 'Ms. Emily Rodriguez',
    room: 'Room 103',
    duration: 45,
    color: 'bg-purple-500',
  },
  {
    id: '4',
    className: 'Grade 11 - Chemistry',
    subject: 'Chemistry',
    teacher: 'Dr. David Kim',
    room: 'Lab 201',
    duration: 90,
    color: 'bg-orange-500',
  },
  {
    id: '5',
    className: 'Grade 8 - Biology',
    subject: 'Biology',
    teacher: 'Mr. James Brown',
    room: 'Lab 202',
    duration: 60,
    color: 'bg-pink-500',
  },
  {
    id: '6',
    className: 'Grade 12 - Computer Science',
    subject: 'Computer Science',
    teacher: 'Dr. William Martinez',
    room: 'Lab 301',
    duration: 90,
    color: 'bg-indigo-500',
  },
];

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const timeSlots = [
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
];

const RoutineManagementPage = () => {
  const [timetable, setTimetable] = useState<Record<string, ClassBlock>>({});
  const [activeId, setActiveId] = useState<string | null>(null);
  const [conflicts, setConflicts] = useState<Conflict[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Generate cell key
  const getCellKey = (day: string, time: string) => `${day}-${time}`;

  // Check for conflicts
  const checkConflicts = (
    classBlock: ClassBlock,
    day: string,
    time: string
  ): Conflict[] => {
    const newConflicts: Conflict[] = [];
    const timeIndex = timeSlots.indexOf(time);
    const durationSlots = Math.ceil(classBlock.duration / 60);

    // Check all affected time slots
    for (let i = 0; i < durationSlots; i++) {
      const checkTime = timeSlots[timeIndex + i];
      if (!checkTime) break;

      const cellKey = getCellKey(day, checkTime);
      const existingBlock = timetable[cellKey];

      if (existingBlock) {
        // Teacher conflict
        if (existingBlock.teacher === classBlock.teacher) {
          newConflicts.push({
            id: `teacher-${classBlock.id}-${cellKey}`,
            message: `${classBlock.teacher} is already assigned at ${day} ${checkTime}`,
            type: 'teacher',
          });
        }

        // Room conflict
        if (existingBlock.room === classBlock.room) {
          newConflicts.push({
            id: `room-${classBlock.id}-${cellKey}`,
            message: `${classBlock.room} is already occupied at ${day} ${checkTime}`,
            type: 'room',
          });
        }

        // Class conflict
        if (existingBlock.className === classBlock.className) {
          newConflicts.push({
            id: `class-${classBlock.id}-${cellKey}`,
            message: `${classBlock.className} already has a class at ${day} ${checkTime}`,
            type: 'class',
          });
        }
      }
    }

    return newConflicts;
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const classBlock = availableClasses.find((c) => c.id === active.id);
    if (!classBlock) return;

    const overId = over.id as string;
    
    // Handle both cell keys and class IDs
    let day: string, time: string;
    if (overId.includes('-')) {
      [day, time] = overId.split('-');
    } else {
      // If dropped on a class card, don't do anything
      return;
    }

    // Check if it's a valid timetable cell
    if (days.includes(day) && timeSlots.includes(time)) {
      // Check for conflicts
      const newConflicts = checkConflicts(classBlock, day, time);

      if (newConflicts.length > 0) {
        setConflicts((prev) => [...prev, ...newConflicts]);
        // Still allow placement but show warning
      } else {
        // Remove conflicts related to this class
        setConflicts((prev) =>
          prev.filter((c) => !c.id.includes(classBlock.id))
        );
      }

      // Calculate duration slots
      const durationSlots = Math.ceil(classBlock.duration / 60);
      const timeIndex = timeSlots.indexOf(time);

      // Update timetable
      const newTimetable = { ...timetable };

      // Remove existing placements of this class
      Object.keys(newTimetable).forEach((key) => {
        if (newTimetable[key].id === classBlock.id) {
          delete newTimetable[key];
        }
      });

      // Add new placement
      for (let i = 0; i < durationSlots; i++) {
        const slotTime = timeSlots[timeIndex + i];
        if (slotTime) {
          newTimetable[getCellKey(day, slotTime)] = classBlock;
        }
      }

      setTimetable(newTimetable);
    }
  };

  const removeClass = (day: string, time: string) => {
    const cellKey = getCellKey(day, time);
    const classBlock = timetable[cellKey];

    if (classBlock) {
      const newTimetable = { ...timetable };
      const durationSlots = Math.ceil(classBlock.duration / 60);
      const timeIndex = timeSlots.indexOf(time);

      for (let i = 0; i < durationSlots; i++) {
        const slotTime = timeSlots[timeIndex + i];
        if (slotTime) {
          delete newTimetable[getCellKey(day, slotTime)];
        }
      }

      setTimetable(newTimetable);
      setConflicts((prev) =>
        prev.filter((c) => !c.id.includes(classBlock.id))
      );
    }
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const tableData: any[][] = [];

    // Header row
    const headerRow = ['Time', ...days];
    tableData.push(headerRow);

    // Data rows
    timeSlots.forEach((time) => {
      const row = [time];
      days.forEach((day) => {
        const cellKey = getCellKey(day, time);
        const classBlock = timetable[cellKey];
        if (classBlock) {
          row.push(`${classBlock.className}\n${classBlock.teacher}\n${classBlock.room}`);
        } else {
          row.push('');
        }
      });
      tableData.push(row);
    });

    doc.text('Class Routine Timetable', 14, 15);
    (doc as any).autoTable({
      head: [headerRow],
      body: tableData.slice(1),
      startY: 25,
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [66, 139, 202] },
    });

    doc.save('class-routine.pdf');
  };

  const activeClass = activeId
    ? availableClasses.find((c) => c.id === activeId)
    : null;

  return (
    <div className='flex h-[calc(100vh-80px-2.5rem)] max-h-[calc(100vh-80px-2.5rem)] overflow-hidden gap-4 w-full'>
      {/* Left Sidebar - Class List */}
      <Card className='w-80 border-0 shadow-md flex-shrink-0 overflow-hidden flex flex-col max-h-full'>
        <CardHeader className='pb-3'>
          <CardTitle className='text-lg font-semibold'>Available Classes</CardTitle>
        </CardHeader>
        <CardContent className='flex-1 overflow-y-auto'>
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={availableClasses.map((c) => c.id)}
              strategy={() => null}
            >
              <div className='space-y-3'>
                {availableClasses.map((classBlock) => (
                  <DraggableClassCard key={classBlock.id} classBlock={classBlock} />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </CardContent>
      </Card>

      {/* Main Content - Timetable */}
      <div className='flex-1 flex flex-col gap-4 overflow-hidden min-w-0'>
        {/* Header with Download Button */}
        <div className='flex items-center justify-between flex-shrink-0'>
          <div>
            <h1 className='text-3xl font-bold text-foreground'>
              Class & Routine Management
            </h1>
            <p className='text-muted-foreground mt-1'>
              Drag classes from the sidebar to schedule them
            </p>
          </div>
          <Button onClick={handleDownloadPDF} className='shadow-sm flex-shrink-0'>
            <Download className='h-4 w-4 mr-2' />
            Download as PDF
          </Button>
        </div>

        {/* Conflict Warnings */}
        {conflicts.length > 0 && (
          <Alert className='border-yellow-200 bg-yellow-50 flex-shrink-0'>
            <AlertTriangle className='h-4 w-4 text-yellow-600' />
            <AlertTitle className='text-yellow-800'>Schedule Conflicts Detected</AlertTitle>
            <AlertDescription className='text-yellow-700'>
              <ul className='list-disc list-inside mt-2 space-y-1'>
                {conflicts.map((conflict) => (
                  <li key={conflict.id} className='text-sm'>{conflict.message}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        {/* Timetable Grid */}
        <Card className='flex-1 border-0 shadow-md overflow-hidden flex flex-col min-h-0'>
          <CardContent className='flex-1 overflow-auto p-4 min-w-0'>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              <div className='inline-block min-w-full'>
                <table className='w-full border-collapse table-fixed'>
                  <thead className='sticky top-0 bg-background z-10'>
                    <tr>
                      <th className='border p-2 text-left font-semibold bg-muted/50 w-24'>
                        Time
                      </th>
                      {days.map((day) => (
                        <th
                          key={day}
                          className='border p-2 text-center font-semibold bg-muted/50'
                        >
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {timeSlots.map((time) => (
                      <tr key={time}>
                        <td className='border p-2 font-medium bg-muted/30'>
                          {time}
                        </td>
                        {days.map((day) => {
                          const cellKey = getCellKey(day, time);
                          return (
                            <TimetableCell
                              key={cellKey}
                              day={day}
                              time={time}
                              cellKey={cellKey}
                              classBlock={timetable[cellKey]}
                              timeSlots={timeSlots}
                              timetable={timetable}
                              onRemove={removeClass}
                            />
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <DragOverlay>
                {activeClass ? (
                  <div className='bg-white p-3 rounded-lg shadow-lg border-2 border-primary'>
                    <div className='flex items-center gap-2'>
                      <div
                        className={`w-3 h-3 rounded ${activeClass.color}`}
                      />
                      <div>
                        <p className='font-semibold text-sm'>{activeClass.className}</p>
                        <p className='text-xs text-muted-foreground'>
                          {activeClass.teacher}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}
              </DragOverlay>
            </DndContext>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Timetable Cell Component
interface TimetableCellProps {
  day: string;
  time: string;
  cellKey: string;
  classBlock?: ClassBlock;
  timeSlots: string[];
  timetable: Record<string, ClassBlock>;
  onRemove: (day: string, time: string) => void;
}

const TimetableCell: React.FC<TimetableCellProps> = ({
  day,
  time,
  cellKey,
  classBlock,
  timeSlots,
  timetable,
  onRemove,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: cellKey,
  });

  const prevTime = timeSlots[timeSlots.indexOf(time) - 1];
  const prevCellKey = prevTime ? `${day}-${prevTime}` : null;
  const isFirstSlot =
    !prevCellKey ||
    !timetable[prevCellKey] ||
    timetable[prevCellKey]?.id !== classBlock?.id;

  return (
    <td
      ref={setNodeRef}
      className={`border p-1 relative min-h-[80px] align-top ${
        isOver ? 'bg-primary/10 ring-2 ring-primary' : ''
      }`}
    >
      {classBlock && isFirstSlot ? (
        <div
          className={`${classBlock.color} text-white p-2 rounded shadow-sm relative group`}
          style={{
            minHeight: `${Math.ceil(classBlock.duration / 60) * 80 - 8}px`,
          }}
        >
          <button
            onClick={() => onRemove(day, time)}
            className='absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity'
          >
            <X className='h-3 w-3' />
          </button>
          <div className='pr-4'>
            <p className='font-semibold text-sm'>{classBlock.className}</p>
            <p className='text-xs opacity-90 mt-1 flex items-center gap-1'>
              <Users className='h-3 w-3' />
              {classBlock.teacher}
            </p>
            <p className='text-xs opacity-90 mt-1 flex items-center gap-1'>
              <MapPin className='h-3 w-3' />
              {classBlock.room}
            </p>
            <p className='text-xs opacity-90 mt-1 flex items-center gap-1'>
              <Clock className='h-3 w-3' />
              {classBlock.duration} min
            </p>
          </div>
        </div>
      ) : classBlock ? null : (
        <div className='h-full min-h-[80px] flex items-center justify-center text-muted-foreground text-xs'>
          Drop class here
        </div>
      )}
    </td>
  );
};

// Draggable Class Card Component
interface DraggableClassCardProps {
  classBlock: ClassBlock;
}

const DraggableClassCard: React.FC<DraggableClassCardProps> = ({ classBlock }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: classBlock.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className='bg-card border rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing'
    >
      <div className='flex items-start gap-3'>
        <div
          {...attributes}
          {...listeners}
          className='cursor-grab active:cursor-grabbing mt-1'
        >
          <GripVertical className='h-4 w-4 text-muted-foreground' />
        </div>
        <div className='flex-1 min-w-0'>
          <div className='flex items-center gap-2 mb-1'>
            <div className={`w-3 h-3 rounded ${classBlock.color}`} />
            <p className='font-semibold text-sm truncate'>{classBlock.className}</p>
          </div>
          <div className='space-y-1 text-xs text-muted-foreground'>
            <p className='flex items-center gap-1'>
              <BookOpen className='h-3 w-3' />
              {classBlock.subject}
            </p>
            <p className='flex items-center gap-1'>
              <Users className='h-3 w-3' />
              {classBlock.teacher}
            </p>
            <p className='flex items-center gap-1'>
              <MapPin className='h-3 w-3' />
              {classBlock.room}
            </p>
            <p className='flex items-center gap-1'>
              <Clock className='h-3 w-3' />
              {classBlock.duration} minutes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoutineManagementPage;

