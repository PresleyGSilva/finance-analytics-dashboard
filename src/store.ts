import { create } from 'zustand';

interface FinancialData {
  month: string;
  revenue: number;
  expenses: number;
}

interface DashboardState {
  data: FinancialData[];
  refreshData: () => void;
}

const generateMockData = (): FinancialData[] => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map(month => ({
    month,
    revenue: Math.floor(Math.random() * 50000) + 20000,
    expenses: Math.floor(Math.random() * 30000) + 10000,
  }));
};

export const useStore = create<DashboardState>((set) => ({
  data: generateMockData(),
  refreshData: () => set({ data: generateMockData() }),
}));
