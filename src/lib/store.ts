import { create } from 'zustand';
export interface Dataset {
  id: string;
  name: string;
  size: string;
  status: 'Synced' | 'Processed' | 'Archived' | 'Failed' | 'Parsing';
  format: 'JSON' | 'CSV' | 'TXT' | 'XLSX' | 'ZIP' | 'PDF';
  lastModified: string;
}
interface NexusState {
  datasets: Dataset[];
  addDataset: (dataset: Dataset) => void;
  removeDataset: (id: string) => void;
  updateDatasetStatus: (id: string, status: Dataset['status']) => void;
}
const INITIAL_DATA: Dataset[] = [
  { id: "101", name: "Users_Production.json", size: "4.2 MB", status: "Synced", format: "JSON", lastModified: "2024-05-12 14:20" },
  { id: "102", name: "Global_Sales_Q2.csv", size: "128.5 MB", status: "Processed", format: "CSV", lastModified: "2024-05-11 09:45" },
  { id: "103", name: "Client_Feedback_Logs.txt", size: "85 KB", status: "Archived", format: "TXT", lastModified: "2024-05-10 16:12" },
  { id: "104", name: "Product_Catalog_Final.json", size: "1.1 MB", status: "Synced", format: "JSON", lastModified: "2024-05-09 11:30" },
  { id: "105", name: "Legacy_Archive_2023.zip", size: "2.4 GB", status: "Failed", format: "ZIP", lastModified: "2024-05-08 13:00" },
  { id: "106", name: "Marketing_Spend_v2.xlsx", size: "15.7 MB", status: "Processed", format: "XLSX", lastModified: "2024-05-07 10:15" },
];
export const useNexusStore = create<NexusState>((set) => ({
  datasets: INITIAL_DATA,
  addDataset: (dataset) => set((state) => ({ 
    datasets: [dataset, ...state.datasets] 
  })),
  removeDataset: (id) => set((state) => ({ 
    datasets: state.datasets.filter(d => d.id !== id) 
  })),
  updateDatasetStatus: (id, status) => set((state) => ({
    datasets: state.datasets.map(d => d.id === id ? { ...d, status } : d)
  })),
}));