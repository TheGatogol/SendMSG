import { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center transition-all duration-500 ${
        darkMode ? "bg-[#1a1a1a] text-white" : "bg-[#f5f5f5] text-[#232323]"
      }`}
    >
      {/* HEADER */}
      <header className="w-full max-w-5xl flex justify-between items-center p-6">
        <h1 className="text-2xl font-extrabold tracking-tight">
          <span className="text-[#007BFF]">Vaiston</span> <span>Studio</span>
        </h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-[#007BFF] hover:bg-[#0066cc] text-white px-4 py-2 rounded-lg transition-all"
        >
          {darkMode ? "☀️ Modo Claro" : "🌙 Modo Oscuro"}
        </button>
      </header>

      {/* HERO */}
      <main className="flex flex-col items-center text-center mt-20 px-4">
        <h2 className="text-5xl font-bold mb-6">
          Bienvenido a tu espacio <span className="text-[#00C896]">IA + Creativo</span>
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mb-10">
          Crea, prueba, analiza y lanza tus ideas más ambiciosas desde un solo lugar.  
          Usa la IA como tu copiloto y lleva tu flujo de trabajo a otro nivel.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-[#007BFF] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#0066cc] transition">
            Explorar proyectos
          </button>
          <button className="border border-[#00C896] text-[#00C896] px-6 py-3 rounded-xl font-semibold hover:bg-[#00C896] hover:text-white transition">
            Aprender más
          </button>
        </div>
      </main>

      {/* FEATURES */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-24 mb-16 w-full max-w-5xl px-6">
        <div className="p-6 rounded-2xl shadow-lg bg-white dark:bg-[#2a2a2a] border border-gray-100 dark:border-gray-700 hover:-translate-y-1 transition-transform">
          <h3 className="text-xl font-bold mb-3 text-[#007BFF]">Automatización</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Acelera tus procesos con inteligencia artificial y flujos inteligentes adaptados a tu estilo de trabajo.
          </p>
        </div>
        <div className="p-6 rounded-2xl shadow-lg bg-white dark:bg-[#2a2a2a] border border-gray-100 dark:border-gray-700 hover:-translate-y-1 transition-transform">
          <h3 className="text-xl font-bold mb-3 text-[#00C896]">Análisis Predictivo</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Obtén insights en tiempo real para mejorar tus decisiones y anticiparte a lo que viene.
          </p>
        </div>
        <div className="p-6 rounded-2xl shadow-lg bg-white dark:bg-[#2a2a2a] border border-gray-100 dark:border-gray-700 hover:-translate-y-1 transition-transform">
          <h3 className="text-xl font-bold mb-3 text-[#007BFF]">Diseño Inteligente</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Crea interfaces modernas y funcionales sin perder la identidad visual de tu marca.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full max-w-5xl text-center py-6 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
        © {new Date().getFullYear()} Vaiston Studio — Hecho con ❤️ y código limpio
      </footer>
    </div>
  );
}

export default App;