function PortfolioPreview() {
  try {
    const [portfolios, setPortfolios] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      const fetchPortfolios = async () => {
        try {
          const result = await trickleListObjects('portfolio', 100, true);
          const portfolioData = result.items.map(item => ({
            id: item.objectId,
            ...item.objectData
          }));
          setPortfolios(portfolioData);
        } catch (error) {
          console.error('Error fetching portfolios:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchPortfolios();
      const interval = setInterval(fetchPortfolios, 5000);
      return () => clearInterval(interval);
    }, []);

    return (
      <section id="portfolio" className="py-20 px-4 bg-gradient-to-b from-transparent to-[var(--primary-color)] bg-opacity-20" data-name="portfolio-preview" data-file="components/PortfolioPreview.js">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Portofolio Kami</h2>
          
          {loading ? (
            <div className="text-center text-white py-12">
              <div className="icon-loader-2 text-4xl animate-spin inline-block mb-4"></div>
              <p>Memuat portofolio...</p>
            </div>
          ) : portfolios.length === 0 ? (
            <div className="text-center text-white py-12">
              <p>Belum ada portofolio tersedia</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {portfolios.map(item => (
              <div key={item.id} className="group relative overflow-hidden rounded-lg cursor-pointer">
                <img src={item.image} alt={item.title} className="w-full h-64 object-cover transition group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 text-sm mb-3">{item.description}</p>
                  <span className="text-[var(--secondary-color)] text-sm">{item.date}</span>
                </div>
              </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  } catch (error) {
    console.error('PortfolioPreview component error:', error);
    return null;
  }
}