function EventManager() {
  const [events, setEvents] = React.useState([]);
  const [showForm, setShowForm] = React.useState(false);
  const [editingEvent, setEditingEvent] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  const fetchEvents = async () => {
    try {
      const result = await trickleListObjects('event', 100, true);
      const eventData = result.items.map(item => ({
        id: item.objectId,
        ...item.objectData
      }));
      setEvents(eventData);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchEvents();
    const interval = setInterval(fetchEvents, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus jadwal ini?')) {
      try {
        await trickleDeleteObject('event', id);
        await fetchEvents();
      } catch (error) {
        console.error('Error deleting event:', error);
        alert('Gagal menghapus jadwal');
      }
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingEvent) {
        await trickleUpdateObject('event', editingEvent.id, formData);
      } else {
        await trickleCreateObject('event', formData);
      }
      await fetchEvents();
      setShowForm(false);
      setEditingEvent(null);
    } catch (error) {
      console.error('Error saving event:', error);
      alert('Gagal menyimpan jadwal');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Kelola Jadwal Kegiatan</h2>
        <button
          onClick={() => { setShowForm(true); setEditingEvent(null); }}
          className="px-4 py-2 bg-[var(--secondary-color)] text-white rounded-lg hover:bg-[var(--primary-color)] transition"
        >
          Tambah Jadwal
        </button>
      </div>

      {showForm && (
        <EventForm
          editingEvent={editingEvent}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="space-y-4">
        {events.map(event => (
          <div key={event.id} className="bg-white p-4 rounded-lg shadow flex items-start gap-4">
            <div className="w-16 h-16 bg-[var(--secondary-color)] rounded-lg flex flex-col items-center justify-center text-white flex-shrink-0">
              <div className="text-xs">{new Date(event.date).toLocaleDateString('id', {month: 'short'})}</div>
              <div className="text-2xl font-bold">{new Date(event.date).getDate()}</div>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1">{event.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{event.description}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <div className="icon-clock text-base"></div>
                  <span>{event.time}</span>
                </div>
                {event.location && (
                  <div className="flex items-center gap-1">
                    <div className="icon-map-pin text-base"></div>
                    <span>{event.location}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setEditingEvent(event); setShowForm(true); }} className="px-3 py-1 bg-blue-500 text-white text-sm rounded">Edit</button>
              <button onClick={() => handleDelete(event.id)} className="px-3 py-1 bg-red-500 text-white text-sm rounded">Hapus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EventForm({ editingEvent, onSubmit, onCancel }) {
  const [formData, setFormData] = React.useState(editingEvent || {
    title: '', description: '', date: '', time: '', location: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <h3 className="text-xl font-bold mb-4">{editingEvent ? 'Edit' : 'Tambah'} Jadwal</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nama Kegiatan</label>
          <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Deskripsi</label>
          <textarea required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 border rounded-lg" rows="2"></textarea>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Tanggal</label>
            <input type="date" required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Jam</label>
            <input type="time" required value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Lokasi</label>
          <input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-[var(--secondary-color)] text-white rounded-lg">Simpan</button>
          <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-300 rounded-lg">Batal</button>
        </div>
      </form>
    </div>
  );
}
