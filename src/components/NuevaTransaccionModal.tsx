import React, { useState } from 'react';
import { Transaction } from '../types';

interface NuevaTransaccionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveTransaction: (tx: Transaction) => void;
}

export const NuevaTransaccionModal: React.FC<NuevaTransaccionModalProps> = ({
  isOpen,
  onClose,
  onSaveTransaction
}) => {
  if (!isOpen) return null;

  const [type, setType] = useState<'income' | 'expense'>('income');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState<number>(850);
  const [category, setCategory] = useState<Transaction['category']>('Ventas');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || amount <= 0) return;

    const today = new Date();
    const day = today.getDate();
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const dateFormatted = `${day} ${months[today.getMonth()]}`;

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      date: dateFormatted,
      fullDate: today.toISOString().split('T')[0],
      description: `${type === 'income' ? 'Venta: ' : 'Gasto: '}${description.trim()}`,
      category,
      type,
      amount,
      notes: notes.trim()
    };

    onSaveTransaction(newTx);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#fff8f6] rounded-2xl max-w-md w-full shadow-2xl border border-[#e0bec4]/40 overflow-hidden my-auto">
        <div className="p-5 border-b border-[#e0bec4]/40 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#b41254] text-[24px]">payments</span>
            <h3 className="font-headline text-2xl text-[#2b1613] font-bold">
              Nuevo Registro Financiero
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#ffe9e5] text-[#594045] hover:text-[#b41254] flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Income or Expense Tabs */}
          <div className="flex p-1 bg-[#ffe9e5] rounded-xl">
            <button
              type="button"
              onClick={() => {
                setType('income');
                setCategory('Ventas');
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                type === 'income'
                  ? 'bg-white text-[#b41254] shadow-sm'
                  : 'text-[#594045] hover:text-[#2b1613]'
              }`}
            >
              + Ingreso / Venta
            </button>
            <button
              type="button"
              onClick={() => {
                setType('expense');
                setCategory('Insumos');
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                type === 'expense'
                  ? 'bg-white text-[#944a00] shadow-sm'
                  : 'text-[#594045] hover:text-[#2b1613]'
              }`}
            >
              - Gasto / Egreso
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2b1613] mb-1">
              Descripción *
            </label>
            <input
              type="text"
              required
              placeholder={type === 'income' ? 'Ej: Tarta Frutos Rojos + Docena Alfajores' : 'Ej: Alquiler Taller o Pago Servicios'}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] focus:border-[#fc8f34] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Monto ($) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Categoría
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] focus:border-[#fc8f34] outline-none cursor-pointer"
              >
                {type === 'income' ? (
                  <>
                    <option value="Ventas">Ventas</option>
                    <option value="Otros">Otros Ingresos</option>
                  </>
                ) : (
                  <>
                    <option value="Insumos">Insumos y Materias Primas</option>
                    <option value="Alquiler">Alquiler</option>
                    <option value="Packaging">Packaging y Cajas</option>
                    <option value="Servicios">Servicios (Luz, Gas, Agua)</option>
                    <option value="Otros">Otros Gastos</option>
                  </>
                )}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2b1613] mb-1">
              Notas Adicionales
            </label>
            <textarea
              rows={2}
              placeholder="Ej: Pago en efectivo o transferencia"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-white border border-[#e0bec4] rounded-lg p-3 text-xs text-[#2b1613] outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-[#e0bec4]/40">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#8c7075]/40 text-[#594045] text-sm font-medium hover:bg-[#fff0ee]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#b41254] text-white text-sm font-medium hover:bg-[#8f0040] btn-glow shadow-sm"
            >
              Guardar Movimiento
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
