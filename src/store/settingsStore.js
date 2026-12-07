import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useSettingsStore = create(
  persist(
    (set) => ({
      alertasAtivos: true,
      diasAntecedencia: 7,
      hasSeenTutorial: false,
      theme: 'light',
      // Última área selecionada no cadastro de licenças (persistida em localStorage)
      areaLicencaPadrao: 'todas',

      setAlertasAtivos: (ativo) => set({ alertasAtivos: ativo }),
      setDiasAntecedencia: (dias) => set({ diasAntecedencia: dias }),
      setHasSeenTutorial: (val) => set({ hasSeenTutorial: val }),
      setTheme: (theme) => set({ theme }),
      setAreaLicencaPadrao: (area) => set({ areaLicencaPadrao: area || 'todas' }),
    }),
    {
      name: 'sigs-settings-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
