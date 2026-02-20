import { TrendingUp } from "lucide-react";
import React, { FC, ReactNode } from "react";

interface Props {
  label: string;
  value: number;
  icon: ReactNode;
}

const DashboardValue: FC<Props> = ({ label, value, icon }) => {
  return (
    <div className="bg-zinc-900 rounded-xl shadow-sm border  border-zinc-700   hover:shadow-md transition group p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">{icon}</div>
        <h3 className="text-sm text-gray-400">{label}</h3>
      </div>
      <div className="text-3xl font-bold text-gray-100 mb-1">{value || 0}</div>
    </div>
  );
};

export default DashboardValue;
