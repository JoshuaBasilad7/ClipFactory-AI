export default function Sidebar() {
  const menu = [
    "Dashboard",
    "Projects",
    "Scripts",
    "Media Library",
    "Billing",
    "Settings",
  ];

  return (
    <aside className="w-64 bg-white shadow-md h-full p-6 flex flex-col">
      <h1 className="text-xl font-bold mb-8 text-red-600">ClipFactory AI</h1>
      <nav className="flex flex-col space-y-4">
        {menu.map((item) => (
          <a
            key={item}
            href="#"
            className="text-gray-700 hover:text-red-600 font-medium"
          >
            {item}
          </a>
        ))}
      </nav>
    </aside>
  );
}
