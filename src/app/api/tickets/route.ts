import connectMongo from "@/utils/connect-db";
import { NextRequest as req, NextResponse as res } from "next/server";
import Ticket from "../models/ticket";

export const GET = async () => {
  try {
    await connectMongo();

    const tickets = await Ticket.find();

    return res.json({
      success: true,
      message: "Ticketlar  başarılı bir şekilde alındı.",
      tickets,
    });
  } catch (error) {
    return res.json(
      {
        success: false,
        message: "Veritabanı bağlantısı hatası.",
      },
      {
        status: 500,
      },
    );
  }
};

export const POST = async (req: req) => {
  try {
    await connectMongo();

    // istegin bodysini al
    const newTicket = await req.json();

    //veritabanina yeni ticketi kaydet
    const createdTicket = await Ticket.create(newTicket);

    return res.json(
      {
        success: true,
        message: "Ticket başarılı bir şekilde oluşturuldu.",
        ticket: createdTicket,
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    return res.json(
      {
        success: false,
        message: "Veritabanı bağlantısı hatası.",
        error: error instanceof Error && error.message,
      },
      {
        status: 500,
      },
    );
  }
};
