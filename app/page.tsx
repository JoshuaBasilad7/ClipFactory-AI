import DashboardCard from "@/components/DashboardCard";

export default function Dashboard() {
  const cards = [
    { title: "Credits Remaining", value: 12 },
    { title: "Projects", value: 5 },
    { title: "Videos Created", value: 20 },
    { title: "Render Queue", value: 2 },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => (
        <DashboardCard key={card.title} title={card.title} value={card.value} />
      ))}
    </div>
  );
}
