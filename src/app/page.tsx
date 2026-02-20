import DashboardValue from "@/components/charts/dashboard-value";
import DoughnutCategories from "@/components/charts/doughnut-categories";
import DoughnutStatus from "@/components/charts/doughnut-status";
import { getStatistics } from "@/utils/service";
import { BarChart3, PieChart, TrendingUp } from "lucide-react";
import { FC } from "react";

const Home: FC = async () => {
  const { analyse } = await getStatistics();
  console.log(analyse);

  return (
    <div className="p-2 md:p-6 space-y-8 ">
      <div>
        <h1 className="text-3xl font-bold text-gray-100 mb-2">Dashboard</h1>
        <p className="text-gray-400">
          Ticket yönetim sistemimizde genel durum analizi
        </p>
      </div>
      <div className="flex flex-col md:flex-row md:gap-3 max-md:gap-10 lg:w-4/6">
        <div className="  w-full h-full  ">
          <h2 className="mb-2 text-xl font-semibold">
            Kategorilere Göre Ticket'lar
          </h2>
          <div className=" bg-zinc-900 rounded-xl p-6 shadow-sm border border-zinc-700 hover:shadow-md">
            <DoughnutCategories analyse={analyse} />
          </div>
        </div>

        <div className="w-full h-full">
          <h2 className="mb-2 text-xl font-semibold">
            Durumlarına Göre Ticket'lar
          </h2>
          <div className=" bg-zinc-900 rounded-xl p-6 shadow-sm border border-zinc-700 hover:shadow-md">
            <DoughnutStatus analyse={analyse} />
          </div>
        </div>
      </div>

      <div className="mb-3 ">
        <h2 className="mb-2 text-xl font-semibold">
          Oluşturulma Zamanına Göre Ticket'lar
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-5  ">
        <DashboardValue
          icon={<TrendingUp className="text-green-500" />}
          label={"Bugün"}
          value={analyse.at(0)?.generated_today[0]?.generated_today as number}
        />
        <DashboardValue
          icon={<BarChart3 className="text-blue-500" />}
          label="Bu Hafta"
          value={
            analyse.at(0)?.generated_this_week[0]?.generated_this_week as number
          }
        />
        <DashboardValue
          icon={<PieChart className="text-purple-500" />}
          label="Bu Ay"
          value={
            analyse.at(0)?.generated_this_year[0]?.generated_this_year as number
          }
        />
      </div>
    </div>
  );
};

export default Home;
