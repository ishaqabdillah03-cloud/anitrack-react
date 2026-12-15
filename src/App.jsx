import { Routes, Route } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedItems } from './data/seed';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import Detail from './pages/Detail';
import Manage from './pages/Manage';
import About from './pages/About';
import NotFound from './pages/NotFound';
import Favorites from './pages/Favorites'; // <-- Tambahan halaman Favorit

const newId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;

export default function App() {
  const [items, setItems] = useLocalStorage('anitrack.items', seedItems);
  const [mode, setMode] = useLocalStorage('anitrack.mode', 'anime');

  const addItem = (payload) =>
    setItems(prev => [{ ...payload, id: newId(), createdAt: new Date().toISOString() }, ...prev]);

  const updateItem = (id, patch) =>
    setItems(prev => prev.map(i => (i.id === id ? { ...i, ...patch } : i)));

  const deleteItem = (id) => setItems(prev => prev.filter(i => i.id !== id));

  const toggleFavorite = (id) =>
    setItems(prev => prev.map(i => (i.id === id ? { ...i, favorite: !i.favorite } : i)));

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100 md:flex-row">
      <Navbar mode={mode} setMode={setMode} />
      
      <main className="flex-1 overflow-x-hidden p-4 pb-24 md:p-8 md:pb-8">
        <div className="mx-auto w-full max-w-7xl">
          <Routes>
            {/* Perhatikan: onToggleFavorite dioper ke Dashboard di sini */}
            <Route path="/" element={
              <Dashboard items={items} mode={mode} onToggleFavorite={toggleFavorite} />
            } />
            
            <Route path="/explore" element={
              <Explore items={items} mode={mode} onToggleFavorite={toggleFavorite} />
            } />
            
            <Route path="/favorites" element={
              <Favorites items={items} mode={mode} onToggleFavorite={toggleFavorite} />
            } />
            
            <Route path="/explore/:id" element={
              <Detail items={items} onToggleFavorite={toggleFavorite} onUpdate={updateItem} />
            } />
            
            <Route path="/manage" element={
              <Manage items={items} mode={mode} onAdd={addItem} onUpdate={updateItem} onDelete={deleteItem} />
            } />
            
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}