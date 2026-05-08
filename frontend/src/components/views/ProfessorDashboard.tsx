import React from 'react';
import { motion } from 'framer-motion';

export const ProfessorDashboard: React.FC = () => {
  return (
    <section className="p-4 md:p-8 pb-8 md:pb-32">
      {/* Filter Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide snap-x">
          <button className="px-4 py-2 bg-white text-surface rounded-lg font-label-sm text-[12px] font-semibold hover:opacity-90 transition-all whitespace-nowrap snap-start">Todas as Turmas</button>
          <button className="px-4 py-2 border border-white/10 rounded-lg font-label-sm text-[12px] hover:bg-white/5 transition-all whitespace-nowrap snap-start">Ativas</button>
          <button className="px-4 py-2 border border-white/10 rounded-lg font-label-sm text-[12px] hover:bg-white/5 transition-all whitespace-nowrap snap-start">Concluídas</button>
        </div>
        <button className="flex items-center justify-center gap-2 px-6 py-2 bg-white text-surface rounded-lg font-label-sm text-[12px] font-bold transition-transform active:scale-95 shadow-lg shadow-white/5 w-full md:w-auto">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Nova Turma
        </button>
      </div>

      {/* Bento Grid Cohorts */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {/* Cohort Card 1 */}
        <motion.article 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
          className="glass-panel rounded-2xl md:rounded-3xl overflow-hidden card-hover transition-all duration-300 flex flex-col group"
        >
          <div className="relative h-32 md:h-56 w-full overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZmnwXg7QOc7r0pnFlKsHZRZWsj070fnbY6t19qpk-d4j-nChOkb-0SD9PoRJ6COu8UyYDrCePtYpGI7fZI1kys8uRDlYvLNIQff64lZtST-IkvR12og7il2T0lxLQ7jbu9bFXHwARD0SVcBEkqvLD6eIHAn_evjJqftCEdcycbLs7sf29-0SXykk1yUcL5n790SWbObFG-kAdVL85YnN3d0Orqifer91g0Fjb8kwu6m4St976JzRF_rVDXWVJMUHvcSAKb94VWzmS"
              alt="Elite 2026"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-secondary text-surface px-2 md:px-3 py-1 rounded-full text-[9px] md:text-[10px] font-bold tracking-wider flex items-center gap-1 uppercase">
              <span className="w-1.5 h-1.5 bg-surface rounded-full animate-pulse"></span>
              Em Andamento
            </div>
          </div>
          <div className="p-4 md:p-6 flex flex-col flex-grow">
            <h3 className="font-headline-md text-[18px] md:text-[20px] font-bold text-white mb-2">Elite 2026 - Implantologia</h3>
            <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-6">
              <div className="flex items-center gap-1.5 text-outline">
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">groups</span>
                <span className="font-label-sm text-[11px] md:text-[12px]">45 Alunos Ativos</span>
              </div>
              <div className="flex items-center gap-1.5 text-outline">
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">schedule</span>
                <span className="font-label-sm text-[11px] md:text-[12px]">Aula em 15min</span>
              </div>
            </div>
            <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
              <button className="flex items-center justify-center gap-2 py-2.5 md:py-3 bg-[#10b981] text-white rounded-xl font-bold text-xs md:text-sm transition-all hover:brightness-110 active:scale-95 shadow-lg shadow-[#10b981]/20 w-full">
                <span className="material-symbols-outlined text-[16px] md:text-[18px]">videocam</span>
                Iniciar Live
              </button>
              <button className="py-2.5 md:py-3 border border-white/10 text-white rounded-xl font-bold text-xs md:text-sm hover:bg-white/5 transition-all w-full">
                Gerir Turma
              </button>
            </div>
          </div>
        </motion.article>

        {/* Cohort Card 2 */}
        <motion.article 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}
          className="glass-panel rounded-2xl md:rounded-3xl overflow-hidden card-hover transition-all duration-300 flex flex-col group"
        >
          <div className="relative h-32 md:h-56 w-full overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmWXpFlUzTrouIKBHDV8nPZZGIRstZfROajqL4QMn-s0dSGoN_rgFTgHBnqqG3_OdYc7iqd_63GCE9MP8MjunNFXKj-SOCVqLwmE7hYlZgqdQY1vQPUGv6xw23xzbsHwIGMz46WE2qZQNSCKX-rd9Kd4WXZcyitVx3-zYDbprqlRFlhj2A_3UzxfA-g6pfaZnckCj5nCWis7UtXLfSJtTQ3SPaR0J0gipFOYXs1KSQcFjR9fygI9tWuZdS_Ha614IYWhP_ujUWUIcQ"
              alt="Data Science"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-secondary text-surface px-2 md:px-3 py-1 rounded-full text-[9px] md:text-[10px] font-bold tracking-wider flex items-center gap-1 uppercase">
              <span className="w-1.5 h-1.5 bg-surface rounded-full animate-pulse"></span>
              Em Andamento
            </div>
          </div>
          <div className="p-4 md:p-6 flex flex-col flex-grow">
            <h3 className="font-headline-md text-[18px] md:text-[20px] font-bold text-white mb-2">Master em Data Science 2025</h3>
            <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-6">
              <div className="flex items-center gap-1.5 text-outline">
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">groups</span>
                <span className="font-label-sm text-[11px] md:text-[12px]">82 Alunos Ativos</span>
              </div>
              <div className="flex items-center gap-1.5 text-outline">
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">trending_up</span>
                <span className="font-label-sm text-[11px] md:text-[12px]">94% Engajamento</span>
              </div>
            </div>
            <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
              <button className="flex items-center justify-center gap-2 py-2.5 md:py-3 bg-[#10b981] text-white rounded-xl font-bold text-xs md:text-sm transition-all hover:brightness-110 active:scale-95 shadow-lg shadow-[#10b981]/20 w-full">
                <span className="material-symbols-outlined text-[16px] md:text-[18px]">videocam</span>
                Iniciar Live
              </button>
              <button className="py-2.5 md:py-3 border border-white/10 text-white rounded-xl font-bold text-xs md:text-sm hover:bg-white/5 transition-all w-full">
                Gerir Turma
              </button>
            </div>
          </div>
        </motion.article>

        {/* Cohort Card 3 */}
        <motion.article 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 }}
          className="glass-panel rounded-2xl md:rounded-3xl overflow-hidden card-hover transition-all duration-300 flex flex-col group"
        >
          <div className="relative h-32 md:h-56 w-full overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-uJTUyxmt0MWeSCvPVUu0rwLHvyOgVIe7vpbfw27UFfZXfgSXz-ad_RxvazTA7eEV5SF2XI6iB_3kD-2SSL9pHDORwkcTqRNnk7swRIBxpjqOSjfP_2_rlU4hCvlg0SW-c_qqzi0yx6P0lqF0fGS7TpIGYr-QEKjOFpQAp_XLrOzBJ6bsoWClNrvRk0QSTDU0IbhDZnMepdYp3mH3EBp1buAiFNlK4ZmBDjpP4L2tQRFdCnPkGhkFXKsCYo_sgBiZRWS7bQUYqIPV"
              alt="UI Architecture"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/10 backdrop-blur-md text-white px-2 md:px-3 py-1 rounded-full text-[9px] md:text-[10px] font-bold tracking-wider flex items-center gap-1 uppercase">
              Agendada
            </div>
          </div>
          <div className="p-4 md:p-6 flex flex-col flex-grow">
            <h3 className="font-headline-md text-[18px] md:text-[20px] font-bold text-white mb-2">UI Architecture &amp; Brand Systems</h3>
            <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-6">
              <div className="flex items-center gap-1.5 text-outline">
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">groups</span>
                <span className="font-label-sm text-[11px] md:text-[12px]">31 Alunos Ativos</span>
              </div>
              <div className="flex items-center gap-1.5 text-outline">
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">event</span>
                <span className="font-label-sm text-[11px] md:text-[12px]">Início: 02 Abr</span>
              </div>
            </div>
            <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
              <button className="flex items-center justify-center gap-2 py-2.5 md:py-3 bg-white/10 text-outline/50 cursor-not-allowed rounded-xl font-bold text-xs md:text-sm w-full">
                <span className="material-symbols-outlined text-[16px] md:text-[18px]">lock</span>
                Iniciar Live
              </button>
              <button className="py-2.5 md:py-3 border border-white/10 text-white rounded-xl font-bold text-xs md:text-sm hover:bg-white/5 transition-all w-full">
                Gerir Turma
              </button>
            </div>
          </div>
        </motion.article>
      </div>

      {/* Dashboard Stats Summary Section (Bento Extension) */}
      <div className="mt-8 md:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="glass-panel p-4 md:p-6 rounded-2xl md:rounded-3xl border border-white/5">
          <p className="font-label-sm text-[10px] md:text-[12px] text-outline mb-1">Total Alunos</p>
          <h4 className="font-display-lg text-[24px] md:text-[32px] font-bold text-white">1,284</h4>
          <span className="text-secondary text-[10px] md:text-[12px] font-bold">+12% este mês</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0.1 }} className="glass-panel p-4 md:p-6 rounded-2xl md:rounded-3xl border border-white/5">
          <p className="font-label-sm text-[10px] md:text-[12px] text-outline mb-1">Conclusão</p>
          <h4 className="font-display-lg text-[24px] md:text-[32px] font-bold text-white">88.5%</h4>
          <span className="text-secondary text-[10px] md:text-[12px] font-bold">+2.4% vs média</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0.2 }} className="glass-panel p-4 md:p-6 rounded-2xl md:rounded-3xl border border-white/5">
          <p className="font-label-sm text-[10px] md:text-[12px] text-outline mb-1">Média de Nota</p>
          <h4 className="font-display-lg text-[24px] md:text-[32px] font-bold text-white">4.92</h4>
          <span className="text-outline text-[10px] md:text-[12px] font-bold">1,5k reviews</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0.3 }} className="glass-panel p-4 md:p-6 rounded-2xl md:rounded-3xl border border-white/5">
          <p className="font-label-sm text-[10px] md:text-[12px] text-outline mb-1">Turmas Ativas</p>
          <h4 className="font-display-lg text-[24px] md:text-[32px] font-bold text-white">12</h4>
          <span className="text-white text-[10px] md:text-[12px] font-bold opacity-50">Capacidade 85%</span>
        </motion.div>
      </div>
    </section>
  );
};
