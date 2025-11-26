function NewsPreview() {
  try {
    const [activeCategory, setActiveCategory] = React.useState('Semua');
    const [news, setNews] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    const categories = ['Semua', 'Teknologi', 'Pendidikan', 'Sosial', 'Opini'];

    React.useEffect(() => {
      const fetchNews = async () => {
        try {
          const result = await trickleListObjects('news', 100, true);
          const newsData = result.items.map(item => ({
            id: item.objectId,
            ...item.objectData,
            date: item.createdAt.split('T')[0]
          }));
          setNews(newsData);
        } catch (error) {
          console.error('Error fetching news:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchNews();
      const interval = setInterval(fetchNews, 5000);
      return () => clearInterval(interval);
    }, []);

    const filteredNews = activeCategory === 'Semua' 
      ? news 
      : news.filter(item => item.category === activeCategory);

    return (
      <section id="news" className="py-20 px-4" data-name="news-preview" data-file="components/NewsPreview.js">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Berita Terbaru</h2>
          
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-lg transition ${
                  activeCategory === cat 
                    ? 'bg-[var(--secondary-color)] text-white glow-blue' 
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center text-white py-12">
              <div className="icon-loader-2 text-4xl animate-spin inline-block mb-4"></div>
              <p>Memuat berita...</p>
            </div>
          ) : filteredNews.length === 0 ? (
            <div className="text-center text-white py-12">
              <p>Belum ada berita tersedia</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {filteredNews.map(item => (
              <div key={item.id} className="bg-[var(--primary-color)] bg-opacity-50 backdrop-blur-sm rounded-lg overflow-hidden hover:scale-105 transition">
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <span className="text-[var(--secondary-color)] text-sm">{item.category}</span>
                  <h3 className="text-xl font-bold text-white mt-2 mb-3">{item.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{item.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">{item.date}</span>
                    <a href="#" className="text-[var(--secondary-color)] hover:underline text-sm">Baca Selengkapnya</a>
                  </div>
                </div>
              </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  } catch (error) {
    console.error('NewsPreview component error:', error);
    return null;
  }
}