import React from 'react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  userRole: 'STUDENT' | 'PROFESSOR';
  setUserRole: (role: 'STUDENT' | 'PROFESSOR') => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, userRole, setUserRole }) => {
  const isProfessor = userRole === 'PROFESSOR';
  
  return (
    <div className="min-h-screen bg-background text-on-surface flex font-body-base">
      {/* Sidebar Wrapper (Desktop) */}
      <aside className="hidden md:flex fixed left-0 top-0 flex-col p-6 gap-component-gap w-64 h-screen border-r border-white/10 bg-surface z-50">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-surface text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline-md text-[24px] font-bold text-on-surface leading-none mb-1">Skillora</span>
            <span className="font-label-sm text-[12px] text-outline">Educational Hub</span>
          </div>
        </div>

        {/* Main Nav Desktop */}
        <nav className="flex flex-col gap-2">
          {isProfessor ? (
            <>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 bg-surface-variant text-on-surface rounded-xl font-medium transition-all duration-200 group">
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
                <span className="font-label-sm text-[12px]">Dashboard</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-outline hover:text-on-surface hover:bg-white/5 rounded-xl transition-all duration-200 group">
                <span className="material-symbols-outlined text-[20px]">groups</span>
                <span className="font-label-sm text-[12px]">Minhas Turmas</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-outline hover:text-on-surface hover:bg-white/5 rounded-xl transition-all duration-200 group">
                <span className="material-symbols-outlined text-[20px]">person</span>
                <span className="font-label-sm text-[12px]">Alunos</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-outline hover:text-on-surface hover:bg-white/5 rounded-xl transition-all duration-200 group">
                <span className="material-symbols-outlined text-[20px]">monitoring</span>
                <span className="font-label-sm text-[12px]">Analítica</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-outline hover:text-on-surface hover:bg-white/5 rounded-xl transition-all duration-200 group">
                <span className="material-symbols-outlined text-[20px]">forum</span>
                <span className="font-label-sm text-[12px]">Chat de Mentoria</span>
              </a>
            </>
          ) : (
            <>
              <span className="font-label-sm text-[12px] text-outline px-3 mb-2">Main</span>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-outline hover:text-on-surface hover:bg-white/5 rounded-xl transition-all duration-200 group">
                <span className="material-symbols-outlined text-[20px]">dashboard</span>
                <span className="font-label-sm text-[12px]">Dashboard</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 bg-surface-variant text-on-surface rounded-xl font-medium transition-all duration-200 group">
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
                <span className="font-label-sm text-[12px]">Meus Cursos</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-outline hover:text-on-surface hover:bg-white/5 rounded-xl transition-all duration-200 group">
                <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                <span className="font-label-sm text-[12px]">Calendário de Mentorias</span>
              </a>
            </>
          )}
        </nav>

        {/* Footer Nav */}
        <div className="mt-auto flex flex-col gap-2 border-t border-white/10 pt-6">
          <button 
            onClick={() => setUserRole(isProfessor ? 'STUDENT' : 'PROFESSOR')}
            className="flex items-center gap-3 px-3 py-2.5 text-secondary hover:opacity-80 transition-opacity bg-secondary/10 rounded-xl"
          >
            <span className="material-symbols-outlined text-[20px]">swap_horiz</span>
            <span className="font-label-sm text-[12px] font-bold">Ver como {isProfessor ? 'Aluno' : 'Professor'}</span>
          </button>
          
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-outline hover:text-on-surface transition-colors mt-2">
            <span className="material-symbols-outlined text-[20px]">settings</span>
            <span className="font-label-sm text-[12px]">Settings</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-error hover:opacity-80 transition-colors">
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span className="font-label-sm text-[12px]">Logout</span>
          </a>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="ml-0 md:ml-64 flex flex-col w-full min-h-screen pb-20 md:pb-0">
        <header className="flex justify-between items-center w-full px-4 md:px-8 py-4 md:py-6 sticky top-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-white/10">
          <div className="flex flex-col">
            <h1 className="font-headline-md text-[20px] md:text-[24px] text-on-surface font-bold">
              {isProfessor ? 'Gestão de Turmas' : 'Minhas Especializações'}
            </h1>
            {isProfessor && <p className="font-label-sm text-[10px] md:text-[12px] text-outline mt-1">Bem-vindo de volta, Prof. Anderson</p>}
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <div className="relative hidden lg:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
              <input 
                type="text" 
                placeholder={isProfessor ? "Pesquisar turmas..." : "Pesquisar especializações..."}
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:outline-none focus:border-white/40 transition-all"
              />
            </div>
            <button className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 hover:bg-white/5 transition-all">
              <span className="material-symbols-outlined text-[20px] md:text-[22px] text-outline">notifications</span>
            </button>
            <div className="flex items-center gap-3 pl-3 md:pl-4 border-l border-white/10">
              <div className="hidden sm:block text-right">
                <p className="font-label-sm text-[12px] text-on-surface">{isProfessor ? 'Anderson' : 'Alex Sandro'}</p>
                <p className="text-[10px] text-outline">{isProfessor ? 'Professor Pro' : 'Student Pro'}</p>
              </div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPpD6hZwA4suXQsnwPrrMkhh41phgRIxQen-oK7LOCcpUSELsZ8Z6SZ6QjWWknNtoPUDawyDQ7PgOoPrZuPZBMUE1wgwOFcJMkra4E4mnWcDeTyRzEjDuHz-F8NwTyTMwRRq8IHMSoDSF775OWhuQKeZJArub8FghdflLj2lQD1yuJM1KSfADCdGjeytCheHZV8Lw8PRlF7mbFbTZiAzCJeZdUPKNyJpq-nOZdrcShTa9oujHaAINAIg8XCV6wFfDAg14KMqLQRzeS" 
                alt="Profile" 
                className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/20 object-cover cursor-pointer active:scale-95 transition-transform" 
                onClick={() => setUserRole(isProfessor ? 'STUDENT' : 'PROFESSOR')}
              />
            </div>
          </div>
        </header>

        {children}
      </main>

      {/* FAB - Professor Only (Hidden on Mobile, replaced by Bottom Nav) */}
      {isProfessor && (
        <div className="hidden md:flex fixed bottom-8 right-8 z-50">
          <button className="flex items-center gap-2 px-6 py-4 bg-secondary text-surface rounded-full font-bold shadow-2xl shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all">
            <span className="material-symbols-outlined">chat</span>
            <span>Mensagens (3)</span>
          </button>
        </div>
      )}

      {/* Bottom Navigation Bar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 w-full bg-surface border-t border-white/10 z-50 px-4 py-3 flex justify-between items-center pb-safe">
        {isProfessor ? (
          <>
            <a href="#" className="flex flex-col items-center gap-1 text-on-surface group">
              <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
              <span className="text-[10px] font-bold">Início</span>
            </a>
            <a href="#" className="flex flex-col items-center gap-1 text-outline hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-[24px]">groups</span>
              <span className="text-[10px]">Turmas</span>
            </a>
            <a href="#" className="flex flex-col items-center gap-1 text-outline hover:text-on-surface transition-colors relative">
              <span className="material-symbols-outlined text-[24px]">forum</span>
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-secondary rounded-full border border-surface"></span>
              <span className="text-[10px]">Chat</span>
            </a>
            <a href="#" className="flex flex-col items-center gap-1 text-outline hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-[24px]">person</span>
              <span className="text-[10px]">Perfil</span>
            </a>
          </>
        ) : (
          <>
            <a href="#" className="flex flex-col items-center gap-1 text-outline hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-[24px]">dashboard</span>
              <span className="text-[10px]">Início</span>
            </a>
            <a href="#" className="flex flex-col items-center gap-1 text-on-surface group">
              <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
              <span className="text-[10px] font-bold">Cursos</span>
            </a>
            <a href="#" className="flex flex-col items-center gap-1 text-outline hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-[24px]">calendar_today</span>
              <span className="text-[10px]">Mentorias</span>
            </a>
            <a href="#" className="flex flex-col items-center gap-1 text-outline hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-[24px]">person</span>
              <span className="text-[10px]">Perfil</span>
            </a>
          </>
        )}
      </nav>
    </div>
  );
};
