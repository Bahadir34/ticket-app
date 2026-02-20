import React, { FC } from "react";

const AnalyseLoader: FC = () => {
  return (
    <div className="py-4 grid grid-cols-2 md:grid-cols-4 gap-4 px-6 bg-zinc-900 border-b border-zinc-600">
      <div className="bg-blue-900/30 text-blue-400 p-3 rounded-lg  h-[72px]">
        <div className="text-2xl font-bold animate-pulse">**********</div>
        <div className="text-xs text-blue-400/70 animate-pulse">
          Aktif Ticket
        </div>
      </div>

      <div className="bg-green-900/30 text-green-400 p-3 rounded-lg  h-[72px]">
        <div className="text-2xl font-bold animate-pulse">**********</div>
        <div className="text-xs text-green-400/70 animate-pulse">Çözüldü</div>
      </div>

      <div className="bg-yellow-900/30 text-yellow-400 p-3 rounded-lg  h-[72px]">
        <div className="text-2xl font-bold animate-pulse">**********</div>
        <div className="text-xs text-yellow-400/70 animate-pulse">
          Beklemede
        </div>
      </div>

      <div className="bg-purple-900/30 text-purple-400 p-3 rounded-lg  h-[72px]">
        <div className="text-2xl font-bold animate-pulse">**********</div>
        <div className="text-xs text-purple-400/70 animate-pulse">
          Ortalama Öncelik
        </div>
      </div>
    </div>
  );
};

export default AnalyseLoader;
