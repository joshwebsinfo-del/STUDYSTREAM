import { Home, LayoutGrid, Search, User, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getCategories } from '../services/youtube';

const NavLink = ({ icon: Icon, label, onClick }: { icon: any, label: string, onClick?: () => void }) => (
  <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" onClick={onClick}>
    <Icon className="w-5 h-5" />
    <span className="font-medium">{label}</span>
  </a>
);

export default function Sidebar({ isOpen, setIsOpen, onSearch }: { isOpen: boolean, setIsOpen: (open: boolean) => void, onSearch: (query: string) => void }) {
  const [categories, setCategories] = useState<string[]>([]);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <>
      <aside className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 z-50 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">LearnStream</h1>
        </div>
        <nav className="px-4 py-2 flex flex-col gap-1">
          <NavLink icon={Home} label="Dashboard" onClick={() => {}} />
          <div>
            <NavLink icon={LayoutGrid} label="Categories" onClick={() => setIsCategoriesOpen(!isCategoriesOpen)} />
            {isCategoriesOpen && (
              <div className="pl-12 flex flex-col gap-1">
                {categories.map(category => (
                  <button key={category} className="text-left text-sm text-gray-600 hover:text-gray-900 py-1" onClick={() => onSearch(category)}>
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>
          <NavLink icon={Search} label="Search" onClick={() => {}} />
          <NavLink icon={User} label="Profile" onClick={() => {}} />
        </nav>
      </aside>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsOpen(false)} />}
    </>
  );
}
