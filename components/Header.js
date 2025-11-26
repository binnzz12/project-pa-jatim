function Header({ onLoginClick, isAdmin, setIsAdmin }) {
  try {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const handleLogout = () => {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminEmail');
      setIsAdmin(false);
      window.location.reload();
    };

    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--primary-color)] bg-opacity-95 backdrop-blur-sm" data-name="header" data-file="components/Header.js">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="site-logo"></div>
              <span className="text-white text-xl font-bold">Project Akhirat Jatim</span>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <a href="#home" className="text-white hover:text-[var(--secondary-color)] transition">Beranda</a>
              <a href="#news" className="text-white hover:text-[var(--secondary-color)] transition">Berita</a>
              <a href="#portfolio" className="text-white hover:text-[var(--secondary-color)] transition">Portofolio</a>
              {isAdmin ? (
                <>
                  <a href="admin-dashboard.html" className="text-white hover:text-[var(--secondary-color)] transition">Dashboard</a>
                  <button onClick={handleLogout} className="text-white hover:text-[var(--secondary-color)] transition">Logout</button>
                </>
              ) : (
                <button onClick={onLoginClick} className="text-white hover:text-[var(--secondary-color)] transition">Login Admin</button>
              )}
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white text-2xl"
            >
              <div className={`icon-${mobileMenuOpen ? 'x' : 'menu'}`}></div>
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col gap-3 pb-4">
              <a href="#home" className="text-white hover:text-[var(--secondary-color)] transition">Beranda</a>
              <a href="#news" className="text-white hover:text-[var(--secondary-color)] transition">Berita</a>
              <a href="#portfolio" className="text-white hover:text-[var(--secondary-color)] transition">Portofolio</a>
              {isAdmin ? (
                <>
                  <a href="admin-dashboard.html" className="text-white hover:text-[var(--secondary-color)] transition">Dashboard</a>
                  <button onClick={handleLogout} className="text-white hover:text-[var(--secondary-color)] transition text-left">Logout</button>
                </>
              ) : (
                <button onClick={onLoginClick} className="text-white hover:text-[var(--secondary-color)] transition text-left">Login Admin</button>
              )}
            </div>
          )}
        </nav>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}
