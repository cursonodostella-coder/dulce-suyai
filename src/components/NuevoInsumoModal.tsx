import React, { useState } from 'react';
import { SupplyItem } from '../types';

interface NuevoInsumoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveSupply: (supply: SupplyItem) => void;
  editingSupply?: SupplyItem | null;
}

export const NuevoInsumoModal: React.FC<NuevoInsumoModalProps> = ({
  isOpen,
  onClose,
  onSaveSupply,
  editingSupply
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState(editingSupply?.name || '');
  const [category, setCategory] = useState<SupplyItem['category']>(editingSupply?.category || 'Secos');
  const [costPerUnit, setCostPerUnit] = useState<number>(editingSupply?.costPerUnit || 1000);
  const [unit, setUnit] = useState<SupplyItem['unit']>(editingSupply?.unit || 'kg');
  const [stock, setStock] = useState<number>(editingSupply?.stock || 10);
  const [minStockThreshold, setMinStockThreshold] = useState<number>(editingSupply?.minStockThreshold || 5);
  const [supplier, setSupplier] = useState(editingSupply?.supplier || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newSupply: SupplyItem = {
      id: editingSupply?.id || `sup-${Date.now()}`,
      name: name.trim(),
      category,
      costPerUnit,
      unit,
      stock,
      minStockThreshold,
      lastUpdated: 'hoy',
      lastUpdatedTimestamp: Date.now(),
      supplier: supplier.trim() || 'Proveedor Local'
    };

    onSaveSupply(newSupply);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#fff8f6] rounded-2xl max-w-lg w-full shadow-2xl border border-[#e0bec4]/40 overflow-hidden my-auto">
        <div className="p-5 border-b border-[#e0bec4]/40 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#fc8f34] text-[24px]">inventory_2</span>
            <h3 className="font-headline text-2xl text-[#2b1613] font-bold">
              {editingSupply ? 'Editar Insumo' : 'Registrar Nuevo Insumo'}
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
          <div>
            <label className="block text-xs font-semibold text-[#2b1613] mb-1">
              Nombre del Insumo / Ingrediente *
            </label>
            <input
              type="text"
              required
              placeholder="Ej: Chocolate Semi Amargo 70%"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] focus:border-[#fc8f34] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Categoría
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] focus:border-[#fc8f34] outline-none cursor-pointer"
              >
                <option value="Secos">Secos (Harinas, Azúcar, etc)</option>
                <option value="Lácteos">Lácteos (Manteca, Leche, etc)</option>
                <option value="Extractos">Extractos &amp; Aromas</option>
                <option value="Chocolates">Chocolates &amp; Cacaos</option>
                <option value="Frutas">Frutas &amp; Frutos Rojos</option>
                <option value="Envases">Envases &amp; Packaging</option>
                <option value="Otros">Otros</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Unidad de Medida
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as any)}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] focus:border-[#fc8f34] outline-none cursor-pointer"
              >
                <option value="kg">Kilogramo (kg)</option>
                <option value="g">Gramo (g)</option>
                <option value="l">Litro (l)</option>
                <option value="ml">Mililitro (ml)</option>
                <option value="unidad">Unidad</option>
                <option value="docena">Docena</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Costo por Unidad ($) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={costPerUnit}
                onChange={(e) => setCostPerUnit(Number(e.target.value))}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Stock Actual en Taller
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Alerta de Stock Mínimo
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={minStockThreshold}
                onChange={(e) => setMinStockThreshold(Number(e.target.value))}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Proveedor (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej: Distribuidora Central"
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-[#e0bec4]/40">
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
              {editingSupply ? 'Actualizar Insumo' : 'Guardar Insumo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
