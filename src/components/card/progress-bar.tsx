import React, { FC } from "react";

interface IProps {
  progress: number;
}

const ProgressBar: FC<IProps> = ({ progress }) => {
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-gray-400 mb-1">
        <span>İlerleme</span>
        <span>{progress}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div
          style={{ width: `${progress}%` }}
          className="  bg-blue-500  h-full rounded-full transition duration-500"
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
