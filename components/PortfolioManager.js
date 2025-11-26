function PortfolioManager() {
  const [portfolios, setPortfolios] = React.useState([]);
  const [showForm, setShowForm] = React.useState(false);
  const [editingItem, setEditingItem] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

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

  React.useEffect(() => {
    fetchPortfolios();
    const interval = setInterval(fetchPortfolios, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus portofolio ini?')) {
      try {
        await trickleDeleteObject('portfolio', id);
        await fetchPortfolios();
      } catch (error) {
        console.error('Error deleting portfolio:', error);
        alert('Gagal menghapus portofolio');
      }
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingItem) {
        await trickleUpdateObject('portfolio', editingItem.id, formData);
      } else {
        await trickleCreateObject('portfolio', formData);
      }
      await fetchPortfolios();
      setShowForm(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving portfolio:', error);
      alert('Gagal menyimpan portofolio');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Kelola Portofolio</h2>
        <button
          onClick={() => { setShowForm(true); setEditingItem(null); }}
          className="px-4 py-2 bg-[var(--secondary-color)] text-white rounded-lg hover:bg-[var(--primary-color)] transition"
        >
          Tambah Portofolio
        </button>
      </div>

      {showForm && (
        <PortfolioForm
          editingItem={editingItem}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {portfolios.map(item => (
          <div key={item.id} className="bg-white rounded-lg shadow overflow-hidden">
            {item.image && <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />}
            <div className="p-4">
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{item.description}</p>
              <div className="flex gap-2">
                <button onClick={() => { setEditingItem(item); setShowForm(true); }} className="flex-1 px-3 py-1 bg-blue-500 text-white text-sm rounded">Edit</button>
                <button onClick={() => handleDelete(item.id)} className="flex-1 px-3 py-1 bg-red-500 text-white text-sm rounded">Hapus</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioForm({ editingItem, onSubmit, onCancel }) {
  const [formData, setFormData] = React.useState(editingItem || {
    title: '', description: '', image: '', date: new Date().toISOString().split('T')[0].slice(0, 7)
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <h3 className="text-xl font-bold mb-4">{editingItem ? 'Edit' : 'Tambah'} Portofolio</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Judul Proyek</label>
          <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Deskripsi</label>
          <textarea required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 border rounded-lg" rows="3"></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">URL Gambar</label>
          <input type="url" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Tanggal (Bulan-Tahun)</label>
          <input type="month" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-[var(--secondary-color)] text-white rounded-lg">Simpan</button>
          <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-300 rounded-lg">Batal</button>
        </div>
      </form>
    </div>
  );
}