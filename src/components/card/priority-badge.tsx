import { Flame } from "lucide-react";
import React, { FC } from "react";

interface IProps {
  priority: number;
}

const PriorityBadge: FC<IProps> = ({ priority }) => {
  return (
    <div className="flex items-center">
      {Array.from({ length: 5 }).map((item, index) => (
        <Flame
          key={index}
          className={`text-sm ${index < priority && "text-red-400"}`}
        />
      ))}
    </div>
  );
};

export default PriorityBadge;
