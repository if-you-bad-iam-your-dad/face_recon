import { useState } from 'react';
import { CalendarIcon, EyeIcon } from '@heroicons/react/24/outline';
import DashboardLayout from '../components/Layout/DashboardLayout';

const StudentAttendance = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Mock student data
  const students = [
    {
      id: 1,
      name: 'John Doe',
      registerNumber: 'CS001',
      year: '3rd Year',
      department: 'Computer Science',
      status: 'Present',
      photo: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
      attendance: {
        '2025-01-01': 'Present',
        '2025-01-02': 'Absent',
        '2025-01-03': 'Present',
        '2025-01-04': 'Present',
        '2025-01-05': 'Absent'
      }
    },
    {
      id: 2,
      name: 'Jane Smith',
      registerNumber: 'CS002',
      year: '2nd Year',
      department: 'Computer Science',
      status: 'Absent',
      photo: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      attendance: {
        '2025-01-01': 'Present',
        '2025-01-02': 'Present',
        '2025-01-03': 'Absent',
        '2025-01-04': 'Present',
        '2025-01-05': 'Present'
      }
    },
    {
      id: 3,
      name: 'Mike Johnson',
      registerNumber: 'EE001',
      year: '4th Year',
      department: 'Electrical Engineering',
      status: 'Present',
      photo: 'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpg?auto=compress&cs=tinysrgb&w=150',
      attendance: {
        '2025-01-01': 'Absent',
        '2025-01-02': 'Present',
        '2025-01-03': 'Present',
        '2025-01-04': 'Absent',
        '2025-01-05': 'Present'
      }
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      registerNumber: 'ME001',
      year: '1st Year',
      department: 'Mechanical Engineering',
      status: 'Present',
      photo: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
      attendance: {
        '2025-01-01': 'Present',
        '2025-01-02': 'Present',
        '2025-01-03': 'Present',
        '2025-01-04': 'Present',
        '2025-01-05': 'Absent'
      }
    }
  ];

  const generateCalendarDays = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const formatDate = (day) => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  };

  const CalendarModal = ({ student, onClose }) => {
    const days = generateCalendarDays();
    const monthNames = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"];
    const currentMonth = new Date().getMonth();

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">
              {student.name} - Attendance History
            </h3>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
          
          <div className="mb-4">
            <h4 className="text-center font-medium text-gray-700 mb-2">
              {monthNames[currentMonth]} 2025
            </h4>
            <div className="grid grid-cols-7 gap-1 text-center text-sm">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="font-medium text-gray-500 p-2">
                  {day}
                </div>
              ))}
              {days.map((day, index) => {
                if (day === null) {
                  return <div key={index} className="p-2"></div>;
                }
                
                const dateStr = formatDate(day);
                const status = student.attendance[dateStr];
                
                return (
                  <div 
                    key={day} 
                    className={`p-2 rounded ${
                      status === 'Present' 
                        ? 'bg-green-100 text-green-800' 
                        : status === 'Absent' 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-gray-50 text-gray-400'
                    }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-100 border border-green-200 rounded mr-1"></div>
                <span className="text-gray-600">Present</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-100 border border-red-200 rounded mr-1"></div>
                <span className="text-gray-600">Absent</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Student Attendance</h1>
            <p className="text-gray-600">Monitor and track student attendance records</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <CalendarIcon className="h-5 w-5 text-gray-400" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="input-field text-sm"
              />
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-1"></div>
                Present: {students.filter(s => s.status === 'Present').length}
              </span>
              <span className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-1"></div>
                Absent: {students.filter(s => s.status === 'Absent').length}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <div key={student.id} className="card hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start space-x-4">
                <img
                  src={student.photo}
                  alt={student.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 truncate">
                        {student.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {student.registerNumber}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        student.status === 'Present'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {student.status}
                    </span>
                  </div>
                  
                  <div className="mt-2 space-y-1">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Year:</span> {student.year}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Department:</span> {student.department}
                    </p>
                  </div>
                  
                  <div className="mt-3">
                    <button
                      onClick={() => setSelectedStudent(student)}
                      className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700 font-medium"
                    >
                      <EyeIcon className="h-4 w-4 mr-1" />
                      View History
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedStudent && (
          <CalendarModal
            student={selectedStudent}
            onClose={() => setSelectedStudent(null)}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentAttendance;