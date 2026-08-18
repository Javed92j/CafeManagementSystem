import type { AttendanceRecord, PayrollRecord, Shift, StaffMember } from "@/types";

export const STAFF_BY_TENANT: Record<string, StaffMember[]> = {
  "t-abc-cafe": [
    { id: "st-1", tenantId: "t-abc-cafe", employeeId: "EMP-001", name: "Rahul Sharma", role: "Owner", mobile: "+91 98765 43210", email: "rahul@abccafe.com", joiningDate: "2025-01-14", status: "active", baseSalary: 0, avatarInitial: "RS" },
    { id: "st-2", tenantId: "t-abc-cafe", employeeId: "EMP-002", name: "Sunita Rao", role: "Manager", mobile: "+91 98765 11122", email: "sunita@abccafe.com", joiningDate: "2025-02-01", status: "active", baseSalary: 32000, avatarInitial: "SR", shiftId: "sh-1" },
    { id: "st-3", tenantId: "t-abc-cafe", employeeId: "EMP-003", name: "Manish Kumar", role: "Barista", mobile: "+91 98765 22233", email: "manish@abccafe.com", joiningDate: "2025-03-10", status: "active", baseSalary: 21000, avatarInitial: "MK", shiftId: "sh-1" },
    { id: "st-4", tenantId: "t-abc-cafe", employeeId: "EMP-004", name: "Farha Sheikh", role: "Waiter", mobile: "+91 98765 33344", email: "farha@abccafe.com", joiningDate: "2025-05-22", status: "on-leave", baseSalary: 18000, avatarInitial: "FS", shiftId: "sh-2" },
    { id: "st-5", tenantId: "t-abc-cafe", employeeId: "EMP-005", name: "Deepak Yadav", role: "Chef", mobile: "+91 98765 44455", email: "deepak@abccafe.com", joiningDate: "2025-01-20", status: "active", baseSalary: 26000, avatarInitial: "DY", shiftId: "sh-2" },
  ],
  "t-royal-restaurant": [
    { id: "st-6", tenantId: "t-royal-restaurant", employeeId: "EMP-101", name: "Meera Nair", role: "Owner", mobile: "+91 98123 45678", email: "meera@royalrestaurant.com", joiningDate: "2024-08-02", status: "active", baseSalary: 0, avatarInitial: "MN" },
    { id: "st-7", tenantId: "t-royal-restaurant", employeeId: "EMP-102", name: "Anil Bhatt", role: "General Manager", mobile: "+91 98123 11223", email: "anil@royalrestaurant.com", joiningDate: "2024-08-05", status: "active", baseSalary: 55000, avatarInitial: "AB", shiftId: "sh-3" },
    { id: "st-8", tenantId: "t-royal-restaurant", employeeId: "EMP-103", name: "Kavita Menon", role: "Head Chef", mobile: "+91 98123 22334", email: "kavita@royalrestaurant.com", joiningDate: "2024-09-01", status: "active", baseSalary: 48000, avatarInitial: "KM", shiftId: "sh-3" },
    { id: "st-9", tenantId: "t-royal-restaurant", employeeId: "EMP-104", name: "Ravi Teja", role: "Sous Chef", mobile: "+91 98123 33445", email: "ravi@royalrestaurant.com", joiningDate: "2024-10-15", status: "active", baseSalary: 32000, avatarInitial: "RT", shiftId: "sh-4" },
    { id: "st-10", tenantId: "t-royal-restaurant", employeeId: "EMP-105", name: "Pooja Shetty", role: "Waiter", mobile: "+91 98123 44556", email: "pooja@royalrestaurant.com", joiningDate: "2025-01-10", status: "active", baseSalary: 20000, avatarInitial: "PS", shiftId: "sh-4" },
    { id: "st-11", tenantId: "t-royal-restaurant", employeeId: "EMP-106", name: "Suresh Pillai", role: "Waiter", mobile: "+91 98123 55667", email: "suresh@royalrestaurant.com", joiningDate: "2025-02-18", status: "active", baseSalary: 20000, avatarInitial: "SP", shiftId: "sh-3" },
    { id: "st-12", tenantId: "t-royal-restaurant", employeeId: "EMP-107", name: "Zara Ali", role: "Cashier", mobile: "+91 98123 66778", email: "zara@royalrestaurant.com", joiningDate: "2025-03-01", status: "inactive", baseSalary: 22000, avatarInitial: "ZA" },
  ],
  "t-pizza-house": [
    { id: "st-13", tenantId: "t-pizza-house", employeeId: "EMP-201", name: "Arjun Verma", role: "Owner", mobile: "+91 99887 66554", email: "arjun@pizzahouse.com", joiningDate: "2026-07-30", status: "active", baseSalary: 0, avatarInitial: "AV" },
    { id: "st-14", tenantId: "t-pizza-house", employeeId: "EMP-202", name: "Nikhil Rao", role: "Chef", mobile: "+91 99887 11223", email: "nikhil@pizzahouse.com", joiningDate: "2026-08-01", status: "active", baseSalary: 24000, avatarInitial: "NR" },
    { id: "st-15", tenantId: "t-pizza-house", employeeId: "EMP-203", name: "Simran Kaur", role: "Cashier", mobile: "+91 99887 22334", email: "simran@pizzahouse.com", joiningDate: "2026-08-02", status: "active", baseSalary: 18000, avatarInitial: "SK" },
  ],
};

export const SHIFTS_BY_TENANT: Record<string, Shift[]> = {
  "t-abc-cafe": [
    { id: "sh-1", tenantId: "t-abc-cafe", name: "Morning Shift", startTime: "07:00", endTime: "15:00", assignedStaffIds: ["st-2", "st-3"] },
    { id: "sh-2", tenantId: "t-abc-cafe", name: "Evening Shift", startTime: "15:00", endTime: "23:00", assignedStaffIds: ["st-4", "st-5"] },
  ],
  "t-royal-restaurant": [
    { id: "sh-3", tenantId: "t-royal-restaurant", name: "Morning Shift", startTime: "09:00", endTime: "17:00", assignedStaffIds: ["st-7", "st-8", "st-11"] },
    { id: "sh-4", tenantId: "t-royal-restaurant", name: "Evening Shift", startTime: "17:00", endTime: "01:00", assignedStaffIds: ["st-9", "st-10"] },
  ],
  "t-pizza-house": [],
};

function buildAttendance(tenantId: string, staffIds: string[]): AttendanceRecord[] {
  const statuses: AttendanceRecord["status"][] = ["present", "present", "present", "late", "half-day", "absent", "leave"];
  const dates = ["2026-08-12", "2026-08-13", "2026-08-14", "2026-08-15", "2026-08-16", "2026-08-17", "2026-08-18"];
  const records: AttendanceRecord[] = [];
  staffIds.forEach((staffId, si) => {
    dates.forEach((date, di) => {
      const status = statuses[(si + di) % statuses.length];
      records.push({
        id: `att-${tenantId}-${staffId}-${date}`,
        tenantId,
        staffId,
        date,
        status,
        checkIn: status === "absent" || status === "leave" ? undefined : status === "late" ? "10:20 AM" : "09:02 AM",
        checkOut: status === "absent" || status === "leave" ? undefined : status === "half-day" ? "01:30 PM" : "06:05 PM",
        workingHours: status === "absent" || status === "leave" ? 0 : status === "half-day" ? 4.5 : 8.5,
      });
    });
  });
  return records;
}

export const ATTENDANCE_BY_TENANT: Record<string, AttendanceRecord[]> = {
  "t-abc-cafe": buildAttendance("t-abc-cafe", ["st-2", "st-3", "st-4", "st-5"]),
  "t-royal-restaurant": buildAttendance("t-royal-restaurant", ["st-7", "st-8", "st-9", "st-10", "st-11"]),
  "t-pizza-house": [],
};

export const PAYROLL_BY_TENANT: Record<string, PayrollRecord[]> = {
  "t-royal-restaurant": [
    { id: "pr-1", tenantId: "t-royal-restaurant", staffId: "st-7", period: "July 2026", baseSalary: 55000, attendanceDays: 27, overtime: 2000, bonus: 5000, deductions: 500, advance: 0, netSalary: 61500, status: "paid" },
    { id: "pr-2", tenantId: "t-royal-restaurant", staffId: "st-8", period: "July 2026", baseSalary: 48000, attendanceDays: 26, overtime: 1500, bonus: 3000, deductions: 300, advance: 2000, netSalary: 50200, status: "paid" },
    { id: "pr-3", tenantId: "t-royal-restaurant", staffId: "st-9", period: "July 2026", baseSalary: 32000, attendanceDays: 25, overtime: 1000, bonus: 0, deductions: 200, advance: 0, netSalary: 32800, status: "paid" },
    { id: "pr-4", tenantId: "t-royal-restaurant", staffId: "st-10", period: "August 2026", baseSalary: 20000, attendanceDays: 17, overtime: 500, bonus: 0, deductions: 0, advance: 1000, netSalary: 19500, status: "processing" },
    { id: "pr-5", tenantId: "t-royal-restaurant", staffId: "st-11", period: "August 2026", baseSalary: 20000, attendanceDays: 17, overtime: 0, bonus: 0, deductions: 0, advance: 0, netSalary: 20000, status: "draft" },
  ],
  "t-abc-cafe": [],
  "t-pizza-house": [],
};
