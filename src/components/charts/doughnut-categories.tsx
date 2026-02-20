"use client";

import React, { FC } from "react";
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js/auto";
import { Doughnut as DoughnutChart } from "react-chartjs-2";
import { Statistics } from "@/types";
import { categories } from "@/utils/constanst";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props {
  analyse: Statistics[];
}
const DoughnutCategories: FC<Props> = ({ analyse }) => {
  const labels = Object.values(Object.entries(analyse[0])[1][1]).map(
    (item) => item._id,
  );
  const values = Object.values(Object.entries(analyse[0])[1][1]).map(
    (item) => item.count,
  );

  const data = {
    labels,
    datasets: [
      {
        label: "# of Votes",
        data: values,
        backgroundColor: [
          "rgba(255, 99, 132, 0.2)",
          "rgba(54, 162, 235, 0.2)",
          "rgba(255, 206, 86, 0.2)",
          "rgba(75, 192, 192, 0.2)",
          "rgba(153, 102, 255, 0.2)",
          "rgba(255, 159, 64, 0.2)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return <DoughnutChart data={data} className="w-full h-full" />;
};

export default DoughnutCategories;
