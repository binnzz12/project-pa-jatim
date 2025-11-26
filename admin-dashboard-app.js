function AdminDashboard() {
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      window.location.href = 'admin-login.html';
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      
      <div className="lg:ml-64">
        <AdminHeader setSidebarOpen={setSidebarOpen} />
        
        <main className="p-6">
          {activeTab === 'dashboard' && <DashboardStats />}
          {activeTab === 'news' && <NewsManager />}
          {activeTab === 'portfolio' && <PortfolioManager />}
          {activeTab === 'events' && <EventManager />}
        </main>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminDashboard />);