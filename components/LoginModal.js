function LoginModal({ onClose, onLoginSuccess }) {
  try {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      setError('');
      setLoading(true);

      setTimeout(() => {
        if (email === 'project.akhirat@gmail.com' && password === 'projectakhirat112') {
          localStorage.setItem('adminToken', 'admin_logged_in');
          localStorage.setItem('adminEmail', email);
          onLoginSuccess();
        } else {
          setError('Email atau password salah');
          setLoading(false);
        }
      }, 500);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" data-name="login-modal" data-file="components/LoginModal.js">
        <div className="absolute inset-0 bg-black bg-opacity-70" onClick={onClose}></div>
        
        <div className="relative bg-[var(--primary-color)] bg-opacity-95 backdrop-blur-sm p-8 rounded-lg shadow-2xl w-full max-w-md">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:text-gray-300"
          >
            <div className="icon-x text-2xl"></div>
          </button>

          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-[var(--secondary-color)] rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="icon-shield-check text-3xl text-white"></div>
            </div>
            <h2 className="text-2xl font-bold text-white">Login Admin</h2>
            <p className="text-gray-300 text-sm mt-1">Project Akhirat Jatim</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-white mb-2 text-sm">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--secondary-color)]"
                placeholder="project.akhirat@gmail.com"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-white mb-2 text-sm">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--secondary-color)]"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-200 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[var(--secondary-color)] text-white rounded-lg font-semibold hover:bg-opacity-90 transition disabled:opacity-50"
            >
              {loading ? 'Masuk...' : 'Masuk'}
            </button>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoginModal component error:', error);
    return null;
  }
}