"use client";

import { deleteTicket } from "@/utils/service";
import { Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { FC } from "react";

interface IProps {
  id: string;
}

const DeleteButton: FC<IProps> = ({ id }) => {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Silmek istediğinizden emin misiniz?")) return;

    // silinen eleman ekrandan kalksin diye refresh() fonksiyonunu kullandik
    deleteTicket(id).then(() => router.refresh());
  };

  return (
    <button onClick={handleDelete} className="text-red-500 hover:text-red-700">
      <Trash />
    </button>
  );
};

export default DeleteButton;
