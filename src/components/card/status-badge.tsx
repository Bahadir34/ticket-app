import { STATUS_COLORS } from "@/utils/constanst";
import { STATUS_CODES } from "http";
import React, { FC } from "react";

interface IProps {
  status: "Beklemede" | "Çözüldü" | "Devam Ediyor";
}

const StatusBadge: FC<IProps> = ({ status }) => {
  return (
    <div
      className={`${STATUS_COLORS[status]} line-clamp-1 whitespace-nowrap px-3 py-1 text-xs rounded-full`}
    >
      {status}
    </div>
  );
};

export default StatusBadge;
