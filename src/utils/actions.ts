"use server";

import Ticket from "@/app/api/models/ticket";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { updateTicket } from "./service";

export async function createTicketAction(formData: FormData) {
  console.log(formData);
  const data = {
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category"),
    priority: Number(formData.get("priority")),
    progress: Number(formData.get("progress")),
    status: formData.get("status"),
  };

  console.log(data);

  const newTicket = await Ticket.create(data);

  // static sayfalari yeniden olustur
  revalidatePath("/");
  revalidatePath("/tickets");
  revalidatePath(`/ticket/${newTicket._id.toString()}`);

  // biletler sayfasina yonlendir.
  redirect("/tickets");
}

export async function updateTicketAction(formData: FormData) {
  const id = formData.get("id") as string;
  formData.delete("id");

  const data = {
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category"),
    priority: Number(formData.get("priority")),
    progress: Number(formData.get("progress")),
    status: formData.get("status"),
  };

  try {
    const res = await updateTicket(id, data);
    if (!res.success) {
      throw new Error(res.message);
    }
    revalidatePath("/");
    revalidatePath("/tickets");
    revalidatePath(`/ticket/${id}`);
    redirect("/tickets");
  } catch (error) {
    console.log(error);
  }
  redirect("/tickets");
}
