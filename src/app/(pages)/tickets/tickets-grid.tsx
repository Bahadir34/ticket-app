import TicketCard from "@/components/card";
import { getTickets, wait } from "@/utils/service";
import { FC } from "react";

const TicketsGrid: FC = async () => {
  const { tickets } = await getTickets();
  console.log(tickets);

  const data = Object.entries(
    tickets.reduce(
      (obj, item) => {
        if (!obj[item.category]) {
          obj[item.category] = [];
        }
        obj[item.category].push(item);
        return obj;
      },
      {} as Record<string, (typeof tickets)[number][]>,
    ),
  );

  return (
    <div className="space-y-8">
      {data.map((category, index) => (
        <div key={index}>
          <div className="flex items-center gap-2 mb-3">
            <h2 className="text-2xl font-semibold text-gray-100 border-l-4 border-blue-600 pl-2">
              {category[0]}
            </h2>
            <span className="text-sm text-gray-300">
              ({category[1].length} ticket)
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {category[1].map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TicketsGrid;
