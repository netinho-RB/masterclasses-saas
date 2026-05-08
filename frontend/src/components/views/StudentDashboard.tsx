import React from 'react';
import { motion } from 'framer-motion';

export const StudentDashboard: React.FC = () => {
  return (
    <div className="p-4 md:p-8 pb-8 md:pb-32">
      {/* Bento Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="p-4 md:p-6 rounded-2xl bg-surface-container border border-white/10 flex flex-col gap-1">
          <span className="font-label-sm text-[10px] md:text-[12px] text-outline line-clamp-1">Cursos Concluídos</span>
          <p className="font-display-lg text-[24px] md:text-[32px] font-bold text-on-surface">12</p>
          <div className="mt-1 md:mt-2 text-[9px] md:text-[10px] text-secondary flex items-center gap-1">
            <span className="material-symbols-outlined text-[12px] md:text-[14px]">trending_up</span> +2 este mês
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }} className="p-4 md:p-6 rounded-2xl bg-surface-container border border-white/10 flex flex-col gap-1">
          <span className="font-label-sm text-[10px] md:text-[12px] text-outline line-clamp-1">Horas de Estudo</span>
          <p className="font-display-lg text-[24px] md:text-[32px] font-bold text-on-surface">148h</p>
          <div className="mt-1 md:mt-2 text-[9px] md:text-[10px] text-outline flex items-center gap-1">
            Total acumulado
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 }} className="p-4 md:p-6 rounded-2xl bg-surface-container border border-white/10 flex flex-col gap-1 col-span-2 md:col-span-1">
          <span className="font-label-sm text-[10px] md:text-[12px] text-outline line-clamp-1">Próxima Mentoria</span>
          <p className="font-display-lg text-[16px] md:text-[18px] font-bold text-on-surface">Amanhã, 14:00</p>
          <div className="mt-1 md:mt-2 text-[9px] md:text-[10px] text-on-surface-variant flex items-center gap-1">
            UI Design com Lucas
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.3 }} className="p-4 md:p-6 rounded-2xl bg-surface-container border border-white/10 flex flex-col gap-1 col-span-2 md:col-span-1">
          <span className="font-label-sm text-[10px] md:text-[12px] text-outline line-clamp-1">Certificações</span>
          <p className="font-display-lg text-[24px] md:text-[32px] font-bold text-on-surface">08</p>
          <div className="mt-1 md:mt-2 text-[9px] md:text-[10px] text-outline">Válidas globalmente</div>
        </motion.div>
      </div>

      {/* Filters (Mobile specific adjustments if any) */}
      <div className="flex justify-between items-center mb-6 md:hidden">
        <h2 className="font-headline-md text-[18px] font-bold text-white">Meus Cursos</h2>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {/* Card 1 */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }} className="group relative bg-[#0a0a0a] rounded-2xl overflow-hidden card-border hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 hover:-translate-y-1 flex flex-col">
          <div className="h-28 md:h-48 overflow-hidden relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwxpniCWPnp2PaDqvnsw29Uix-KbImQucu5nalpYB2uzHMWnSY5aQwjphjguEE777V2SwRJF7hxauSIz-2FetUwgTNiofef5jX9xpvERikdW7YmaZTaKGtmTOubWm5b7qg0Ju4bfspIFsl8zkJdqSg1gURSfccuUAvs-ZVFxNHK4bXMFsCfTD5_2vrASfQE3UVhqq7j85hiygs5z47yYUHNfBQ-GGP_Nf731YUt8COFHTMX3Fw9X4jMUffVWZmSMEIJjQYE9d4lumx" 
              alt="UI/UX" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute top-3 left-3 md:top-4 md:left-4 px-2 py-1 bg-black/50 backdrop-blur-md rounded-md border border-white/10">
              <span className="font-label-sm text-[8px] md:text-[10px] text-on-surface uppercase tracking-widest">Design</span>
            </div>
          </div>
          <div className="p-4 md:p-5 flex flex-col flex-grow">
            <h3 className="font-headline-md text-[16px] md:text-[18px] font-bold mb-3 md:mb-4 line-clamp-1">UI/UX Design Masterclass</h3>
            <div className="mb-4">
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-[9px] md:text-[10px] text-outline font-mono-code uppercase tracking-tighter">Progresso</span>
                <span className="text-[9px] md:text-[10px] text-on-surface font-mono-code">75%</span>
              </div>
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-white w-3/4 shadow-[0_0_8px_rgba(255,255,255,0.5)]"></div>
              </div>
            </div>
            <button className="mt-auto w-full py-2.5 md:py-3 bg-white text-surface text-xs md:text-sm font-bold rounded-xl active:scale-95 transition-all group-hover:bg-secondary group-hover:text-white">
              Continuar Aula
            </button>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 }} className="group relative bg-[#0a0a0a] rounded-2xl overflow-hidden card-border hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 hover:-translate-y-1 flex flex-col">
          <div className="h-28 md:h-48 overflow-hidden relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPvPZ2FQPMyBB39IoplZ09JheaJJsxZrm8Mt9c6_yls4xTYHgDhtqzPGw7wEvwWAxZurUX-5wlqJR5D75Orre3gQ1th2qletqfL4DbGD-1DyIUWDkue3kR-ECzxg89Q_hs7En-OVzxxevCVJC-HEZkOvyRdU0ceT5u_wqOMIm88oa39fo06CxVkW5Zhpze917fA7T8AYuLCp19i91VP6pj89dxDcLprp06mx1wZNQ0bswGQLDAhS4RlVAMsJIDet_jXAvwHoedk7TN" 
              alt="Engineering" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute top-3 left-3 md:top-4 md:left-4 px-2 py-1 bg-black/50 backdrop-blur-md rounded-md border border-white/10">
              <span className="font-label-sm text-[8px] md:text-[10px] text-on-surface uppercase tracking-widest">Engineering</span>
            </div>
          </div>
          <div className="p-4 md:p-5 flex flex-col flex-grow">
            <h3 className="font-headline-md text-[16px] md:text-[18px] font-bold mb-3 md:mb-4 line-clamp-1">Fullstack React & Next.js</h3>
            <div className="mb-4">
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-[9px] md:text-[10px] text-outline font-mono-code uppercase tracking-tighter">Progresso</span>
                <span className="text-[9px] md:text-[10px] text-on-surface font-mono-code">42%</span>
              </div>
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-white w-[42%] shadow-[0_0_8px_rgba(255,255,255,0.5)]"></div>
              </div>
            </div>
            <button className="mt-auto w-full py-2.5 md:py-3 bg-white text-surface text-xs md:text-sm font-bold rounded-xl active:scale-95 transition-all group-hover:bg-secondary group-hover:text-white">
              Continuar Aula
            </button>
          </div>
        </motion.div>

        {/* Card 3 */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.3 }} className="group relative bg-[#0a0a0a] rounded-2xl overflow-hidden card-border hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 hover:-translate-y-1 flex flex-col">
          <div className="h-28 md:h-48 overflow-hidden relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE-rvooUSK3NCX7mtgH-GnMKy5yc4OWIDh9S1_nCznF2no4rxrKTnyRshq_mZmFaNx1lohI4dbttM3alUxpYe4EwMm3DflYNTSsq2GRFj5RlYiezL2kUkZ83stw_QE7v9LAyf42QKYkHrtGm7kdMB8wPBUb2C2YglRfESwXwY9EGrfu11eZujWIrTgRY32DjyLKQm6-fRSuSrRmMiAzMv1OR_q4duUNAp_nQCUs_WvUm4476as7o-b5VNPs39RVnsqPeSe4a5oVSov" 
              alt="Marketing" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute top-3 left-3 md:top-4 md:left-4 px-2 py-1 bg-black/50 backdrop-blur-md rounded-md border border-white/10">
              <span className="font-label-sm text-[8px] md:text-[10px] text-on-surface uppercase tracking-widest">Marketing</span>
            </div>
          </div>
          <div className="p-4 md:p-5 flex flex-col flex-grow">
            <h3 className="font-headline-md text-[16px] md:text-[18px] font-bold mb-3 md:mb-4 line-clamp-1">Advanced Digital Growth</h3>
            <div className="mb-4">
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-[9px] md:text-[10px] text-outline font-mono-code uppercase tracking-tighter">Progresso</span>
                <span className="text-[9px] md:text-[10px] text-on-surface font-mono-code">95%</span>
              </div>
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-white w-[95%] shadow-[0_0_8px_rgba(255,255,255,0.5)]"></div>
              </div>
            </div>
            <button className="mt-auto w-full py-2.5 md:py-3 bg-white text-surface text-xs md:text-sm font-bold rounded-xl active:scale-95 transition-all group-hover:bg-secondary group-hover:text-white">
              Continuar Aula
            </button>
          </div>
        </motion.div>
        
        {/* Card 4 */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.4 }} className="group relative bg-[#0a0a0a] rounded-2xl overflow-hidden card-border hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 hover:-translate-y-1 flex flex-col">
          <div className="h-28 md:h-48 overflow-hidden relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwi3RDNTP5o1dRTgHhWIi11t_z1lxwsYoIYpvsxPn2Iyf5vUvgitfaE-YONYw4iaDhH1nTfyf_XL72EQlCgZ99wVuwS3oNabhA4e7bbZ_x_dptLS7oowqCZrF2GLo7tV6yh8myAZiNRwzgz_PO2lK77wMzCOVgQnbguliQmVb282GMpSKvlws7FxxiXU1z2_6ar3jqy5Hkc4fgDfO7igTJ7LcKxavfe4FF0sOdTtOxFkL7tVRPQarUurOxW2IOpZygbBkC3NneqqJ7" 
              alt="Security" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute top-3 left-3 md:top-4 md:left-4 px-2 py-1 bg-black/50 backdrop-blur-md rounded-md border border-white/10">
              <span className="font-label-sm text-[8px] md:text-[10px] text-on-surface uppercase tracking-widest">Security</span>
            </div>
          </div>
          <div className="p-4 md:p-5 flex flex-col flex-grow">
            <h3 className="font-headline-md text-[16px] md:text-[18px] font-bold mb-3 md:mb-4 line-clamp-1">Ethical Hacking Essentials</h3>
            <div className="mb-4">
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-[9px] md:text-[10px] text-outline font-mono-code uppercase tracking-tighter">Progresso</span>
                <span className="text-[9px] md:text-[10px] text-on-surface font-mono-code">58%</span>
              </div>
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-white w-[58%] shadow-[0_0_8px_rgba(255,255,255,0.5)]"></div>
              </div>
            </div>
            <button className="mt-auto w-full py-2.5 md:py-3 bg-white text-surface text-xs md:text-sm font-bold rounded-xl active:scale-95 transition-all group-hover:bg-secondary group-hover:text-white">
              Continuar Aula
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
