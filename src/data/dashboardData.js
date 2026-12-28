import {
  Users,
  UserCheck,
  ClipboardList,
  MessageCircle,
} from "lucide-react";

// Dashboard statistics
export const dashboardStats = [
  {
    title: "Total Clients",
    value: "248",
    change: "+12 this month",
    description: "Total registered clients",
    icon: Users,
    color: "blue",
  },
  {
    title: "Active Clients",
    value: "186",
    change: "+8 this month",
    description: "Currently active clients",
    icon: UserCheck,
    color: "green",
  },
  {
    title: "Pending Onboarding",
    value: "32",
    change: "Needs attention",
    description: "Clients awaiting onboarding",
    icon: ClipboardList,
    color: "orange",
  },
  {
    title: "Connected WhatsApp",
    value: "174",
    change: "+15 this month",
    description: "Connected WhatsApp accounts",
    icon: MessageCircle,
    color: "teal",
  },
];

// Recent clients dummy data
export const recentClients = [
  {
    id: 1,
    name: "Aarav Sharma",
    initials: "AS",
    company: "Sharma Enterprises",
    email: "aarav@example.com",
    whatsappStatus: "Connected",
    onboardingStatus: "Completed",
    createdDate: "Dec 24, 2026",
  },
  {
    id: 2,
    name: "Priya Mehta",
    initials: "PM",
    company: "Mehta Fashion House",
    email: "priya@example.com",
    whatsappStatus: "Connected",
    onboardingStatus: "In Progress",
    createdDate: "Dec 23, 2026",
  },
  {
    id: 3,
    name: "Rahul Verma",
    initials: "RV",
    company: "Verma Electronics",
    email: "rahul@example.com",
    whatsappStatus: "Pending",
    onboardingStatus: "Pending",
    createdDate: "Dec 22, 2026",
  },
  {
    id: 4,
    name: "Ananya Gupta",
    initials: "AG",
    company: "Gupta Healthcare",
    email: "ananya@example.com",
    whatsappStatus: "Connected",
    onboardingStatus: "Completed",
    createdDate: "Dec 21, 2026",
  },
  {
    id: 5,
    name: "Vikram Patel",
    initials: "VP",
    company: "Patel Distributors",
    email: "vikram@example.com",
    whatsappStatus: "Disconnected",
    onboardingStatus: "In Progress",
    createdDate: "Dec 20, 2026",
  },
];