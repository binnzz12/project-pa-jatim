function AdminSidebar({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
    { id: 'news', label: 'Kelola Berita', icon: 'newspaper' },
    { id: 'portfolio', label: 'Kelola Portofolio', icon: 'briefcase' },
    { id: 'events', label: 'Kelola Jadwal', icon: 'calendar' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminEmail');
    window.location.href = 'admin-login.html';
  };

  return (
    <>
      <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`} onClick={() => setSidebarOpen(false)}></div>
      
      <aside className={`fixed left-0 top-0 h-full w-64 bg-[var(--primary-color)] text-white z-50 transform transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-6 border-b border-white border-opacity-20">
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <p className="text-sm text-gray-300 mt-1">Project Akhirat Jatim</p>
        </div>

        <nav className="p-4">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${activeTab === item.id ? 'bg-[var(--secondary-color)]' : 'hover:bg-white hover:bg-opacity-10'}`}
            >
              <div className={`icon-${item.icon} text-xl`}></div>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white border-opacity-20">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600 transition"
          >
            <div className="icon-log-out text-xl"></div>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}