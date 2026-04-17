import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Calendar, Clock, MapPin, Users, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';

export default function StudentSchedule() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'week' | 'day' | 'month'>('week');

  // Mock schedule data - in real app, this would come from API
  const scheduleData = [
    {
      id: 1,
      title: 'Computer Science 101',
      type: 'Lecture',
      instructor: 'Dr. Sarah Johnson',
      time: '09:00 AM - 10:30 AM',
      room: 'Room 201',
      day: 'Monday',
      color: 'blue'
    },
    {
      id: 2,
      title: 'software development',
      type: 'Tutorial',
      instructor: 'Prof. Michael Smith',
      time: '11:00 AM - 12:00 PM',
      room: 'Room 105',
      day: 'Monday',
      color: 'green'
    },
    {
      id: 3,
      title: 'Networking',
      type: 'Lab',
      instructor: 'Dr. Emily Brown',
      time: '02:00 PM - 04:00 PM',
      room: 'Lab 301',
      day: 'Monday',
      color: 'purple'
    },
    {
      id: 4,
      title: 'Computer System Architecture ',
      type: 'Lecture',
      instructor: 'Dr. Sarah Johnson',
      time: '09:00 AM - 10:30 AM',
      room: 'Room 201',
      day: 'Tuesday',
      color: 'blue'
    },
    {
      id: 5,
      title: 'Data Structures',
      type: 'Lecture',
      instructor: 'Dr. Robert Wilson',
      time: '01:00 PM - 02:30 PM',
      room: 'Room 203',
      day: 'Tuesday',
      color: 'amber'
    },
    {
      id: 6,
      title: 'Office Hours - Dr. Johnson',
      type: 'Office Hours',
      instructor: 'Dr. Sarah Johnson',
      time: '03:00 PM - 05:00 PM',
      room: 'Office 305',
      day: 'Wednesday',
      color: 'gray'
    },
    {
      id: 7,
      title: 'Mathematics 201',
      type: 'Lecture',
      instructor: 'Prof. Michael Smith',
      time: '10:00 AM - 11:30 AM',
      room: 'Room 105',
      day: 'Wednesday',
      color: 'green'
    },
    {
      id: 8,
      title: 'Physics 101',
      type: 'Lecture',
      instructor: 'Dr. Emily Brown',
      time: '01:00 PM - 02:30 PM',
      room: 'Room 301',
      day: 'Wednesday',
      color: 'purple'
    },
    {
      id: 9,
      title: 'Computer Science 101',
      type: 'Lecture',
      instructor: 'Dr. Sarah Johnson',
      time: '09:00 AM - 10:30 AM',
      room: 'Room 201',
      day: 'Thursday',
      color: 'blue'
    },
    {
      id: 10,
      title: 'Data Structures',
      type: 'Tutorial',
      instructor: 'Dr. Robert Wilson',
      time: '11:00 AM - 12:00 PM',
      room: 'Room 203',
      day: 'Thursday',
      color: 'amber'
    },
    {
      id: 11,
      title: 'Study Group - CS101',
      type: 'Study Group',
      instructor: 'Peer Group',
      time: '03:00 PM - 04:30 PM',
      room: 'Library Study Room 3',
      day: 'Friday',
      color: 'indigo'
    },
    {
      id: 12,
      title: 'Physics Lab',
      type: 'Lab',
      instructor: 'Dr. Emily Brown',
      time: '10:00 AM - 12:00 PM',
      room: 'Lab 301',
      day: 'Friday',
      color: 'purple'
    },
  ];

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const getColorClass = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-700 border-blue-200',
      green: 'bg-green-100 text-green-700 border-green-200',
      purple: 'bg-purple-100 text-purple-700 border-purple-200',
      amber: 'bg-amber-100 text-amber-700 border-amber-200',
      gray: 'bg-gray-100 text-gray-700 border-gray-200',
      indigo: 'bg-indigo-100 text-indigo-700 border-indigo-200'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'Lecture': return <Badge variant="primary" size="sm">Lecture</Badge>;
      case 'Tutorial': return <Badge variant="secondary" size="sm">Tutorial</Badge>;
      case 'Lab': return <Badge variant="warning" size="sm">Lab</Badge>;
      case 'Office Hours': return <Badge variant="success" size="sm">Office Hours</Badge>;
      case 'Study Group': return <Badge variant="secondary" size="sm">Study Group</Badge>;
      default: return <Badge variant="secondary" size="sm">{type}</Badge>;
    }
  };

  const getEventsForDay = (day: string) => {
    return scheduleData.filter(event => event.day === day);
  };

  const getEventsForTimeSlot = (day: string, timeSlot: string) => {
    const events = getEventsForDay(day);
    return events.filter(event => {
      const eventStart = event.time.split(' - ')[0];
      const eventEnd = event.time.split(' - ')[1];
      return eventStart === timeSlot || eventStart < timeSlot && eventEnd > timeSlot;
    });
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setDate(newDate.getDate() + 7);
    }
    setCurrentDate(newDate);
  };

  const getWeekRange = () => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 4);
    
    return {
      start: startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      end: endOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
  };

  const todayEvents = scheduleData.filter(event => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return event.day === today;
  });

  const upcomingEvents = scheduleData.filter(event => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const todayIndex = weekDays.indexOf(today);
    const eventIndex = weekDays.indexOf(event.day);
    return eventIndex > todayIndex;
  }).slice(0, 3);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Schedule</h1>
          <p className="text-gray-600">Manage your class schedule and appointments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Plus size={16} className="mr-2" />
            Add Event
          </Button>
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as 'week' | 'day' | 'month')}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="week">Week View</option>
            <option value="day">Day View</option>
            <option value="month">Month View</option>
          </select>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary-600">{todayEvents.length}</div>
            <div className="text-sm text-gray-600">Classes Today</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{scheduleData.length}</div>
            <div className="text-sm text-gray-600">Total This Week</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-amber-600">{upcomingEvents.length}</div>
            <div className="text-sm text-gray-600">Upcoming</div>
          </CardContent>
        </Card>
      </div>

      {/* Week Navigation */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Week Schedule
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => navigateWeek('prev')}>
                <ChevronLeft size={16} />
              </Button>
              <span className="text-sm font-medium text-gray-600 min-w-[120px] text-center">
                {getWeekRange().start} - {getWeekRange().end}
              </span>
              <Button variant="ghost" size="sm" onClick={() => navigateWeek('next')}>
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <div className="grid grid-cols-6 gap-0 border border-gray-200">
                {/* Time column header */}
                <div className="p-2 bg-gray-50 border-r border-gray-200"></div>
                
                {/* Day headers */}
                {weekDays.map((day, index) => (
                  <div key={day} className="p-2 bg-gray-50 border-r border-gray-200 text-center">
                    <div className="font-medium text-sm text-gray-900">{day}</div>
                    <div className="text-xs text-gray-500">
                      {new Date(currentDate).getDate() + index}
                    </div>
                  </div>
                ))}

                {/* Time slots and events */}
                {timeSlots.map((timeSlot) => (
                  <React.Fragment key={timeSlot}>
                    {/* Time label */}
                    <div className="p-2 bg-gray-50 border-r border-b border-gray-200 text-xs text-gray-600 font-medium">
                      {timeSlot}
                    </div>
                    
                    {/* Events for each day */}
                    {weekDays.map((day) => {
                      const events = getEventsForTimeSlot(day, timeSlot);
                      return (
                        <div key={`${day}-${timeSlot}`} className="min-h-[60px] border-r border-b border-gray-200 p-1">
                          {events.map((event) => (
                            <div
                              key={event.id}
                              className={`p-2 rounded border text-xs ${getColorClass(event.color)} mb-1`}
                            >
                              <div className="font-medium truncate">{event.title}</div>
                              <div className="text-xs opacity-80 truncate">{event.room}</div>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock size={20} />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todayEvents.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No classes today</h3>
                  <p className="text-gray-600 text-sm">Enjoy your day off!</p>
                </div>
              ) : (
                todayEvents.map((event) => (
                  <div key={event.id} className={`p-3 rounded-lg border ${getColorClass(event.color)}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{event.title}</div>
                        <div className="text-xs opacity-80 mt-1">{event.instructor}</div>
                        <div className="flex items-center gap-2 mt-2">
                          <Clock size={12} />
                          <span className="text-xs">{event.time}</span>
                          <MapPin size={12} />
                          <span className="text-xs">{event.room}</span>
                        </div>
                      </div>
                      <div className="ml-2">
                        {getTypeBadge(event.type)}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Upcoming Classes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingEvents.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming classes</h3>
                  <p className="text-gray-600 text-sm">Check back next week</p>
                </div>
              ) : (
                upcomingEvents.map((event) => (
                  <div key={event.id} className="p-3 rounded-lg border border-gray-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{event.title}</div>
                        <div className="text-xs text-gray-600 mt-1">{event.day} • {event.time}</div>
                        <div className="flex items-center gap-2 mt-2">
                          <MapPin size={12} />
                          <span className="text-xs text-gray-500">{event.room}</span>
                        </div>
                      </div>
                      <div className="ml-2">
                        {getTypeBadge(event.type)}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
