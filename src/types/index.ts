export type Statistics = {
  total_tickets: [
    {
      total_tickets_count: number;
    },
  ];
  continuous: [
    {
      continuous_tickets_count: number;
    },
  ];

  tickets_by_category: { _id: string; count: number }[];

  critical_tickets: Ticket[];
  critical_tickets_count: [{ critical_tickets_count: number }];
  waiting: [
    {
      Waiting_tickets_count: number;
    },
  ];
  solved: [
    {
      solved_tickets_count: number;
    },
  ];
  average_priority: [
    {
      average_priority: number;
    },
  ];
  ratio_of_solved: [
    {
      ratio_of_solved: number;
    },
  ];
  generated_today: [
    {
      generated_today: number;
    },
  ];
  generated_this_week: [
    {
      generated_this_week: number;
    },
  ];
  generated_this_month: [
    {
      generated_this_mounth: number;
    },
  ];
  generated_this_year: [
    {
      generated_this_year: number;
    },
  ];
};

export type ResponseStatistics = {
  success: boolean;
  message: string;
  analyse: Statistics[];
};

export type Ticket = {
  title: string;
  description: string;
  category: string;
  priority: number;
  progress: number;
  status: "Beklemede" | "Çözüldü" | "Devam Ediyor";
  createdAt: string;
  updatedAt: string;
  id: string;
};

export type ResponseGetOneTicket = {
  success: boolean;
  message: string;
  ticket: Ticket;
};

export type ResponseGetTickets = {
  success: boolean;
  message: string;
  tickets: Ticket[];
};

export type ResponseDeleteTicket = {
  success: boolean;
  message: string;
  deleted_ticket: Ticket;
};
