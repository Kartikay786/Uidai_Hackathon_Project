import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { FilterProvider } from './contexts/FilterContexts';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  return (
    <FilterProvider>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
        <main className="flex-1 overflow-auto">
          <Dashboard />
        </main>
      </div>
    </FilterProvider>
  );
}

export default App;
