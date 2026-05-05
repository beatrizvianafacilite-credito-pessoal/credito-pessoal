import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white dark:bg-navy-900">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-cielo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 mx-auto max-w-7xl md:px-12">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-900 to-cielo-500 flex items-center justify-center shadow-lg shadow-cielo-500/20">
            <span className="text-white font-bold text-xl">F</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-navy-900 dark:text-white uppercase">
            Grupo <span className="text-cielo-500">Facilite</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {["Serviços", "Simulador", "Sobre Nós", "Contato"].map((item) => (
            <a key={item} href="#" className="text-sm font-semibold text-navy-700 dark:text-slate-400 hover:text-cielo-500 transition-colors">
              {item}
            </a>
          ))}
        </div>

        <button className="px-6 py-2.5 text-sm font-bold text-white transition-all rounded-full bg-navy-900 hover:bg-navy-800 shadow-md">
          Área do Cliente
        </button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center px-6 pt-20 pb-32 mx-auto max-w-7xl md:px-12 md:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="flex flex-col gap-8 text-center lg:text-left">
            <div className="inline-flex items-center self-center lg:self-start px-4 py-1.5 rounded-full bg-cielo-500/10 border border-cielo-500/20">
              <span className="text-xs font-bold tracking-wider text-cielo-600 uppercase">
                Instituição Financeira Digital
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight text-navy-900 dark:text-white">
              Crédito inteligente para <span className="text-cielo-500">seus planos</span> decolarem.
            </h1>

            <p className="max-w-xl mx-auto lg:mx-0 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Soluções financeiras personalizadas com taxas institucionais, sem burocracia e com aprovação em tempo real. Transforme seu amanhã hoje mesmo.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white transition-all rounded-2xl bg-cielo-500 hover:bg-cielo-600 shadow-xl shadow-cielo-500/25 hover:scale-[1.02] active:scale-[0.98]">
                Simular Empréstimo
              </button>
              <button className="w-full sm:w-auto px-8 py-4 text-base font-bold text-navy-900 dark:text-white transition-all rounded-2xl border-2 border-navy-900/10 dark:border-white/10 hover:bg-navy-900/5 dark:hover:bg-white/5">
                Ver Condições
              </button>
            </div>

            <div className="flex items-center gap-6 justify-center lg:justify-start pt-4">
               <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                  ))}
               </div>
               <p className="text-sm font-medium text-slate-500">
                  <span className="text-navy-900 dark:text-white font-bold">+12k clientes</span> satisfeitos
               </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-cielo-500/20 to-transparent blur-[80px] rounded-full" />
            <div className="relative glass-dark p-8 rounded-[40px] shadow-2xl border border-white/10">
              {/* Fake Dashboard UI Snippet */}
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm font-medium">Limite Pré-Aprovado</span>
                  <span className="text-emerald-500 text-xs font-bold px-2 py-1 bg-emerald-500/10 rounded-lg">ATIVO</span>
                </div>
                <div className="text-4xl font-black text-white">R$ 45.000,00</div>
                
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[75%] bg-cielo-500 shadow-[0_0_15px_rgba(2,132,199,0.5)]" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-1">Taxa</div>
                    <div className="text-white font-bold text-lg">1.48% am</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-1">Parcelas</div>
                    <div className="text-white font-bold text-lg">Até 48x</div>
                  </div>
                </div>

                <div className="mt-2 py-3 rounded-xl bg-cielo-500 flex items-center justify-center gap-2">
                  <span className="text-white font-bold text-sm">Contratar via Pix</span>
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
