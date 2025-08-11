import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import api from "../config/api.js";
import { useEffect } from "react";
import { useState } from "react";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    try {
      setIsLoading(true);
      const fetchStats = async () => {
        const response = await api.get("/api/stats");
        const { data } = response;
        setStats(data);
      };
      fetchStats();
      setIsLoading(false);
      setError(null);
    } catch (error) {
      console.error("Error fetching stats:", error);
      setIsLoading(false);
      setError(error.message);
    }
  }, []);

  const mockStats = stats;
  console.log(mockStats);
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="text-2xl font-bold animate-spin w-10 h-10 border-t-2 border-b-2 border-gray-900 rounded-full"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center text-2xl font-bold min-h-screen flex items-center justify-center">
        We have a problem: {error}
      </div>
    );
  }
  if (!stats) {
    return (
      <div className="text-center text-2xl font-bold min-h-screen flex items-center justify-center">
        No stats found
      </div>
    );
  }
  return (
    <div className="min-h-screen ">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <DashboardCard
          title="Total Étudiants"
          color="text-indigo-600"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-university-icon lucide-university"
            >
              <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
              <path d="M18 12h.01" />
              <path d="M18 16h.01" />
              <path d="M22 7a1 1 0 0 0-1-1h-2a2 2 0 0 1-1.143-.359L13.143 2.36a2 2 0 0 0-2.286-.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z" />
              <path d="M6 12h.01" />
              <path d="M6 16h.01" />
              <circle cx="12" cy="10" r="2" />
            </svg>
          }
          value={mockStats.totalStudents}
          description="+12% depuis le mois dernier"
        />
        <DashboardCard
          color="text-blue-600"
          title="Nouveaux"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-chart-bar-big-icon lucide-chart-bar-big"
            >
              <path d="M3 3v16a2 2 0 0 0 2 2h16" />
              <rect x="7" y="13" width="9" height="4" rx="1" />
              <rect x="7" y="5" width="12" height="4" rx="1" />
            </svg>
          }
          value={mockStats.dailySignups.reduce(
            (acc, curr) => acc + curr.count,
            0
          )}
          description="Cette semaine"
        />
        <DashboardCard
          color="text-green-600"
          title="BAC+5"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-chart-bar-big-icon lucide-chart-bar-big"
            >
              <path d="M3 3v16a2 2 0 0 0 2 2h16" />
              <rect x="7" y="13" width="9" height="4" rx="1" />
              <rect x="7" y="5" width="12" height="4" rx="1" />
            </svg>
          }
          value={
            mockStats.educationLevels.find((object) => object.name === "Bac5")
              ?.value
          }
          description="33% du total"
        />
        <DashboardCard
          color="text-violet-600"
          title="Développement Web"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-chart-bar-big-icon lucide-chart-bar-big"
            >
              <path d="M3 3v16a2 2 0 0 0 2 2h16" />
              <rect x="7" y="13" width="9" height="4" rx="1" />
              <rect x="7" y="5" width="12" height="4" rx="1" />
            </svg>
          }
          value={
            mockStats.studyDomains.find(
              (object) => object.name === "Développement Web"
            )?.value
          }
          description="Étudiants en informatique"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Daily Signups Line Chart */}
        <div className="bg-white rounded-lg border border-gray-100 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">
            Inscriptions Quotidiennes
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockStats.dailySignups}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="date"
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#4F46E5"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Education Levels Bar Chart */}
        <div className="bg-white rounded-lg border border-gray-100 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">
            Niveaux d'Études
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockStats.educationLevels}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="value" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg border border-gray-100 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">
          Domaines d'Études
        </h3>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockStats.studyDomains}
                cx="50%"
                cy="50%"
                innerRadius={100}
                outerRadius={140}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {mockStats.studyDomains.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

const DashboardCard = ({ title, color, icon, value, description }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-gray-500">{title}</span>
        <span className={`${color} w-6 h-6`}>
          <svg>{icon}</svg>
        </span>
      </div>
      <p className="text-3xl font-semibold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-2">{description}</p>
    </div>
  );
};
