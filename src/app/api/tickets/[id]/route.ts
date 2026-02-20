import connectMongo from "@/utils/connect-db";
import { NextRequest, NextResponse as res } from "next/server";
import Ticket from "../../models/ticket";
import { ResponseDeleteTicket } from "@/types";

export const GET = async (
  req: NextRequest,
  { params }: { params: { id: string } },
) => {
  try {
    await connectMongo();
    const { id } = await params;
    const foundTicket = await Ticket.findById(id);

    if (!foundTicket) {
      return res.json(
        {
          success: false,
          message: "Ticket bulunamadı.",
        },
        {
          status: 404,
        },
      );
    }

    return res.json({
      success: true,
      message: "Ticket bulundu.",
      ticket: foundTicket,
    });
  } catch (err) {
    return res.json({
      success: false,
      message: "Ticket bulunurken bir hata oldu.",
      error: err instanceof Error && err.message,
    });
  }
};

export const DELETE = async (
  req: NextRequest,
  { params }: { params: { id: string } },
): Promise<res<ResponseDeleteTicket | { success: false; message: string }>> => {
  try {
    const { id } = await params;
    const deletedTicket = await Ticket.findByIdAndDelete(id);

    return res.json(
      {
        success: true,
        message: "Ticket silindi.",
        deleted_ticket: deletedTicket,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    return res.json(
      {
        success: false,
        message: "Ticket silinirken hata oluştu",
      },
      {
        status: 400,
      },
    );
  }
};

export const PUT = async (
  req: NextRequest,
  { params }: { params: { id: string } },
) => {
  try {
    await connectMongo();
    const { id } = await params;
    const body = await req.json();

    const updatedTicket = await Ticket.findByIdAndUpdate(id, body, {
      returnDocument: "after",
    });

    if (!updatedTicket) {
      return res.json(
        {
          success: false,
          message: "Ticket güncellenirken bir sorun oluştu.",
        },
        {
          status: 404,
        },
      );
    }

    return res.json({
      success: true,
      message: "Ticket başarılı bir şekilde güncellendi.",
      updated_ticket: updatedTicket,
    });
  } catch (error) {
    return res.json({
      success: false,
      message: "Ticket güncellerken bir hata oluştu.",
    });
  }
};
