import React, { FC } from "react";
import { getStatistics, wait } from "../../utils/service";

const Statistics: FC = async () => {
  const { analyse } = await getStatistics();
  console.log(analyse);

  return (
    <div className="py-4 grid grid-cols-2 md:grid-cols-4 gap-4 px-6 bg-zinc-900 border-b border-zinc-600">
      <div className="bg-blue-900/30 text-blue-400 p-3 rounded-lg">
        <div className="text-2xl font-bold">
          {analyse[0].continuous[0].continuous_tickets_count}
        </div>
        <div className="text-xs text-blue-400/70">Aktif Ticket</div>
      </div>

      <div className="bg-green-900/30 text-green-400 p-3 rounded-lg">
        <div className="text-2xl font-bold">
          {analyse[0].solved[0].solved_tickets_count}
        </div>
        <div className="text-xs text-green-400/70">Çözüldü</div>
      </div>

      <div className="bg-yellow-900/30 text-yellow-400 p-3 rounded-lg">
        <div className="text-2xl font-bold">
          {" "}
          {analyse[0].waiting[0].Waiting_tickets_count}
        </div>
        <div className="text-xs text-yellow-400/70">Beklemede</div>
      </div>

      <div className="bg-purple-900/30 text-purple-400 p-3 rounded-lg">
        <div className="text-2xl font-bold">
          {" "}
          {analyse[0].average_priority[0].average_priority}
        </div>
        <div className="text-xs text-purple-400/70">Ortalama Öncelik</div>
      </div>
    </div>
  );
};

export default Statistics;
