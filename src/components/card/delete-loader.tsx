import { Loader } from "lucide-react";
import React, { FC } from "react";

const DeleteLoader: FC = () => {
  return (
    <div className="text-sm animate-spin">
      <Loader />
    </div>
  );
};

export default DeleteLoader;
