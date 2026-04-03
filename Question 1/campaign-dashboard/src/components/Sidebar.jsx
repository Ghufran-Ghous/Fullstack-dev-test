export default function Sidebar() {
  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r dark:border-gray-700 p-6 hidden md:flex flex-col">
      <h2 className="text-lg font-semibold mb-6">Ad Agency</h2>

      <ul className="space-y-4 text-sm">
        <li className="hover:text-blue-600 cursor-pointer transition">
          Dashboard
        </li>
        <li className="hover:text-blue-600 cursor-pointer transition">
          Clients
        </li>
        <li className="hover:text-blue-600 cursor-pointer transition">
          Campaigns
        </li>
        <li className="hover:text-blue-600 cursor-pointer transition">
          Settings
        </li>
      </ul>
    </aside>
  );
}
