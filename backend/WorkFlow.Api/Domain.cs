using Microsoft.EntityFrameworkCore;

namespace WorkFlow.Api;

public class WorkFlowDbContext(DbContextOptions<WorkFlowDbContext> options) : DbContext(options)
{
    public DbSet<Employee> Employees => Set<Employee>();
    public DbSet<HrModule> Modules => Set<HrModule>();
    public DbSet<LeaveRequest> LeaveRequests => Set<LeaveRequest>();
    public DbSet<Expense> Expenses => Set<Expense>();
    public DbSet<PayrollRecord> Payroll => Set<PayrollRecord>();
    public DbSet<Training> Training => Set<Training>();
    public DbSet<Candidate> Candidates => Set<Candidate>();
    public DbSet<Announcement> Announcements => Set<Announcement>();
    public DbSet<AttendanceRecord> AttendanceRecords => Set<AttendanceRecord>();
    public DbSet<AppUser> AppUsers => Set<AppUser>();
}


public class AppUser
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string Role { get; set; } = "Employee";
    public string Title { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;
}

public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string Department { get; set; } = string.Empty;
    public string Country { get; set; } = string.Empty;
    public string Status { get; set; } = "Active";
}

public class HrModule
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string AccessRoles { get; set; } = string.Empty;
}

public class LeaveRequest
{
    public int Id { get; set; }
    public string EmployeeName { get; set; } = string.Empty;
    public string LeaveType { get; set; } = string.Empty;
    public DateTime FromDate { get; set; }
    public DateTime ToDate { get; set; }
    public string Status { get; set; } = "Pending";
}

public class Expense
{
    public int Id { get; set; }
    public string EmployeeName { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public string Currency { get; set; } = "INR";
    public string Status { get; set; } = "Pending";
}

public class PayrollRecord
{
    public int Id { get; set; }
    public string EmployeeName { get; set; } = string.Empty;
    public string Country { get; set; } = string.Empty;
    public decimal GrossPay { get; set; }
    public decimal Tax { get; set; }
    public decimal NetPay { get; set; }
    public string Month { get; set; } = string.Empty;
}

public class Training
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Level { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
}

public class Candidate
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string AppliedRole { get; set; } = string.Empty;
    public string Stage { get; set; } = string.Empty;
}

public class Announcement
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public bool Acknowledged { get; set; }
}

public class AttendanceRecord
{
    public int Id { get; set; }
    public string EmployeeName { get; set; } = string.Empty;
    public DateTime WorkDate { get; set; }
    public DateTime? ClockIn { get; set; }
    public DateTime? ClockOut { get; set; }
    public decimal TotalHours { get; set; }
    public decimal OvertimeHours { get; set; }
    public string Method { get; set; } = "Selfie + IP";
    public string Location { get; set; } = "Office";
    public string Status { get; set; } = "Present";
}

public record LeaveCreateDto(string EmployeeName, string LeaveType, DateTime FromDate, DateTime ToDate);
public record DecisionDto(string Status);
public record CopilotRequest(string Prompt, string Role);

public record LoginRequest(string Role, string Email, string Password);
