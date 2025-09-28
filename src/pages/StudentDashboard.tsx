import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  User, 
  LogOut, 
  Star, 
  BarChart3, 
  FileText, 
  GraduationCap,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  BookOpen,
  Trophy,
  Award,
  Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface StudentData {
  id: string;
  fullName: string;
  email: string;
  rollNumber: string;
  class: string;
  section: string;
  status: string;
}

interface StudentReport {
  id: string;
  studentId: string;
  studentName: string;
  teacherId: string;
  teacherName: string;
  subject: string;
  reportImage: string;
  notes: string;
  createdAt: string;
  class: string;
  section: string;
}

const StudentDashboard = () => {
  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [showGradesModal, setShowGradesModal] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [studentReports, setStudentReports] = useState<StudentReport[]>([]);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{src: string, title: string} | null>(null);
  const [customHolidays, setCustomHolidays] = useState<string[]>([]);
  const [currentCalendarDate, setCurrentCalendarDate] = useState(new Date());
  const [showAssignmentsModal, setShowAssignmentsModal] = useState(false);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [showRemarksModal, setShowRemarksModal] = useState(false);
  const [studentRemarks, setStudentRemarks] = useState<any[]>([]);
  const [showTimetableModal, setShowTimetableModal] = useState(false);
  const [studentTimetable, setStudentTimetable] = useState<any[]>([]);
  
  // Profile state
  const [studentProfile, setStudentProfile] = useState({
    name: studentData?.fullName || "",
    photo: "",
    bio: "",
    phone: "",
    interests: ""
  });
  
  const navigate = useNavigate();

  // Helper function to convert file to base64
  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  // Helper function to load assignments for current student
  const loadAssignments = () => {
    if (studentData) {
      const allHomework = JSON.parse(localStorage.getItem('royal-academy-homework') || '[]');
      const studentAssignments = allHomework.filter((hw: any) => 
        hw.class === studentData.class && hw.section === studentData.section
      );
      setAssignments(studentAssignments);
    }
  };

  // Helper function to load timetable for current student
  const loadStudentTimetable = () => {
    if (studentData) {
      // Load timetable from Principal's system
      const classSection = `${studentData.class}${studentData.section}`;
      const timetableKey = `royal-academy-timetable-${classSection}`;
      const storedTimetable = localStorage.getItem(timetableKey);
      
      if (storedTimetable) {
        const timetableData = JSON.parse(storedTimetable);
        setStudentTimetable(timetableData.schedule || []);
      } else {
        // Fallback to default timetable if none exists
        const defaultTimetable = [
          { day: "Monday", periods: [
            { time: "9:00-9:45", subject: "Mathematics", teacher: "Dr. Smith", room: "101" },
            { time: "9:45-10:30", subject: "Physics", teacher: "Prof. Johnson", room: "Lab-1" },
            { time: "10:30-10:45", subject: "Break", teacher: "", room: "" },
            { time: "10:45-11:30", subject: "Chemistry", teacher: "Dr. Brown", room: "Lab-2" },
            { time: "11:30-12:15", subject: "English", teacher: "Ms. Davis", room: "102" },
            { time: "12:15-1:00", subject: "Computer Science", teacher: "Mr. Wilson", room: "Computer Lab" },
            { time: "1:00-2:00", subject: "Lunch Break", teacher: "", room: "" },
            { time: "2:00-2:45", subject: "Biology", teacher: "Dr. Taylor", room: "Lab-3" },
            { time: "2:45-3:30", subject: "Physical Education", teacher: "Coach Miller", room: "Playground" }
          ]},
          { day: "Tuesday", periods: [
            { time: "9:00-9:45", subject: "Physics", teacher: "Prof. Johnson", room: "Lab-1" },
            { time: "9:45-10:30", subject: "Mathematics", teacher: "Dr. Smith", room: "101" },
            { time: "10:30-10:45", subject: "Break", teacher: "", room: "" },
            { time: "10:45-11:30", subject: "English", teacher: "Ms. Davis", room: "102" },
            { time: "11:30-12:15", subject: "Chemistry", teacher: "Dr. Brown", room: "Lab-2" },
            { time: "12:15-1:00", subject: "Hindi", teacher: "Mrs. Sharma", room: "103" },
            { time: "1:00-2:00", subject: "Lunch Break", teacher: "", room: "" },
            { time: "2:00-2:45", subject: "Computer Science", teacher: "Mr. Wilson", room: "Computer Lab" },
            { time: "2:45-3:30", subject: "Art", teacher: "Ms. Anderson", room: "Art Room" }
          ]},
          { day: "Wednesday", periods: [
            { time: "9:00-9:45", subject: "Chemistry", teacher: "Dr. Brown", room: "Lab-2" },
            { time: "9:45-10:30", subject: "Biology", teacher: "Dr. Taylor", room: "Lab-3" },
            { time: "10:30-10:45", subject: "Break", teacher: "", room: "" },
            { time: "10:45-11:30", subject: "Mathematics", teacher: "Dr. Smith", room: "101" },
            { time: "11:30-12:15", subject: "Physics", teacher: "Prof. Johnson", room: "Lab-1" },
            { time: "12:15-1:00", subject: "English", teacher: "Ms. Davis", room: "102" },
            { time: "1:00-2:00", subject: "Lunch Break", teacher: "", room: "" },
            { time: "2:00-2:45", subject: "History", teacher: "Mr. Thompson", room: "104" },
            { time: "2:45-3:30", subject: "Geography", teacher: "Ms. Clark", room: "105" }
          ]},
          { day: "Thursday", periods: [
            { time: "9:00-9:45", subject: "English", teacher: "Ms. Davis", room: "102" },
            { time: "9:45-10:30", subject: "Mathematics", teacher: "Dr. Smith", room: "101" },
            { time: "10:30-10:45", subject: "Break", teacher: "", room: "" },
            { time: "10:45-11:30", subject: "Physics", teacher: "Prof. Johnson", room: "Lab-1" },
            { time: "11:30-12:15", subject: "Biology", teacher: "Dr. Taylor", room: "Lab-3" },
            { time: "12:15-1:00", subject: "Computer Science", teacher: "Mr. Wilson", room: "Computer Lab" },
            { time: "1:00-2:00", subject: "Lunch Break", teacher: "", room: "" },
            { time: "2:00-2:45", subject: "Chemistry", teacher: "Dr. Brown", room: "Lab-2" },
            { time: "2:45-3:30", subject: "Music", teacher: "Ms. Roberts", room: "Music Room" }
          ]},
          { day: "Friday", periods: [
            { time: "9:00-9:45", subject: "Biology", teacher: "Dr. Taylor", room: "Lab-3" },
            { time: "9:45-10:30", subject: "Chemistry", teacher: "Dr. Brown", room: "Lab-2" },
            { time: "10:30-10:45", subject: "Break", teacher: "", room: "" },
            { time: "10:45-11:30", subject: "English", teacher: "Ms. Davis", room: "102" },
            { time: "11:30-12:15", subject: "Mathematics", teacher: "Dr. Smith", room: "101" },
            { time: "12:15-1:00", subject: "Physical Education", teacher: "Coach Miller", room: "Playground" },
            { time: "1:00-2:00", subject: "Lunch Break", teacher: "", room: "" },
            { time: "2:00-2:45", subject: "Hindi", teacher: "Mrs. Sharma", room: "103" },
            { time: "2:45-3:30", subject: "Library Period", teacher: "Librarian", room: "Library" }
          ]},
          { day: "Saturday", periods: [
            { time: "9:00-9:45", subject: "Extra Classes", teacher: "Various Teachers", room: "Multiple Rooms" },
            { time: "9:45-10:30", subject: "Sports", teacher: "Coach Miller", room: "Playground" },
            { time: "10:30-10:45", subject: "Break", teacher: "", room: "" },
            { time: "10:45-11:30", subject: "Art & Craft", teacher: "Ms. Anderson", room: "Art Room" },
            { time: "11:30-12:15", subject: "Music", teacher: "Ms. Roberts", room: "Music Room" },
            { time: "12:15-1:00", subject: "Library Period", teacher: "Librarian", room: "Library" }
          ]}
        ];
        setStudentTimetable(defaultTimetable);
      }
    }
  };

  // Helper function to load remarks for current student
  const loadStudentRemarks = () => {
    if (studentData) {
      console.log('Loading remarks for student:', studentData);
      
      // First check auth students (where teacher remarks are synced)
      const authStudents = JSON.parse(localStorage.getItem('royal-academy-auth-students') || '[]');
      console.log('Auth students:', authStudents);
      
      let currentStudent = authStudents.find((s: any) => {
        const match = s.email === studentData.email ||
          s.studentId === studentData.id ||
          s.id === studentData.id ||
          s.name === studentData.fullName ||
          s.fullName === studentData.fullName ||
          s.rollNumber === studentData.rollNumber;
        
        if (match) {
          console.log('Found matching auth student:', s);
        }
        return match;
      });
      
      // If not found in auth students, check regular students
      if (!currentStudent) {
        console.log('Not found in auth students, checking regular students...');
        const allStudents = JSON.parse(localStorage.getItem('royal-academy-students') || '[]');
        console.log('All students:', allStudents);
        
        currentStudent = allStudents.find((s: any) => {
          const match = s.email === studentData.email ||
            s.id === studentData.id ||
            s.name === studentData.fullName ||
            s.fullName === studentData.fullName ||
            s.rollNumber === studentData.rollNumber;
          
          if (match) {
            console.log('Found matching regular student:', s);
          }
          return match;
        });
      }
      
      if (currentStudent && currentStudent.remarks && currentStudent.remarks.length > 0) {
        console.log('Found remarks:', currentStudent.remarks);
        setStudentRemarks(currentStudent.remarks);
      } else {
        console.log('No remarks found for student');
        setStudentRemarks([]);
      }
    }
  };

  // Helper function to get student attendance for a specific date
  const getStudentAttendanceForDate = (dateStr: string) => {
    if (!studentData) return null;
    
    // First try to get from royal-academy-students
    const allStudents = JSON.parse(localStorage.getItem('royal-academy-students') || '[]');
    let currentStudent = allStudents.find((s: any) => s.email === studentData.email || s.id === studentData.id);
    
    // If not found, try auth students
    if (!currentStudent || !currentStudent.attendance) {
      const authStudents = JSON.parse(localStorage.getItem('royal-academy-auth-students') || '[]');
      currentStudent = authStudents.find((s: any) => s.email === studentData.email || s.studentId === studentData.id);
    }
    
    if (!currentStudent || !currentStudent.attendance) return null;
    
    return currentStudent.attendance.find((a: any) => a.date === dateStr);
  };

  // Helper function to calculate attendance statistics
  const calculateAttendanceStats = () => {
    if (!studentData) return { present: 0, absent: 0, holidays: 0, percentage: 0 };
    
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    // Get all students to find current student's data
    const allStudents = JSON.parse(localStorage.getItem('royal-academy-students') || '[]');
    let currentStudent = allStudents.find((s: any) => s.email === studentData.email || s.id === studentData.id);
    
    // If not found, try auth students
    if (!currentStudent || !currentStudent.attendance) {
      const authStudents = JSON.parse(localStorage.getItem('royal-academy-auth-students') || '[]');
      currentStudent = authStudents.find((s: any) => s.email === studentData.email || s.studentId === studentData.id);
    }
    
    if (!currentStudent || !currentStudent.attendance) {
      return { present: 0, absent: 0, holidays: 0, percentage: 0 };
    }
    
    let present = 0;
    let absent = 0;
    let holidayCount = 0;
    
    // Count days in current month
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      // Fix timezone issue - use local date string instead of ISO
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const dayStr = String(date.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${dayStr}`;
      const isSunday = date.getDay() === 0;
      
      const isCustomHoliday = customHolidays.includes(dateStr);
      
      if (isSunday || isCustomHoliday) {
        holidayCount++;
      } else {
        const attendance = currentStudent.attendance.find((a: any) => a.date === dateStr);
        if (attendance) {
          if (attendance.status === 'present' || attendance.status === 'late') {
            present++;
          } else if (attendance.status === 'absent') {
            absent++;
          }
        }
      }
    }
    
    const totalWorkingDays = daysInMonth - holidayCount;
    const percentage = totalWorkingDays > 0 ? Math.round((present / totalWorkingDays) * 100) : 0;
    
    return { present, absent, holidays: holidayCount, percentage };
  };

  useEffect(() => {
    // Check authentication
    const isAuth = localStorage.getItem("studentAuth");
    const studentEmail = localStorage.getItem("studentEmail");
    
    if (!isAuth || isAuth !== "true") {
      navigate("/student-login");
      return;
    }

    // Load student data
    if (studentEmail) {
      // First try to get from royal-academy-students
      const students = JSON.parse(localStorage.getItem('royal-academy-students') || '[]');
      let student = students.find((s: StudentData) => s.email === studentEmail);
      
      // If not found, try to get from auth students
      if (!student) {
        const authStudents = JSON.parse(localStorage.getItem('royal-academy-auth-students') || '[]');
        const authStudent = authStudents.find((s: any) => s.email === studentEmail);
        if (authStudent) {
          student = {
            id: authStudent.studentId || authStudent.id,
            fullName: authStudent.username || authStudent.name || authStudent.fullName,
            email: authStudent.email,
            rollNumber: authStudent.rollNumber || 'N/A',
            class: authStudent.class || 'N/A',
            section: authStudent.section || 'A',
            status: authStudent.status || 'active'
          };
        }
      }
      
      if (student) {
        // Ensure fullName is available
        if (!student.fullName && student.email) {
          // Try to get name from localStorage or use email
          const storedName = localStorage.getItem("studentName");
          if (storedName) {
            student.fullName = storedName;
          } else {
            student.fullName = student.email.split('@')[0]; // Fallback to email username
          }
        }
        
        setStudentData(student);
        
        // Load reports for this student
        const allReports = JSON.parse(localStorage.getItem('royal-academy-student-reports') || '[]');
        const myReports = allReports.filter((report: StudentReport) => report.studentId === student.id);
        setStudentReports(myReports);

        // Load assignments for this student using helper function
        // We'll call loadAssignments() after studentData is set
      }
    }

    // Load holidays
    const storedHolidays = localStorage.getItem('royal-academy-holidays');
    if (storedHolidays) {
      setCustomHolidays(JSON.parse(storedHolidays));
    }

    // Load student profile
    if (studentData) {
      const storedProfile = localStorage.getItem(`student-profile-${studentData.email}`);
      if (storedProfile) {
        setStudentProfile(JSON.parse(storedProfile));
      } else {
        setStudentProfile(prev => ({ ...prev, name: studentData.fullName }));
      }
    }
  }, [navigate]);

  // Load assignments and remarks when studentData changes
  useEffect(() => {
    loadAssignments();
    loadStudentRemarks();
  }, [studentData]);

  // Set up real-time remarks refresh
  useEffect(() => {
    if (studentData) {
      // Refresh remarks every 5 seconds for real-time updates
      const remarksInterval = setInterval(() => {
        loadStudentRemarks();
      }, 5000);

      return () => clearInterval(remarksInterval);
    }
  }, [studentData]);

  const handleLogout = () => {
    localStorage.removeItem("studentAuth");
    localStorage.removeItem("studentEmail");
    localStorage.removeItem("studentId");
    localStorage.removeItem("studentName");
    navigate("/");
  };

  const stats = [
    { icon: BookOpen, label: "Subjects", value: "8", change: "Active courses" },
    { icon: Trophy, label: "Grade Average", value: "85.5%", change: "+2.3% this term" },
    { icon: Calendar, label: "Attendance", value: "94%", change: "This month" },
    { icon: Award, label: "Assignments", value: "12/15", change: "Completed" }
  ];


  const upcomingEvents = [
    { title: "Mathematics Test", date: "Tomorrow", time: "10:00 AM", type: "exam" },
    { title: "Science Project Due", date: "Dec 15", time: "11:59 PM", type: "assignment" },
    { title: "Parent-Teacher Meeting", date: "Dec 18", time: "2:00 PM", type: "meeting" },
    { title: "Winter Break Starts", date: "Dec 22", time: "All Day", type: "holiday" }
  ];

  if (!studentData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-royal to-gold flex items-center justify-center animate-pulse">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card/95 backdrop-blur-md border-b border-border/50 sticky top-0 z-50"
      >
        <div className="container-wide py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                {studentProfile.photo ? (
                  <img
                    src={studentProfile.photo}
                    alt="Profile"
                    className="h-12 w-12 rounded-full object-cover border-2 border-gold"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-royal to-gold flex items-center justify-center">
                    <User className="h-5 w-5 text-white" />
                  </div>
                )}
              </div>
              <div>
                <h1 className="text-xl font-heading font-bold text-foreground">
                  {studentProfile.name || studentData.fullName}
                </h1>
                <p className="text-sm text-muted-foreground">
                  Welcome back, {studentProfile.name || studentData.fullName}
                </p>
              </div>
            </div>
            
            {/* Website Navigation */}
            <div className="hidden lg:flex items-center space-x-6 mr-6">
              <button
                onClick={() => navigate('/')}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Home
              </button>
              <button
                onClick={() => navigate('/about')}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                About
              </button>
              <button
                onClick={() => navigate('/courses')}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Courses
              </button>
              <button
                onClick={() => navigate('/admissions')}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Admissions
              </button>
              <button
                onClick={() => navigate('/gallery')}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Gallery
              </button>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Class {studentData.class}{studentData.section}</span>
                <span>•</span>
                <span>Roll: {studentData.rollNumber}</span>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                className="relative p-2"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center space-x-2"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="container-wide py-8 px-6">
        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
              className="bg-card/95 backdrop-blur-md rounded-xl p-6 border border-border/50 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-royal/20 to-gold/20 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-royal" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
                <p className="text-sm font-medium text-foreground mb-1">{stat.label}</p>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-card/95 backdrop-blur-md rounded-xl p-6 border border-border/50">
              <h2 className="text-lg font-heading font-bold text-foreground mb-6">
                Upcoming Events
              </h2>
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="p-3 rounded-lg border border-border/30 hover:bg-muted/20 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        event.type === 'exam' ? 'bg-red-500' :
                        event.type === 'assignment' ? 'bg-yellow-500' :
                        event.type === 'meeting' ? 'bg-blue-500' :
                        'bg-green-500'
                      }`}></div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground text-sm truncate">
                          {event.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {event.date} • {event.time}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Academic Progress */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-card/95 backdrop-blur-md rounded-xl p-6 border border-border/50">
              <h2 className="text-lg font-heading font-bold text-foreground mb-6">
                Academic Progress
              </h2>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/20 border border-border/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Mathematics</span>
                    <span className="text-sm text-muted-foreground">92%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{width: '92%'}}></div>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-muted/20 border border-border/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Physics</span>
                    <span className="text-sm text-muted-foreground">88%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full" style={{width: '88%'}}></div>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-muted/20 border border-border/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">English</span>
                    <span className="text-sm text-muted-foreground">85%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-muted/20 border border-border/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Chemistry</span>
                    <span className="text-sm text-muted-foreground">90%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full" style={{width: '90%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <div className="bg-card/95 backdrop-blur-md rounded-xl p-6 border border-border/50">
            <h2 className="text-lg font-heading font-bold text-foreground mb-6">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { title: "View Grades", icon: BarChart3, color: "from-blue-500 to-cyan-500", action: () => setShowGradesModal(true) },
                { title: "Assignments", icon: FileText, color: "from-green-500 to-emerald-500", action: () => {
                  loadAssignments(); // Refresh assignments when opening
                  setShowAssignmentsModal(true);
                } },
                { title: "Attendance", icon: Calendar, color: "from-purple-500 to-pink-500", action: () => setShowAttendanceModal(true) },
                { title: "Remarks", icon: Star, color: "from-yellow-500 to-orange-500", action: () => {
                  // Force refresh remarks data
                  setTimeout(() => {
                    loadStudentRemarks();
                  }, 100);
                  setShowRemarksModal(true);
                } },
                { title: "Timetable", icon: Clock, color: "from-orange-500 to-red-500", action: () => {
                  loadStudentTimetable();
                  setShowTimetableModal(true);
                } },
                { title: "Profile", icon: User, color: "from-teal-500 to-blue-500", action: () => setActiveSection("profile") }
              ].map((action, index) => (
                <motion.button
                  key={action.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={action.action}
                  className="p-4 rounded-lg bg-gradient-to-r hover:shadow-lg transition-all duration-200 text-white group"
                >
                  <div className={`bg-gradient-to-r ${action.color} p-4 rounded-lg`}>
                    <action.icon className="h-6 w-6 text-white mb-3 mx-auto" />
                    <p className="text-sm font-medium text-white text-center">
                      {action.title}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Grades/Reports Modal */}
      {showGradesModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-xl p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto border border-border/50"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-heading font-bold text-foreground">
                My Reports & Grades
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowGradesModal(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {studentReports.length > 0 ? (
              <div className="space-y-4">
                {studentReports
                  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                  .map((report) => (
                    <motion.div
                      key={report.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-muted/20 rounded-lg p-4 border border-border/30"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {report.subject} Report
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            From: {report.teacherName} • {new Date(report.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-xs bg-royal/10 text-royal px-2 py-1 rounded">
                          New Report
                        </div>
                      </div>

                      {/* Report Image */}
                      {report.reportImage && (
                        <div className="mb-4">
                          <img
                            src={report.reportImage}
                            alt="Report"
                            className="w-full max-w-md mx-auto rounded-lg border border-border/30 cursor-pointer hover:scale-105 transition-transform"
                            onClick={() => {
                              setSelectedImage({
                                src: report.reportImage,
                                title: `${report.subject} Report - ${report.teacherName}`
                              });
                              setShowImageModal(true);
                            }}
                          />
                          <p className="text-xs text-muted-foreground text-center mt-2">
                            Click image to view full size
                          </p>
                        </div>
                      )}

                      {/* Teacher Notes */}
                      {report.notes && (
                        <div className="bg-muted/30 rounded-lg p-3">
                          <h5 className="text-sm font-medium text-foreground mb-2">
                            Teacher's Notes:
                          </h5>
                          <p className="text-sm text-muted-foreground">
                            {report.notes}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  No Reports Currently
                </h4>
                <p className="text-muted-foreground">
                  Your teachers haven't sent any reports yet. Check back later!
                </p>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-border/30">
              <Button
                onClick={() => setShowGradesModal(false)}
                className="w-full bg-gradient-to-r from-royal to-gold text-white"
              >
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Attendance Modal */}
      {showAttendanceModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-xl p-6 w-full max-w-5xl max-h-[85vh] overflow-y-auto border border-border/50"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h3 className="text-xl font-heading font-bold text-foreground">My Attendance</h3>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newDate = new Date(currentCalendarDate);
                      newDate.setMonth(newDate.getMonth() - 1);
                      setCurrentCalendarDate(newDate);
                    }}
                  >
                    ←
                  </Button>
                  <span className="text-lg font-medium min-w-[150px] text-center">
                    {currentCalendarDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newDate = new Date(currentCalendarDate);
                      newDate.setMonth(newDate.getMonth() + 1);
                      setCurrentCalendarDate(newDate);
                    }}
                  >
                    →
                  </Button>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAttendanceModal(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Legend */}
            <div className="mb-6 p-4 bg-muted/20 rounded-lg border border-border/30">
              <h4 className="font-semibold mb-3 text-foreground">Attendance Legend:</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span className="text-foreground">Present</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span className="text-foreground">Absent</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-0 h-0 border-l-2 border-r-2 border-b-4 border-l-transparent border-r-transparent border-b-gray-400"></div>
                  <span className="text-foreground ml-2">Not Updated</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span className="text-foreground">Holiday</span>
                </div>
              </div>
            </div>

            {/* Monthly Calendar */}
            <div className="overflow-x-auto">
              <div className="min-w-full">
                <h4 className="font-semibold mb-4 text-foreground">Monthly Attendance Calendar</h4>
                
                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {/* Day Headers */}
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center font-semibold text-sm text-muted-foreground py-2">
                      {day}
                    </div>
                  ))}
                  
                  {/* Calendar Days */}
                  {Array.from({ length: 35 }, (_, index) => {
                    const today = new Date();
                    const firstDay = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), 1);
                    const startDate = new Date(firstDay);
                    startDate.setDate(startDate.getDate() - firstDay.getDay());
                    
                    const currentDate = new Date(startDate);
                    currentDate.setDate(startDate.getDate() + index);
                    
                    const isCurrentMonth = currentDate.getMonth() === currentCalendarDate.getMonth();
                    const isToday = currentDate.toDateString() === today.toDateString();
                    const isSunday = currentDate.getDay() === 0;
                    // Fix timezone issue - use local date string instead of ISO
                    const year = currentDate.getFullYear();
                    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
                    const day = String(currentDate.getDate()).padStart(2, '0');
                    const dateStr = `${year}-${month}-${day}`;
                    
                    // Get student's attendance for this date
                    const studentAttendance = studentData ? getStudentAttendanceForDate(dateStr) : null;
                    
                    return (
                      <div
                        key={index}
                        className={`relative h-12 border border-border/30 rounded-lg flex items-center justify-center text-sm ${
                          !isCurrentMonth ? 'text-muted-foreground/50 bg-muted/10' : 'bg-card'
                        } ${isToday ? 'ring-2 ring-gold' : ''}`}
                      >
                        <span className={`absolute top-1 left-1 text-xs ${
                          !isCurrentMonth ? 'text-muted-foreground/50' : 'text-foreground'
                        }`}>
                          {currentDate.getDate()}
                        </span>
                        
                        {/* Attendance Indicator */}
                        {isCurrentMonth && (
                          <div className="flex items-center justify-center">
                            {isSunday || customHolidays.includes(dateStr) ? (
                              <div className="w-6 h-6 bg-blue-500 rounded" title={isSunday ? "Sunday - Holiday" : "Holiday"}></div>
                            ) : studentAttendance ? (
                              studentAttendance.status === 'present' ? (
                                <div className="w-6 h-6 bg-green-500 rounded" title="Present"></div>
                              ) : studentAttendance.status === 'absent' ? (
                                <div className="w-6 h-6 bg-red-500 rounded-full" title="Absent"></div>
                              ) : (
                                <div className="w-6 h-6 bg-yellow-500 rounded" title="Late"></div>
                              )
                            ) : (
                              <div className="w-0 h-0 border-l-3 border-r-3 border-b-6 border-l-transparent border-r-transparent border-b-gray-400" title="Not Updated"></div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Attendance Statistics */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-green-500/10 rounded-lg p-4 text-center border border-green-500/30">
                <div className="text-2xl font-bold text-green-400">
                  {studentData ? calculateAttendanceStats().present : 0}
                </div>
                <div className="text-sm text-green-400">Present Days</div>
              </div>
              <div className="bg-red-500/10 rounded-lg p-4 text-center border border-red-500/30">
                <div className="text-2xl font-bold text-red-400">
                  {studentData ? calculateAttendanceStats().absent : 0}
                </div>
                <div className="text-sm text-red-400">Absent Days</div>
              </div>
              <div className="bg-blue-500/10 rounded-lg p-4 text-center border border-blue-500/30">
                <div className="text-2xl font-bold text-blue-400">
                  {studentData ? calculateAttendanceStats().holidays : 0}
                </div>
                <div className="text-sm text-blue-400">Holidays</div>
              </div>
              <div className="bg-gold/10 rounded-lg p-4 text-center border border-gold/30">
                <div className="text-2xl font-bold text-gold">
                  {studentData ? calculateAttendanceStats().percentage : 0}%
                </div>
                <div className="text-sm text-gold">Attendance Rate</div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border/30">
              <Button
                onClick={() => setShowAttendanceModal(false)}
                className="w-full bg-gradient-to-r from-royal to-gold text-white"
              >
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Assignments Modal */}
      {showAssignmentsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-xl p-6 w-full max-w-4xl max-h-[85vh] overflow-y-auto border border-border/50"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-heading font-bold text-foreground">
                My Assignments & Homework
              </h3>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadAssignments}
                  className="text-xs"
                >
                  🔄 Refresh
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAssignmentsModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {assignments.length > 0 ? (
              <div className="space-y-4">
                {assignments
                  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                  .map((assignment) => (
                    <motion.div
                      key={assignment.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-muted/20 rounded-lg p-6 border border-border/30"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-foreground mb-2">
                            {assignment.title}
                          </h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                            <span className="flex items-center">
                              <BookOpen className="h-4 w-4 mr-1" />
                              {assignment.subject}
                            </span>
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              Due: {new Date(assignment.dueDate).toLocaleDateString()}
                            </span>
                            <span className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              Assigned: {new Date(assignment.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          new Date(assignment.dueDate) < new Date() 
                            ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                            : new Date(assignment.dueDate).getTime() - new Date().getTime() < 24 * 60 * 60 * 1000
                            ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30'
                            : 'bg-green-500/10 text-green-400 border border-green-500/30'
                        }`}>
                          {new Date(assignment.dueDate) < new Date() 
                            ? 'Overdue'
                            : new Date(assignment.dueDate).getTime() - new Date().getTime() < 24 * 60 * 60 * 1000
                            ? 'Due Soon'
                            : 'Active'
                          }
                        </div>
                      </div>

                      {/* Assignment Description */}
                      <div className="mb-4">
                        <p className="text-foreground leading-relaxed">
                          {assignment.description}
                        </p>
                      </div>

                      {/* Attachments */}
                      {assignment.attachments && assignment.attachments.length > 0 && (
                        <div className="mb-4">
                          <h5 className="font-medium text-foreground mb-2 flex items-center">
                            <FileText className="h-4 w-4 mr-1" />
                            Attachments ({assignment.attachments.length})
                          </h5>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                            {assignment.attachments.map((attachment: string, index: number) => (
                              <div
                                key={index}
                                className="relative group cursor-pointer"
                                onClick={() => {
                                  setSelectedImage({
                                    src: attachment,
                                    title: `${assignment.title} - Attachment ${index + 1}`
                                  });
                                  setShowImageModal(true);
                                }}
                              >
                                <img
                                  src={attachment}
                                  alt={`Attachment ${index + 1}`}
                                  className="w-full h-24 object-cover rounded-lg border border-border/30 group-hover:opacity-80 transition-opacity"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-lg transition-colors flex items-center justify-center">
                                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="bg-white/90 rounded-full p-2">
                                      <FileText className="h-4 w-4 text-gray-800" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Assignment Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-border/30">
                        <div className="text-sm text-muted-foreground">
                          Created by: {assignment.createdBy}
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-xs"
                          >
                            Mark as Complete
                          </Button>
                          <Button
                            variant="default"
                            size="sm"
                            className="text-xs bg-gradient-to-r from-gold to-yellow-500 text-black"
                          >
                            Submit Work
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h4 className="text-lg font-medium text-foreground mb-2">No Assignments Yet</h4>
                <p className="text-muted-foreground">
                  Your teachers haven't assigned any homework or assignments yet.
                </p>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-border/30">
              <Button
                onClick={() => setShowAssignmentsModal(false)}
                className="w-full bg-gradient-to-r from-royal to-gold text-white"
              >
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Remarks Modal */}
      {showRemarksModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-xl p-6 w-full max-w-4xl max-h-[85vh] overflow-y-auto border border-border/50"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-heading font-bold text-foreground">
                My Remarks from Teachers
              </h3>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    // Force refresh by clearing cache and reloading
                    setStudentRemarks([]);
                    setTimeout(() => {
                      loadStudentRemarks();
                    }, 100);
                  }}
                  className="text-xs"
                >
                  🔄 Refresh
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowRemarksModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {studentRemarks.length > 0 ? (
              <div className="space-y-4">
                {/* Summary Cards */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-green-500/10 rounded-lg p-4 text-center border border-green-500/30">
                    <div className="text-2xl font-bold text-green-400">
                      {studentRemarks.filter(r => r.type === 'good').length}
                    </div>
                    <div className="text-sm text-green-400">Good Remarks</div>
                  </div>
                  <div className="bg-red-500/10 rounded-lg p-4 text-center border border-red-500/30">
                    <div className="text-2xl font-bold text-red-400">
                      {studentRemarks.filter(r => r.type === 'bad').length}
                    </div>
                    <div className="text-sm text-red-400">Areas to Improve</div>
                  </div>
                </div>

                {/* Remarks List */}
                {studentRemarks
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((remark, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`rounded-lg p-4 border ${
                        remark.type === 'good' 
                          ? 'bg-green-500/10 border-green-500/30' 
                          : 'bg-red-500/10 border-red-500/30'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          {remark.type === 'good' ? (
                            <Star className="h-5 w-5 text-green-400 fill-green-400" />
                          ) : (
                            <div className="h-5 w-5 rounded-full bg-red-400 flex items-center justify-center">
                              <span className="text-white text-xs font-bold">!</span>
                            </div>
                          )}
                          <span className={`font-medium ${
                            remark.type === 'good' ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {remark.type === 'good' ? 'Good Remark' : 'Area to Improve'}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(remark.date).toLocaleDateString()}
                        </div>
                      </div>
                      
                      <p className={`mb-2 ${
                        remark.type === 'good' ? 'text-green-100' : 'text-red-100'
                      }`}>
                        {remark.message}
                      </p>
                      
                      {/* Multiple Images Display */}
                      {((remark.images && remark.images.length > 0) || remark.image) && (
                        <div className="mb-2">
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                            {/* Handle both new images array and old single image for backward compatibility */}
                            {(remark.images && remark.images.length > 0 ? remark.images : (remark.image ? [remark.image] : [])).map((image: string, imgIndex: number) => (
                              <div key={imgIndex} className="relative">
                                <img
                                  src={image}
                                  alt={`Remark attachment ${imgIndex + 1}`}
                                  className="w-full h-20 object-cover rounded-lg border border-border cursor-pointer hover:opacity-80 transition-opacity"
                                  onClick={() => {
                                    setSelectedImage({
                                      src: image,
                                      title: `Remark Image ${imgIndex + 1} - ${remark.subject || 'General'}`
                                    });
                                    setShowImageModal(true);
                                  }}
                                />
                              </div>
                            ))}
                          </div>
                          {(remark.images?.length > 0 || remark.image) && (
                            <div className="text-xs text-muted-foreground mt-1">
                              {remark.images && remark.images.length > 0 ? remark.images.length : (remark.image ? 1 : 0)} image{((remark.images && remark.images.length > 0 ? remark.images.length : (remark.image ? 1 : 0)) > 1) ? 's' : ''} from teacher
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Subject: {remark.subject}</span>
                        <span>From Teacher</span>
                      </div>
                    </motion.div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h4 className="text-lg font-medium text-foreground mb-2">No Remarks Yet</h4>
                <p className="text-muted-foreground">
                  Your teachers haven't given you any remarks yet. Keep up the good work!
                </p>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-border/30">
              <Button
                onClick={() => setShowRemarksModal(false)}
                className="w-full bg-gradient-to-r from-royal to-gold text-white"
              >
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Timetable Modal */}
      {showTimetableModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-xl p-6 w-full max-w-6xl max-h-[90vh] overflow-y-auto border border-border/50"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-heading font-bold text-foreground">
                  Class Timetable - {studentData.class}{studentData.section}
                </h3>
                <p className="text-sm text-muted-foreground">Weekly schedule for your class</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowTimetableModal(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {studentTimetable.length > 0 ? (
              <div className="space-y-6">
                {studentTimetable.map((daySchedule, dayIndex) => (
                  <motion.div
                    key={daySchedule.day}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: dayIndex * 0.1 }}
                    className="bg-gradient-to-r from-royal/10 to-gold/10 rounded-lg p-4 border border-border/30"
                  >
                    <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                      <Calendar className="h-5 w-5 mr-2 text-gold" />
                      {daySchedule.day}
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {daySchedule.periods.map((period: any, periodIndex: number) => (
                        <motion.div
                          key={periodIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: dayIndex * 0.1 + periodIndex * 0.05 }}
                          className={`p-3 rounded-lg border ${
                            period.subject === "Break" || period.subject === "Lunch Break"
                              ? "bg-muted/20 border-muted/30"
                              : "bg-card border-border/30 hover:border-gold/50 transition-colors"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-medium text-muted-foreground">
                              {period.time}
                            </span>
                            {period.room && (
                              <span className="text-xs text-muted-foreground bg-muted/30 px-2 py-1 rounded">
                                {period.room}
                              </span>
                            )}
                          </div>
                          
                          <h5 className={`font-semibold mb-1 ${
                            period.subject === "Break" || period.subject === "Lunch Break"
                              ? "text-muted-foreground"
                              : "text-foreground"
                          }`}>
                            {period.subject}
                          </h5>
                          
                          {period.teacher && (
                            <p className="text-sm text-muted-foreground">
                              {period.teacher}
                            </p>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Clock className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h4 className="text-lg font-semibold text-foreground mb-2">No Timetable Available</h4>
                <p className="text-muted-foreground">
                  Timetable for Class {studentData.class}{studentData.section} is not available yet.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-center">
              <Button
                onClick={() => setShowTimetableModal(false)}
                className="bg-gradient-to-r from-royal to-gold text-white"
              >
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Profile Section */}
      {activeSection === "profile" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <div className="bg-card/95 backdrop-blur-md rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-heading font-bold text-foreground">Profile Settings</h2>
                <p className="text-sm text-muted-foreground">Manage your profile information and photo</p>
              </div>
              <Button
                variant="outline"
                onClick={() => setActiveSection("dashboard")}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Profile Photo Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Profile Photo</h3>
                <div className="flex flex-col items-center space-y-4">
                  <div className="relative">
                    {studentProfile.photo ? (
                      <img
                        src={studentProfile.photo}
                        alt="Profile"
                        className="h-32 w-32 rounded-full object-cover border-4 border-gold"
                      />
                    ) : (
                      <div className="h-32 w-32 rounded-full bg-gradient-to-r from-royal to-gold flex items-center justify-center">
                        <User className="h-16 w-16 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        const input = document.createElement('input');
                        input.type = 'file';
                        input.accept = 'image/*';
                        input.onchange = async (e) => {
                          const file = (e.target as HTMLInputElement).files?.[0];
                          if (file) {
                            const base64 = await convertToBase64(file);
                            setStudentProfile({ ...studentProfile, photo: base64 as string });
                          }
                        };
                        input.click();
                      }}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Upload Photo
                    </Button>
                    
                    {studentProfile.photo && (
                      <Button
                        variant="destructive"
                        onClick={() => setStudentProfile({ ...studentProfile, photo: "" })}
                      >
                        <X className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Profile Information Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Profile Information</h3>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input
                    value={studentProfile.name}
                    onChange={(e) => setStudentProfile({ ...studentProfile, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <Input
                    value={studentProfile.phone}
                    onChange={(e) => setStudentProfile({ ...studentProfile, phone: e.target.value })}
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Interests</label>
                  <Input
                    value={studentProfile.interests}
                    onChange={(e) => setStudentProfile({ ...studentProfile, interests: e.target.value })}
                    placeholder="e.g., Sports, Music, Art, Science"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <Textarea
                    value={studentProfile.bio}
                    onChange={(e) => setStudentProfile({ ...studentProfile, bio: e.target.value })}
                    placeholder="Tell us about yourself..."
                    rows={4}
                  />
                </div>

                <Button
                  onClick={() => {
                    if (studentData) {
                      localStorage.setItem(`student-profile-${studentData.email}`, JSON.stringify(studentProfile));
                      alert('Profile updated successfully!');
                    }
                  }}
                  className="w-full bg-gradient-to-r from-royal to-gold text-white"
                >
                  <User className="h-4 w-4 mr-2" />
                  Save Profile
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Image Modal */}
      {showImageModal && selectedImage && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[60] p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative max-w-[90vw] max-h-[90vh]"
          >
            {/* Close Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowImageModal(false);
                setSelectedImage(null);
              }}
              className="absolute -top-12 right-0 text-white hover:text-white hover:bg-white/20 z-10"
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Image Title */}
            <div className="absolute -top-12 left-0 text-white text-sm font-medium">
              {selectedImage.title}
            </div>

            {/* Image */}
            <img
              src={selectedImage.src}
              alt="Report Full View"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />

            {/* Click outside to close hint */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-white/70 text-xs">
              Click outside or press X to close
            </div>
          </motion.div>

          {/* Click outside to close */}
          <div
            className="absolute inset-0 -z-10"
            onClick={() => {
              setShowImageModal(false);
              setSelectedImage(null);
            }}
          />
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
