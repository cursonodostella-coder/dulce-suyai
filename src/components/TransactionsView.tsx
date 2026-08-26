import React, { useState } from 'react';
import { Transaction } from '../types';
import { NuevaTransaccionModal } from './NuevaTransaccionModal';

interface TransactionsViewProps {
  transactions: Transaction[];
  onAddTransaction: (tx: Transaction) => void;
  onDeleteTransaction: (id: string) => void;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  transactions,
  onAddTransaction,
  onDeleteTransaction
}) => {
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [dateRange, setDateRange] = useState<string>('este_mes');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter transactions
  const filtered = transactions.filter((tx) => {
    const matchesType = filterType === 'all' ? true : tx.type === filterType;
    const matchesSearch = tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tx.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpense;

  // Pagination slice
  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginatedItems = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getCategoryBadgeClass = (category: Transaction['category']) => {
    switch (category) {
      case 'Ventas':
        return 'bg-[#ffd9df] text-[#8f0040] border border-[#e0bec4]/50';
      case 'Insumos':
        return 'bg-[#ffdcc5] text-[#713700] border border-[#fc8f34]/30';
      case 'Alquiler':
        return 'bg-[#e4e3db] text-[#1b1c17]';
      case 'Packaging':
        return 'bg-[#ffe9e5] text-[#594045]';
      case 'Servicios':
        return 'bg-[#ffdcc5]/70 text-[#944a00]';
      default:
        return 'bg-[#f5f2f1] text-[#5c5c57]';
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-6 md:py-10 space-y-8" id="transactions-view">
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-headline text-3xl md:text-5xl text-[#2b1613] font-semibold tracking-tight">
            Movimientos
          </h2>
          <p className="text-[#594045] text-base md:text-lg mt-1 font-normal">
            Revisá y administrá los movimientos financieros de tu pastelería.
          </p>
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-[#b41254] hover:bg-[#8f0040] text-white rounded-full text-sm font-semibold btn-glow shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            id="btn-nuevo-registro"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span>Nuevo Registro</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Filters & Summary Sidebar (Left) + Table (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Period Filter & Summary Cards */}
        <div className="lg:col-span-4 space-y-6">
          {/* Period Filter Card (Matching Mockup) */}
          <div className="bg-white rounded-2xl p-6 soft-shadow border border-[#e0bec4]/30 space-y-4">
            <h3 className="font-headline text-2xl text-[#2b1613] font-semibold">
              Período
            </h3>

            <div>
              <label className="block text-xs font-semibold text-[#8c7075] uppercase tracking-wider mb-1.5">
                Rango de Fechas
              </label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full p-3 bg-[#fff8f6] rounded-xl border border-[#e0bec4]/60 text-sm font-medium text-[#2b1613] focus:border-[#fc8f34] outline-none cursor-pointer"
              >
                <option value="este_mes">Este Mes (Octubre)</option>
                <option value="mes_pasado">Mes Pasado (Septiembre)</option>
                <option value="ultimos_3">Últimos 3 Meses</option>
                <option value="anio">Todo el Año (2026)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#8c7075] uppercase tracking-wider mb-1.5">
                Tipo
              </label>
              <div className="flex rounded-xl bg-[#ffe9e5] p-1 gap-1">
                <button
                  onClick={() => setFilterType('all')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    filterType === 'all'
                      ? 'bg-white text-[#2b1613] shadow-sm'
                      : 'text-[#594045] hover:text-[#2b1613]'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setFilterType('income')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    filterType === 'income'
                      ? 'bg-[#ffd9df] text-[#8f0040] shadow-sm'
                      : 'text-[#594045] hover:text-[#2b1613]'
                  }`}
                >
                  Ingresos
                </button>
                <button
                  onClick={() => setFilterType('expense')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    filterType === 'expense'
                      ? 'bg-[#ffdcc5] text-[#713700] shadow-sm'
                      : 'text-[#594045] hover:text-[#2b1613]'
                  }`}
                >
                  Gastos
                </button>
              </div>
            </div>
          </div>

          {/* Resumen Card (Matching Mockup) */}
          <div className="bg-white rounded-2xl p-6 soft-shadow border border-[#e0bec4]/30 space-y-4">
            <h3 className="font-headline text-2xl text-[#2b1613] font-semibold">
              Resumen
            </h3>

            {/* Total Ingresos */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#fff8f6] border border-[#e0bec4]/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#ffd9df] text-[#8f0040] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">trending_up</span>
                </div>
                <div>
                  <span className="text-xs text-[#8c7075] font-medium block">Total Ingresos</span>
                  <span className="text-base font-bold text-[#b41254] tabular-nums">
                    +${totalIncome.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            {/* Total Gastos */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#fff8f6] border border-[#e0bec4]/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#ffdcc5] text-[#713700] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">trending_down</span>
                </div>
                <div>
                  <span className="text-xs text-[#8c7075] font-medium block">Total Gastos</span>
                  <span className="text-base font-bold text-[#944a00] tabular-nums">
                    -${totalExpense.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            {/* Saldo Neto */}
            <div className="p-4 rounded-xl bg-[#ffe9e5] border border-[#e0bec4]/60 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-[#944a00] block">
                  Saldo Neto
                </span>
                <span className="font-headline text-2xl font-bold text-[#2b1613] tabular-nums">
                  ${netBalance.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <span className="material-symbols-outlined text-[#fc8f34] text-3xl">
                account_balance
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Transactions List Table */}
        <div className="lg:col-span-8 space-y-4">
          {/* Search bar */}
          <div className="bg-white rounded-2xl p-2.5 soft-shadow border border-[#e0bec4]/30">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8c7075]">
                search
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar movimientos por descripción o categoría..."
                className="w-full pl-11 pr-4 py-2.5 bg-[#fff8f6] rounded-xl border border-transparent focus:border-[#fc8f34] text-sm text-[#2b1613] placeholder:text-[#8c7075] outline-none"
              />
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-2xl soft-shadow border border-[#e0bec4]/30 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#fff8f6] text-[#8c7075] text-[11px] font-bold uppercase tracking-wider border-b border-[#e0bec4]/40">
                  <tr>
                    <th className="p-4">Fecha</th>
                    <th className="p-4">Descripción</th>
                    <th className="p-4">Categoría</th>
                    <th className="p-4 text-right">Monto</th>
                    <th className="p-4 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e0bec4]/20">
                  {paginatedItems.map((tx) => (
                    <tr key={tx.id} className="hover:bg-[#fff8f6]/70 transition-colors">
                      <td className="p-4 whitespace-nowrap text-xs font-semibold text-[#8c7075]">
                        {tx.date}
                      </td>
                      <td className="p-4">
                        <div className="font-semibold text-sm text-[#2b1613]">
                          {tx.description}
                        </div>
                        {tx.notes && (
                          <div className="text-[11px] text-[#8c7075] mt-0.5 truncate max-w-xs">
                            {tx.notes}
                          </div>
                        )}
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${getCategoryBadgeClass(tx.category)}`}>
                          {tx.category}
                        </span>
                      </td>
                      <td className="p-4 text-right whitespace-nowrap">
                        <span className={`font-bold tabular-nums text-sm ${
                          tx.type === 'income' ? 'text-[#b41254]' : 'text-[#2b1613]'
                        }`}>
                          {tx.type === 'income' ? '+' : '-'} ${tx.amount.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => onDeleteTransaction(tx.id)}
                          className="text-[#8c7075] hover:text-[#ba1a1a] p-1 transition-colors"
                          title="Eliminar registro"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {paginatedItems.length === 0 && (
              <div className="p-12 text-center">
                <span className="material-symbols-outlined text-4xl text-[#8c7075] mb-2">
                  receipt_long
                </span>
                <p className="text-sm font-semibold text-[#2b1613]">No hay movimientos registrados</p>
                <p className="text-xs text-[#594045] mt-1">Hacé clic en "+ Nuevo Registro" para añadir uno.</p>
              </div>
            )}

            {/* Pagination Controls */}
            {filtered.length > 0 && (
              <div className="p-4 bg-[#fff8f6] border-t border-[#e0bec4]/30 flex items-center justify-between text-xs text-[#594045]">
                <span>
                  Mostrando {Math.min((currentPage - 1) * itemsPerPage + 1, filtered.length)}-{Math.min(currentPage * itemsPerPage, filtered.length)} de {filtered.length}
                </span>

                <div className="flex gap-2">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    className="p-1.5 rounded-lg border border-[#e0bec4] disabled:opacity-40 hover:bg-white text-[#2b1613] cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                  </button>
                  <span className="px-3 py-1.5 font-bold text-[#2b1613]">{currentPage} / {totalPages}</span>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    className="p-1.5 rounded-lg border border-[#e0bec4] disabled:opacity-40 hover:bg-white text-[#2b1613] cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* New Transaction Modal */}
      <NuevaTransaccionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSaveTransaction={onAddTransaction}
      />
    </div>
  );
};
