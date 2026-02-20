import { getTickets } from "@/utils/service";
import React, { FC, Suspense } from "react";
import TicketsGrid from "./tickets-grid";
import Loading from "./loading";

const TicketPage: FC = async () => {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-100 mb-2">Ticket'lar</h1>
        <p className="text-gray-400">
          Tüm ticketilarınızı kategori bazında görüntüleyin ve yönetin.
        </p>
      </div>

      <Suspense fallback={<Loading />}>
        <TicketsGrid />
      </Suspense>
    </div>
  );
};

export default TicketPage;
