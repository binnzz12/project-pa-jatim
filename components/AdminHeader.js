function AdminHeader({ setSidebarOpen }) {
  const adminEmail = localStorage.getItem('adminEmail') || 'Admin';

  return (
    <header className="bg-white shadow-sm p-4 flex items-center justify-between">
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden text-2xl text-gray-600"
      >
        <div className="icon-menu"></div>
      </button>

      <div className="flex-1"></div>

      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-gray-800">Developer</p>
          <p className="text-xs text-gray-500">{adminEmail}</p>
        </div>
        <div className="w-10 h-10 bg-[var(--secondary-color)] rounded-full flex items-center justify-center">
          <div className="icon-user text-white text-lg"></div>
        </div>
      </div>
    </header>
  );
}