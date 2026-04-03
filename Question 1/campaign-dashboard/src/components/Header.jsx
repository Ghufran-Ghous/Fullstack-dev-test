export default function Header({ toggleTheme, isDark }) {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
        Campaign Dashboard
      </h1>

    </header>
  );
}