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
