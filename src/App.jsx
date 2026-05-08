import Header from './components/Header';
import Patients from './components/Patients';
import Diagnosis from './components/Diagnosis';
import Profile from './components/Profile';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Dashboard from './components/Dashboard';

const queryClient = new QueryClient();



export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Dashboard />
    </QueryClientProvider>
  );
}
