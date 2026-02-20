import Form from "@/components/form";
import { ResponseGetOneTicket, Ticket } from "@/types";
import { getTicket } from "@/utils/service";
import React, { FC } from "react";

interface IPorps {
  params: {
    mode: string;
  };
}

const TicketPage: FC<IPorps> = async ({ params }) => {
  const { mode } = await params;

  const isEditMode = mode !== "add" ? true : false;
  let data: ResponseGetOneTicket | null = null;
  if (isEditMode) data = await getTicket(mode);
  return (
    <div className="p-3">
      <h1 className="font-bold text-2xl text-zinc-500">
        {isEditMode ? "Ticket'ı Güncelle" : "Ticket Oluştur"}
      </h1>

      <Form isEditMode={isEditMode} editItem={data?.ticket} />
    </div>
  );
};

export default TicketPage;
