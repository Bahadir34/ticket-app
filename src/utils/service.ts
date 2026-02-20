import {
  ResponseDeleteTicket,
  ResponseGetOneTicket,
  ResponseGetTickets,
  ResponseStatistics,
  Ticket,
} from "@/types";

const BASE_URL = process.env.BASE_URL || "";

export const wait = async (ms: number = 2000) => {
  return await new Promise((resolve, reject) => setTimeout(resolve, ms));
};

export const getStatistics = async (): Promise<ResponseStatistics> => {
  const res = await fetch(`${BASE_URL}/api/statistics`, {
    cache: "no-store", // cache den kullanmaz
  });

  return res.json();
};

export const getTickets = async (): Promise<ResponseGetTickets> => {
  const res = await fetch(`${BASE_URL}/api/tickets`, {
    cache: "no-store",
  });
  return res.json();
};

export const deleteTicket = async (
  id: string,
): Promise<ResponseDeleteTicket> => {
  const res = await fetch(`${BASE_URL}/api/tickets/${id}`, {
    method: "DELETE",
  });
  return res.json();
};

export const getTicket = async (id: string): Promise<ResponseGetOneTicket> => {
  const res = await fetch(`${BASE_URL}/api/tickets/${id}`, {
    cache: "no-store",
  });
  return res.json();
};

export const updateTicket = async (
  id: string,
  data: any,
): Promise<ResponseGetOneTicket> => {
  const res = await fetch(`${BASE_URL}/api/tickets/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.json();
};
