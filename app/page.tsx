import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Express Resale Intel</h1>
          <p className="text-gray-400 text-lg">Tu centro de inteligencia de negocios</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/instagram">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-violet-500 hover:bg-gray-800 transition-all cursor-pointer group">
              <div className="text-4xl mb-4">📊</div>
              <h2 className="text-2xl font-bold mb-3 group-hover:text-violet-400 transition-colors">
                Instagram Intel
              </h2>
              <p className="text-gray-400 leading-relaxed">
                Analiza qué productos están vendiendo los revendedores latinos en Instagram.
                Detecta tendencias y oportunidades para tu negocio.
              </p>
              <div className="mt-6 flex items-center text-violet-400 font-medium">
                Abrir análisis
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </Link>

          <Link href="/hotmart">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-emerald-500 hover:bg-gray-800 transition-all cursor-pointer group">
              <div className="text-4xl mb-4">🎓</div>
              <h2 className="text-2xl font-bold mb-3 group-hover:text-emerald-400 transition-colors">
                Analizador de Mentoría
              </h2>
              <p className="text-gray-400 leading-relaxed">
                Pega la transcripción de tu mentoría en Hotmart y recibe un análisis
                estratégico aplicado a Express Resale.
              </p>
              <div className="mt-6 flex items-center text-emerald-400 font-medium">
                Abrir análisis
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <p className="text-gray-500 text-sm text-center">
            Powered by Claude AI · Express Resale · Houston, TX
          </p>
        </div>
      </div>
    </main>
  );
}
