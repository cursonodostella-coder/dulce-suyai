import React from 'react';
import { TabType } from '../types';

interface BottomNavProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onSelectTab }) => {
  return (
    <nav 
      className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-[#fff8f6] shadow-[0_-4px_16px_rgba(62,39,35,0.08)] border-t border-[#e0bec4]/30 flex justify-around items-center h-16 px-2"
      id="mobile-bottom-nav"
    >
      {/* Dashboard */}
      <button
        onClick={() => onSelectTab('dashboard')}
        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 active:scale-95 ${
          currentTab === 'dashboard'
            ? 'bg-[#fc8f34] text-[#301400] font-semibold'
            : 'text-[#594045] opacity-75 hover:bg-[#ffe9e5]'
        }`}
        id="mobile-tab-dashboard"
      >
        <span className={`material-symbols-outlined text-[22px] ${currentTab === 'dashboard' ? 'fill-1' : ''}`}>
          dashboard
        </span>
        <span className="text-[11px] mt-0.5 tracking-tight">Panel</span>
      </button>

      {/* Recetas */}
      <button
        onClick={() => onSelectTab('recipes')}
        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 active:scale-95 ${
          currentTab === 'recipes'
            ? 'bg-[#fc8f34] text-[#301400] font-semibold'
            : 'text-[#594045] opacity-75 hover:bg-[#ffe9e5]'
        }`}
        id="mobile-tab-recipes"
      >
        <span className={`material-symbols-outlined text-[22px] ${currentTab === 'recipes' ? 'fill-1' : ''}`}>
          menu_book
        </span>
        <span className="text-[11px] mt-0.5 tracking-tight">Recetas</span>
      </button>

      {/* Insumos */}
      <button
        onClick={() => onSelectTab('supplies')}
        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 active:scale-95 ${
          currentTab === 'supplies'
            ? 'bg-[#fc8f34] text-[#301400] font-semibold'
            : 'text-[#594045] opacity-75 hover:bg-[#ffe9e5]'
        }`}
        id="mobile-tab-supplies"
      >
        <span className={`material-symbols-outlined text-[22px] ${currentTab === 'supplies' ? 'fill-1' : ''}`}>
          inventory_2
        </span>
        <span className="text-[11px] mt-0.5 tracking-tight">Insumos</span>
      </button>

      {/* Agenda */}
      <button
        onClick={() => onSelectTab('agenda')}
        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 active:scale-95 ${
          currentTab === 'agenda'
            ? 'bg-[#fc8f34] text-[#301400] font-semibold'
            : 'text-[#594045] opacity-75 hover:bg-[#ffe9e5]'
        }`}
        id="mobile-tab-agenda"
      >
        <span className={`material-symbols-outlined text-[22px] ${currentTab === 'agenda' ? 'fill-1' : ''}`}>
          calendar_month
        </span>
        <span className="text-[11px] mt-0.5 tracking-tight">Agenda</span>
      </button>

      {/* Movimientos */}
      <button
        onClick={() => onSelectTab('transactions')}
        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 active:scale-95 ${
          currentTab === 'transactions'
            ? 'bg-[#fc8f34] text-[#301400] font-semibold'
            : 'text-[#594045] opacity-75 hover:bg-[#ffe9e5]'
        }`}
        id="mobile-tab-transactions"
      >
        <span className={`material-symbols-outlined text-[22px] ${currentTab === 'transactions' ? 'fill-1' : ''}`}>
          receipt_long
        </span>
        <span className="text-[11px] mt-0.5 tracking-tight">Movimientos</span>
      </button>
    </nav>
  );
};
