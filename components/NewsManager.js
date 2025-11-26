function NewsManager() {
  const [news, setNews] = React.useState([]);
  const [showForm, setShowForm] = React.useState(false);
  const [editingNews, setEditingNews] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  const fetchNews = async () => {
    try {
      const result = await trickleListObjects('news', 100, true);
      const newsData = result.items.map(item => ({
        id: item.objectId,
        ...item.objectData
      }));
      setNews(newsData);
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchNews();
    const interval = setInterval(fetchNews, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus berita ini?')) {
      try {
        await trickleDeleteObject('news', id);
        await fetchNews();
      } catch (error) {
        console.error('Error deleting news:', error);
        alert('Gagal menghapus berita');
      }
    }
  };

  const handleEdit = (item) => {
    setEditingNews(item);
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Kelola Berita</h2>
        <button
          onClick={() => { setShowForm(true); setEditingNews(null); }}
          className="px-4 py-2 bg-[var(--secondary-color)] text-white rounded-lg hover:bg-[var(--primary-color)] transition"
        >
          Tambah Berita
        </button>
      </div>

      {showForm && (
        <NewsForm
          news={news}
          setNews={setNews}
          setShowForm={setShowForm}
          editingNews={editingNews}
          fetchNews={fetchNews}
        />
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {news.map(item => (
          <div key={item.id} className="bg-white p-4 rounded-lg shadow">
            {item.image && <img src={item.image} alt={item.title} className="w-full h-40 object-cover rounded mb-3" />}
            <span className="text-xs text-[var(--secondary-color)]">{item.category}</span>
            <h3 className="font-bold mt-1 mb-2">{item.title}</h3>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.excerpt}</p>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(item)} className="flex-1 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                Edit
              </button>
              <button onClick={() => handleDelete(item.id)} className="flex-1 px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600">
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsForm({ news, setNews, setShowForm, editingNews, fetchNews }) {
  const [formData, setFormData] = React.useState(editingNews || {
    title: '', category: 'Teknologi', excerpt: '', image: ''
  });
  const [saving, setSaving] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editingNews) {
        await trickleUpdateObject('news', editingNews.id, formData);
      } else {
        await trickleCreateObject('news', formData);
      }
      await fetchNews();
      setShowForm(false);
    } catch (error) {
      console.error('Error saving news:', error);
      alert('Gagal menyimpan berita');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <h3 className="text-xl font-bold mb-4">{editingNews ? 'Edit' : 'Tambah'} Berita</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Judul</label>
          <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Kategori</label>
          <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
            <option>Teknologi</option><option>Pendidikan</option><option>Sosial</option><option>Opini</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">URL Gambar</label>
          <input type="url" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Ringkasan</label>
          <textarea required value={formData.excerpt} onChange={(e) => setFormData({...formData, excerpt: e.target.value})} className="w-full px-3 py-2 border rounded-lg" rows="2"></textarea>
        </div>
        <div className="flex gap-2">
          <button type="submit" disabled={saving} className="px-4 py-2 bg-[var(--secondary-color)] text-white rounded-lg disabled:opacity-50">
            {saving ? 'Menyimpan...' : 'Simpan'}
          </button>
          <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-300 rounded-lg">Batal</button>
        </div>
      </form>
    </div>
  );
}