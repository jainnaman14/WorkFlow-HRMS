namespace WorkFlow.Api;

public static class SeedData
{
    public static async Task SeedAsync(WorkFlowDbContext db)
    {
        if (!db.AppUsers.Any())
        {
            db.AppUsers.AddRange(
                new AppUser { Name = "Sarah Johnson", Email = "sarah@workflow.com", Password = "employee123", Role = "Employee", Title = "Software Engineer" },
                new AppUser { Name = "Michael Brown", Email = "michael@workflow.com", Password = "manager123", Role = "Manager", Title = "Engineering Manager" },
                new AppUser { Name = "Priya Sharma", Email = "priya@workflow.com", Password = "hr123", Role = "HR", Title = "HR Specialist" },
                new AppUser { Name = "David Wilson", Email = "admin@workflow.com", Password = "admin123", Role = "Admin", Title = "System Administrator" }
            );
            await db.SaveChangesAsync();
        }

        if (db.Employees.Any())
        {
            var requiredEmployees = new[]
            {
                new Employee { Name = "Sarah Johnson", Role = "Software Engineer", Department = "Engineering", Country = "India", Status = "Active" },
                new Employee { Name = "Michael Brown", Role = "Engineering Manager", Department = "Engineering", Country = "USA", Status = "Active" },
                new Employee { Name = "Priya Sharma", Role = "HR Specialist", Department = "Human Resources", Country = "India", Status = "Active" },
                new Employee { Name = "David Wilson", Role = "System Administrator", Department = "Administration", Country = "USA", Status = "Active" },
                new Employee { Name = "Alex Carter", Role = "New Joiner", Department = "Engineering", Country = "India", Status = "Onboarding" }
            };

            foreach (var employee in requiredEmployees)
            {
                if (!db.Employees.Any(e => e.Name == employee.Name)) db.Employees.Add(employee);
            }

            if (!db.AttendanceRecords.Any())
            {
                db.AttendanceRecords.AddRange(
                    new AttendanceRecord { EmployeeName = "Sarah Johnson", WorkDate = DateTime.UtcNow.Date, ClockIn = DateTime.UtcNow.Date.AddHours(9).AddMinutes(10), ClockOut = DateTime.UtcNow.Date.AddHours(17).AddMinutes(45), TotalHours = 8.58m, OvertimeHours = 0.58m, Method = "Selfie + IP", Location = "Jaipur Office", Status = "Present" },
                    new AttendanceRecord { EmployeeName = "Michael Brown", WorkDate = DateTime.UtcNow.Date, ClockIn = DateTime.UtcNow.Date.AddHours(9).AddMinutes(35), ClockOut = null, TotalHours = 0m, OvertimeHours = 0m, Method = "Selfie + IP", Location = "Remote", Status = "Present" }
                );
            }

            await db.SaveChangesAsync();
            return;
        }

        db.Employees.AddRange(
            new Employee { Name = "Sarah Johnson", Role = "Software Engineer", Department = "Engineering", Country = "India", Status = "Active" },
            new Employee { Name = "Michael Brown", Role = "Engineering Manager", Department = "Engineering", Country = "USA", Status = "Active" },
            new Employee { Name = "Priya Sharma", Role = "HR Specialist", Department = "Human Resources", Country = "India", Status = "Active" },
            new Employee { Name = "David Wilson", Role = "System Administrator", Department = "Administration", Country = "USA", Status = "Active" },
            new Employee { Name = "Alex Carter", Role = "New Joiner", Department = "Engineering", Country = "India", Status = "Onboarding" },
            new Employee { Name = "Emily Davis", Role = "Payroll Specialist", Department = "Finance", Country = "USA", Status = "Active" },
            new Employee { Name = "Rahul Mehta", Role = "QA Engineer", Department = "Engineering", Country = "India", Status = "Active" },
            new Employee { Name = "Nina Patel", Role = "Product Designer", Department = "Design", Country = "India", Status = "Active" }
        );

        db.Modules.AddRange(
            new HrModule { Name = "Onboarding", Description = "Employee onboarding and document collection", AccessRoles = "HR,Admin,Employee" },
            new HrModule { Name = "Attendance", Description = "Daily check-in and attendance tracking", AccessRoles = "Employee,Manager,HR,Admin" },
            new HrModule { Name = "Leave Management", Description = "Leave balance and approval workflow", AccessRoles = "Employee,Manager,HR,Admin" },
            new HrModule { Name = "Expenses & Reimbursements", Description = "Expense submission and approval", AccessRoles = "Employee,Manager,HR,Admin" },
            new HrModule { Name = "Payroll & Compliance", Description = "Global payroll readiness", AccessRoles = "Employee,Manager,HR,Admin" },
            new HrModule { Name = "Training & Learning", Description = "Learning and upskilling programs", AccessRoles = "Employee,Manager,HR,Admin" },
            new HrModule { Name = "Recruitment", Description = "Candidate tracking and hiring pipeline", AccessRoles = "HR,Admin" },
            new HrModule { Name = "Announcements", Description = "Company updates and acknowledgements", AccessRoles = "Employee,Manager,HR,Admin" },
            new HrModule { Name = "Analytics", Description = "Workforce analytics dashboard", AccessRoles = "Manager,HR,Admin" },
            new HrModule { Name = "HR Copilot", Description = "AI powered HR assistant", AccessRoles = "Employee,Manager,HR,Admin" }
        );

        db.LeaveRequests.AddRange(
            new LeaveRequest { EmployeeName = "Sarah Johnson", LeaveType = "Casual", FromDate = DateTime.UtcNow.AddDays(2), ToDate = DateTime.UtcNow.AddDays(3), Status = "Pending" },
            new LeaveRequest { EmployeeName = "Rahul Mehta", LeaveType = "Sick", FromDate = DateTime.UtcNow.AddDays(-4), ToDate = DateTime.UtcNow.AddDays(-3), Status = "Approved" },
            new LeaveRequest { EmployeeName = "Alex Carter", LeaveType = "Earned", FromDate = DateTime.UtcNow.AddDays(5), ToDate = DateTime.UtcNow.AddDays(8), Status = "Pending" },
            new LeaveRequest { EmployeeName = "Nina Patel", LeaveType = "Personal", FromDate = DateTime.UtcNow.AddDays(1), ToDate = DateTime.UtcNow.AddDays(1), Status = "Rejected" }
        );

        db.Expenses.AddRange(
            new Expense { EmployeeName = "Sarah Johnson", Category = "Travel", Amount = 2400, Currency = "INR", Status = "Pending" },
            new Expense { EmployeeName = "Priya Sharma", Category = "Training", Amount = 120, Currency = "USD", Status = "Approved" },
            new Expense { EmployeeName = "Rahul Mehta", Category = "Internet", Amount = 1800, Currency = "INR", Status = "Review" },
            new Expense { EmployeeName = "Emily Davis", Category = "Certification", Amount = 300, Currency = "USD", Status = "Approved" }
        );

        db.Payroll.AddRange(
            new PayrollRecord { EmployeeName = "Sarah Johnson", Country = "India", GrossPay = 65000, Tax = 5000, NetPay = 60000, Month = "June 2026" },
            new PayrollRecord { EmployeeName = "Priya Sharma", Country = "India", GrossPay = 90000, Tax = 9000, NetPay = 81000, Month = "June 2026" },
            new PayrollRecord { EmployeeName = "Michael Brown", Country = "USA", GrossPay = 5200, Tax = 750, NetPay = 4450, Month = "June 2026" }
        );

        db.Training.AddRange(
            new Training { Title = "Global HR Compliance", Level = "Intermediate", Status = "Open" },
            new Training { Title = "Secure Coding Basics", Level = "Beginner", Status = "Open" },
            new Training { Title = "Manager Feedback Workshop", Level = "Advanced", Status = "Scheduled" }
        );

        db.Candidates.AddRange(
            new Candidate { Name = "Aisha Khan", AppliedRole = "Full Stack Developer", Stage = "Technical Round" },
            new Candidate { Name = "Arjun Rao", AppliedRole = "Backend Developer", Stage = "HR Discussion" },
            new Candidate { Name = "Sara Khan", AppliedRole = "QA Engineer", Stage = "Screening" }
        );

        db.Announcements.AddRange(
            new Announcement { Title = "Payroll window open", Message = "Submit corrections before month end.", Acknowledged = false },
            new Announcement { Title = "Quarterly learning week", Message = "Employees can nominate themselves for training tracks.", Acknowledged = false }
        );

        db.AttendanceRecords.AddRange(
            new AttendanceRecord { EmployeeName = "Sarah Johnson", WorkDate = DateTime.UtcNow.Date, ClockIn = DateTime.UtcNow.Date.AddHours(9).AddMinutes(10), ClockOut = DateTime.UtcNow.Date.AddHours(17).AddMinutes(45), TotalHours = 8.58m, OvertimeHours = 0.58m, Method = "Selfie + IP", Location = "Jaipur Office", Status = "Present" },
            new AttendanceRecord { EmployeeName = "Michael Brown", WorkDate = DateTime.UtcNow.Date, ClockIn = DateTime.UtcNow.Date.AddHours(9).AddMinutes(35), ClockOut = null, TotalHours = 0m, OvertimeHours = 0m, Method = "Selfie + IP", Location = "Remote", Status = "Present" },
            new AttendanceRecord { EmployeeName = "Priya Sharma", WorkDate = DateTime.UtcNow.Date.AddDays(-1), ClockIn = DateTime.UtcNow.Date.AddDays(-1).AddHours(9), ClockOut = DateTime.UtcNow.Date.AddDays(-1).AddHours(17), TotalHours = 8m, OvertimeHours = 0m, Method = "Manual", Location = "Jaipur Office", Status = "Present" }
        );

        await db.SaveChangesAsync();
    }
}
