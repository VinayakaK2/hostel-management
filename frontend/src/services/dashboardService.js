const dashboardMock = {
  header: {
    title: "Admin Dashboard",
    subtitle: "Monitor hostel operations and student activity",
    adminName: "Vinayaka K",
    avatarText: "VK",
  },
  stats: [
    { id: "students", title: "Total Students", value: 1284, helper: "+12 students this month", accent: "blue", icon: "users" },
    { id: "hostels", title: "Total Hostels", value: 8, helper: "6 active hostels", accent: "violet", icon: "home" },
    { id: "wardens", title: "Active Wardens", value: 12, helper: "2 pending verification", accent: "emerald", icon: "shield" },
    { id: "attendance", title: "Today's Attendance %", value: "91%", helper: "+2.4% from yesterday", accent: "cyan", icon: "chart" },
    { id: "leave", title: "Students on Leave", value: 17, helper: "3 on extended leave", accent: "amber", icon: "calendar" },
    { id: "absent", title: "Absent Students Today", value: 42, helper: "-6 compared to last week", accent: "rose", icon: "alert" },
  ],
  attendanceSummary: { present: 1125, absent: 42, leave: 17, percentage: 91 },
  weeklyTrend: [
    { day: "Mon", attendance: 89 },
    { day: "Tue", attendance: 90 },
    { day: "Wed", attendance: 92 },
    { day: "Thu", attendance: 88 },
    { day: "Fri", attendance: 91 },
    { day: "Sat", attendance: 93 },
    { day: "Sun", attendance: 90 },
  ],
  hostelWiseAttendance: [
    { hostel: "Boys Hostel A", percentage: 92 },
    { hostel: "Girls Hostel A", percentage: 88 },
    { hostel: "Boys Hostel B", percentage: 90 },
    { hostel: "Girls Hostel B", percentage: 93 },
  ],
  hostels: [
    { name: "Boys Hostel A", type: "BOYS", occupancy: 78, capacity: 100, warden: "Ravi Kumar", status: "Active" },
    { name: "Girls Hostel A", type: "GIRLS", occupancy: 95, capacity: 100, warden: "Priya Nair", status: "Near Capacity" },
    { name: "Boys Hostel B", type: "BOYS", occupancy: 61, capacity: 90, warden: "Arjun Das", status: "Active" },
    { name: "Girls Hostel B", type: "GIRLS", occupancy: 82, capacity: 110, warden: "Anita Rao", status: "Active" },
  ],
  activities: [
    { id: 1, text: "Student Rahul Verma added to Boys Hostel A", timestamp: "10 min ago", type: "student" },
    { id: 2, text: "Warden Priya Nair assigned to Girls Hostel A", timestamp: "35 min ago", type: "warden" },
    { id: 3, text: "Attendance marked for Boys Hostel B", timestamp: "1 hour ago", type: "attendance" },
    { id: 4, text: "Student Aditi moved to leave status", timestamp: "2 hours ago", type: "leave" },
  ],
  quickActions: [
    { id: "addStudent", label: "Add Student", href: "/admin/students" },
    { id: "addWarden", label: "Add Warden", href: "/admin/wardens" },
    { id: "addHostel", label: "Add Hostel", href: "/admin/hostels" },
    { id: "viewAttendance", label: "View Attendance", href: "/admin/attendance" },
    { id: "reports", label: "Generate Reports", href: "/admin/dashboard" },
  ],
  alerts: [
    { id: "a1", severity: "high", message: "Girls Hostel A is at 95% capacity", action: "Review Capacity" },
    { id: "a2", severity: "medium", message: "Attendance pending for 1 hostel today", action: "Send Reminder" },
    { id: "a3", severity: "medium", message: "3 students are on leave for more than 7 days", action: "Review Leave" },
    { id: "a4", severity: "low", message: "Boys Hostel B has no assigned backup warden", action: "Assign Backup" },
  ],
};

export async function getAdminDashboardData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(dashboardMock), 300);
  });
}
