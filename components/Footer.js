function Footer() {
  try {
    return (
      <footer className="bg-[var(--primary-color)] bg-opacity-95 text-white py-12 px-4" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Project Akhirat Jatim</h3>
              <p className="text-gray-300">Platform digital modern untuk berita, portofolio, dan informasi kegiatan.</p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">Navigasi</h3>
              <div className="flex flex-col gap-2">
                <a href="#home" className="text-gray-300 hover:text-white transition">Beranda</a>
                <a href="#news" className="text-gray-300 hover:text-white transition">Berita</a>
                <a href="#portfolio" className="text-gray-300 hover:text-white transition">Portofolio</a>
                <a href="#about" className="text-gray-300 hover:text-white transition">Tentang</a>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">Hubungi Kami</h3>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-[var(--secondary-color)] rounded-full flex items-center justify-center hover:bg-white hover:text-[var(--primary-color)] transition">
                  <div className="icon-facebook text-lg"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-[var(--secondary-color)] rounded-full flex items-center justify-center hover:bg-white hover:text-[var(--primary-color)] transition">
                  <div className="icon-twitter text-lg"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-[var(--secondary-color)] rounded-full flex items-center justify-center hover:bg-white hover:text-[var(--primary-color)] transition">
                  <div className="icon-instagram text-lg"></div>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-600 pt-6 text-center text-gray-400">
            <p>&copy; 2025 Project Akhirat Jatim. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}