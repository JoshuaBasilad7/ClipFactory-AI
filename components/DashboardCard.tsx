type DashboardCardProps = {
  title: string;
  value: number;
};

export default function DashboardCard({ title, value }: DashboardCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow flex flex-col items-center justify-center">
      <p className="text-gray-500 font-medium">{title}</p>
      <h3 className="text-3xl font-bold mt-2">{value}</h3>
    </div>
  );
}
