import type { QueueToken, Reservation } from "@/types";

export const RESERVATIONS_BY_TENANT: Record<string, Reservation[]> = {
  "t-abc-cafe": [
    { id: "res-1", tenantId: "t-abc-cafe", customerName: "Ishaan Kapoor", mobile: "+91 90000 55555", date: "2026-08-18", startTime: "19:00", endTime: "20:30", guests: 4, tableId: "tbl-t-abc-cafe-6", status: "confirmed" },
    { id: "res-2", tenantId: "t-abc-cafe", customerName: "Divya Nair", mobile: "+91 90000 66666", date: "2026-08-18", startTime: "20:00", endTime: "21:00", guests: 2, status: "pending" },
    { id: "res-3", tenantId: "t-abc-cafe", customerName: "Aman Gupta", mobile: "+91 90000 77777", date: "2026-08-19", startTime: "13:00", endTime: "14:00", guests: 6, status: "confirmed" },
  ],
  "t-royal-restaurant": [
    { id: "res-4", tenantId: "t-royal-restaurant", customerName: "Ritika Chawla", mobile: "+91 90111 88999", date: "2026-08-18", startTime: "20:00", endTime: "22:00", guests: 8, tableId: "tbl-t-royal-restaurant-9", status: "confirmed", notes: "Anniversary, request quiet corner" },
    { id: "res-5", tenantId: "t-royal-restaurant", customerName: "Manoj Tiwari", mobile: "+91 90111 89000", date: "2026-08-18", startTime: "19:30", endTime: "21:00", guests: 4, status: "confirmed" },
    { id: "res-6", tenantId: "t-royal-restaurant", customerName: "Shreya Pillai", mobile: "+91 90111 89001", date: "2026-08-20", startTime: "12:30", endTime: "14:00", guests: 2, status: "pending" },
  ],
  "t-pizza-house": [],
};

export const QUEUE_BY_TENANT: Record<string, QueueToken[]> = {
  "t-abc-cafe": [
    { id: "q-1", tenantId: "t-abc-cafe", tokenNumber: 27, customerName: "Rahul V.", mobile: "+91 90000 99999", guests: 4, status: "waiting", createdAt: "10 min ago" },
    { id: "q-2", tenantId: "t-abc-cafe", tokenNumber: 28, customerName: "Sneha K.", mobile: "+91 90000 88888", guests: 2, status: "waiting", createdAt: "5 min ago" },
    { id: "q-3", tenantId: "t-abc-cafe", tokenNumber: 26, customerName: "Vivek J.", mobile: "+91 90000 77776", guests: 3, status: "called", createdAt: "15 min ago" },
  ],
  "t-royal-restaurant": [
    { id: "q-4", tenantId: "t-royal-restaurant", tokenNumber: 14, customerName: "Ayesha R.", mobile: "+91 90111 55666", guests: 5, status: "waiting", createdAt: "12 min ago" },
    { id: "q-5", tenantId: "t-royal-restaurant", tokenNumber: 15, customerName: "Devraj S.", mobile: "+91 90111 55667", guests: 2, status: "waiting", createdAt: "3 min ago" },
  ],
  "t-pizza-house": [],
};
