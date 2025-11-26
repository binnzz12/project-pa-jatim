function DashboardStats() {
  const [stats, setStats] = React.useState({
    totalNews: 0,
    totalPortfolio: 0,
    totalEvents: 0
  });

  React.useEffect(() => {
    const updateStats = async () => {
      try {
        const [newsResult, portfolioResult, eventResult] = await Promise.all([
          trickleListObjects('news', 100, true),
          trickleListObjects('portfolio', 100, true),
          trickleListObjects('event', 100, true)
        ]);

        setStats({
          totalNews: newsResult.items.length,
          totalPortfolio: portfolioResult.items.length,
          totalEvents: eventResult.items.length
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    updateStats();
    const interval = setInterval(updateStats, 3000);
    return () => clearInterval(interval);
  }, []);

  const statCards = [
    { label: 'Total Berita', value: stats.totalNews, icon: 'newspaper', color: 'bg-blue-500' },
    { label: 'Total Portofolio', value: stats.totalPortfolio, icon: 'briefcase', color: 'bg-green-500' },
    { label: 'Total Jadwal', value: stats.totalEvents, icon: 'calendar', color: 'bg-purple-500' }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>
      
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`w-14 h-14 ${stat.color} rounded-lg flex items-center justify-center`}>
                <div className={`icon-${stat.icon} text-2xl text-white`}></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Selamat Datang di Admin Panel</h3>
        <p className="text-gray-600">Gunakan menu di sidebar untuk mengelola konten website.</p>
      </div>
    </div>
  );
}