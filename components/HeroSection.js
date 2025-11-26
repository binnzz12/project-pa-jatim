function HeroSection() {
  try {
    return (
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4" data-name="hero" data-file="components/HeroSection.js">
        <div className="text-center max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 glow-blue">
            Project Akhirat Jatim
          </h1>
          <p className="text-xl md:text-2xl text-[var(--text-light)] mb-8">
            Platform Digital Modern untuk Berita, Portofolio & Kegiatan
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a 
              href="#news" 
              className="px-8 py-3 bg-[var(--secondary-color)] text-white rounded-lg hover:bg-[var(--primary-color)] transition glow-blue"
            >
              Lihat Berita
            </a>
            <a 
              href="#portfolio" 
              className="px-8 py-3 border-2 border-[var(--secondary-color)] text-white rounded-lg hover:bg-[var(--secondary-color)] transition"
            >
              Jelajahi Portofolio
            </a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('HeroSection component error:', error);
    return null;
  }
}