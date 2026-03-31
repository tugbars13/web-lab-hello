export default function Hero() {
  return (
    <section 
      id="hero" 
      className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 py-20"
    >
      {/* Üst Küçük Başlık */}
      <span className="text-blue-600 dark:text-blue-400 font-medium tracking-wide uppercase text-sm mb-4 block">
        Merhaba, ben
      </span>

      {/* Ana İsim Başlığı */}
      <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6">
        Ad Soyad
      </h1>

      {/* Unvan / Alt Başlık */}
      <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl">
        Frontend Developer | <span className="text-blue-600">React & TypeScript</span>
      </p>

      {/* Buton Grubu */}
      <div className="flex flex-col sm:flex-row gap-4">
        <a 
          href="#projects"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/20"
        >
          Projelerimi Gör
        </a>
        
        <a 
          href="#contact"
          className="border border-blue-600 text-blue-600 dark:text-blue-400 px-8 py-3 rounded-lg font-medium hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors"
        >
          İletişime Geç
        </a>
      </div>
    </section>
  );
}