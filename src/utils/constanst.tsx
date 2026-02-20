import {
  House,
  Ticket,
  Users,
  Mail,
  ChartArea,
  Settings,
  Plus,
} from "lucide-react";

export const navItems = [
  {
    label: "Dashboard",
    href: "/",
    icon: <House />,
  },
  {
    label: "Ticket",
    href: "/tickets",
    icon: <Ticket />,
  },
  {
    label: "Yeni Ticket",
    href: "/ticket/add",
    icon: <Plus />,
  },
  {
    label: "Gelen Kutusu",
    href: "/messagebox",
    icon: <Mail />,
  },
  {
    label: "İstatistikler",
    href: "/statistics",
    icon: <ChartArea />,
  },
  {
    label: "Ayarlar",
    href: "/settings",
    icon: <Settings />,
  },
];

export const DATE_FORMATS = {
  long: {
    day: "2-digit" as const,
    month: "long" as const,
    year: "numeric" as const,
  },

  short: {
    day: "2-digit" as const,
    month: "short" as const,
    year: "numeric" as const,
  },
};

export const STATUS_COLORS = {
  Beklemede: "bg-yellow-500",
  "Devam Ediyor": "bg-blue-500",
  Çözüldü: "bg-green-500",
};

export const categories = [
  {
    value: "Yazılım Sorunu",
  },
  { value: "Donanım Sorunu" },
  { value: "Bağlantı Sorunu" },
  { value: "Diğer" },
];

export const priorities = [1, 2, 3, 4, 5] as const;

export const priority_names = {
  1: "Düşük",
  2: "Orta",
  3: "Yüksek",
  4: "Yüksek",
  5: "Kritik",
} as const;

export const status_values = ["Beklemede", "Devam Ediyor", "Çözüldü"];
