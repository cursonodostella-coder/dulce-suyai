import React from 'react';
import { TabType } from '../types';

interface HeaderProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  onOpenNewOrder: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onSelectTab }) => {
  return (
    <header className="w-full top-0 sticky z-40 bg-[#fff8f6] shadow-sm border-b border-[#e0bec4]/40 transition-colors">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-4 md:px-10 py-2 h-16 md:h-20">
        {/* Brand Logo & Name */}
        <div 
          onClick={() => onSelectTab('dashboard')} 
          className="flex items-center gap-3 hover:opacity-85 transition-opacity cursor-pointer active:scale-95"
          id="header-brand-logo"
        >
          <div className="w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden border border-[#e0bec4]/40 flex-shrink-0 bg-white shadow-sm flex items-center justify-center">
            <img 
              alt="Dulce Suyai Logo" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtdhn9Od-zbETFEPoqg5VN2sRh8RsF5ERs28uHvfta7M3vHVxsV9FCab2hukr4NNYIOpqWxppVXj1xBdIUiNfuJj0njXPyatr9wyPvChhZTbBxvWV5fGHy4kdPHaQns9X5oAoraOJ_KdK_z-_KI3zc7E8m4VOHwfaDHtrDCxOzJNCCWCBxxIeX54B1l36ifwT8gDBlh3DJjYf6QlhR3HmHBOa_hjZwh1ML6V8AWEWvTp6-l-HfT2VBlzKBQOPPO9SUjtk" 
            />
          </div>
          <div className="flex flex-col">
            <h1 className="font-headline text-2xl md:text-3xl text-[#b41254] tracking-tight font-semibold leading-none">
              Dulce Suyai
            </h1>
            <span className="text-[10px] tracking-wider uppercase text-[#944a00] font-medium hidden sm:inline-block">
              Pastelería Artesanal
            </span>
          </div>
        </div>

        {/* Desktop Navigation Cluster */}
        <nav className="hidden md:flex items-center gap-2 lg:gap-3" id="desktop-navigation">
          <button 
            onClick={() => onSelectTab('dashboard')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-sm transition-all ${
              currentTab === 'dashboard' 
                ? 'bg-[#fc8f34] text-[#301400] shadow-sm font-semibold' 
                : 'text-[#594045] hover:bg-[#ffe9e5] hover:text-[#2b1613]'
            }`}
            id="nav-btn-dashboard"
          >
            <span className={`material-symbols-outlined text-[20px] ${currentTab === 'dashboard' ? 'fill-1' : ''}`}>
              dashboard
            </span>
            <span>Panel</span>
          </button>

          <button 
            onClick={() => onSelectTab('recipes')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-sm transition-all ${
              currentTab === 'recipes' 
                ? 'bg-[#fc8f34] text-[#301400] shadow-sm font-semibold' 
                : 'text-[#594045] hover:bg-[#ffe9e5] hover:text-[#2b1613]'
            }`}
            id="nav-btn-recipes"
          >
            <span className={`material-symbols-outlined text-[20px] ${currentTab === 'recipes' ? 'fill-1' : ''}`}>
              menu_book
            </span>
            <span>Recetas</span>
          </button>

          <button 
            onClick={() => onSelectTab('supplies')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-sm transition-all ${
              currentTab === 'supplies' 
                ? 'bg-[#fc8f34] text-[#301400] shadow-sm font-semibold' 
                : 'text-[#594045] hover:bg-[#ffe9e5] hover:text-[#2b1613]'
            }`}
            id="nav-btn-supplies"
          >
            <span className={`material-symbols-outlined text-[20px] ${currentTab === 'supplies' ? 'fill-1' : ''}`}>
              inventory_2
            </span>
            <span>Insumos</span>
          </button>

          <button 
            onClick={() => onSelectTab('agenda')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-sm transition-all ${
              currentTab === 'agenda' 
                ? 'bg-[#fc8f34] text-[#301400] shadow-sm font-semibold' 
                : 'text-[#594045] hover:bg-[#ffe9e5] hover:text-[#2b1613]'
            }`}
            id="nav-btn-agenda"
          >
            <span className={`material-symbols-outlined text-[20px] ${currentTab === 'agenda' ? 'fill-1' : ''}`}>
              calendar_month
            </span>
            <span>Agenda</span>
          </button>

          <button 
            onClick={() => onSelectTab('transactions')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-sm transition-all ${
              currentTab === 'transactions' 
                ? 'bg-[#fc8f34] text-[#301400] shadow-sm font-semibold' 
                : 'text-[#594045] hover:bg-[#ffe9e5] hover:text-[#2b1613]'
            }`}
            id="nav-btn-transactions"
          >
            <span className={`material-symbols-outlined text-[20px] ${currentTab === 'transactions' ? 'fill-1' : ''}`}>
              receipt_long
            </span>
            <span>Movimientos</span>
          </button>
        </nav>

        {/* User Profile Avatar */}
        <div className="flex items-center gap-3">
          <div 
            className="flex items-center gap-2 pl-2 cursor-pointer group" 
            title="Perfil de Stella"
            id="user-profile-button"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#e0bec4] shadow-sm bg-[#ffdcc5] flex items-center justify-center group-hover:border-[#b41254] transition-all">
              <img 
                alt="Stella - Dulce Suyai" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuV2tRIB4YsuJkK9PIECNxGV3yWCtjsmwDwQJdMw5IrDpugDsjgfQHyKdLM0yOKkFJaWjKunsN8IeV8JzSURF9slgpsCo5iihRFgwJ4cwAvfDDAoblqShs-HfkVLtmaboDoqWbz7qpKHUAk04oUCu_7t-rdFL-xsR8U0Jhs5XT1n_qiWGqV0h3XBRRQT9JylY38jW440XlWI5gRdNUhNycFdNaZgtR_Eg14uDBMlJ9GGMXRh4XOHO4RA" 
              />
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-semibold text-[#2b1613] leading-tight">Stella</span>
              <span className="text-[11px] text-[#8c7075]">Pastelera Principal</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
