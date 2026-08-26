import React, { useState } from 'react';
import { Recipe, SupplyItem, IngredientUsage } from '../types';

interface NuevaRecetaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveRecipe: (recipe: Recipe) => void;
  supplies: SupplyItem[];
}

export const NuevaRecetaModal: React.FC<NuevaRecetaModalProps> = ({
  isOpen,
  onClose,
  onSaveRecipe,
  supplies
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Tartas Dulces');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80');
  const [description, setDescription] = useState('');
  const [yieldUnits, setYieldUnits] = useState(1);
  const [yieldUnitName, setYieldUnitName] = useState('1 Tarta (8 porciones)');
  const [packagingCost, setPackagingCost] = useState(120);
  const [laborCost, setLaborCost] = useState(250);
  const [targetMargin, setTargetMargin] = useState(65);
  const [selectedIngredients, setSelectedIngredients] = useState<IngredientUsage[]>([
    {
      id: 'temp-1',
      supplyId: supplies[0]?.id || 'sup-1',
      name: supplies[0]?.name || 'Harina 0000',
      quantity: 0.3,
      unit: supplies[0]?.unit || 'kg',
      costPerUnit: supplies[0]?.costPerUnit || 1250,
      totalCost: (supplies[0]?.costPerUnit || 1250) * 0.3
    }
  ]);

  const handleAddIngredient = () => {
    const defaultSup = supplies[0];
    if (!defaultSup) return;
    const newIng: IngredientUsage = {
      id: `temp-${Date.now()}`,
      supplyId: defaultSup.id,
      name: defaultSup.name,
      quantity: 0.1,
      unit: defaultSup.unit,
      costPerUnit: defaultSup.costPerUnit,
      totalCost: defaultSup.costPerUnit * 0.1
    };
    setSelectedIngredients([...selectedIngredients, newIng]);
  };

  const handleUpdateIngredient = (index: number, supplyId: string, quantity: number) => {
    const targetSup = supplies.find(s => s.id === supplyId);
    if (!targetSup) return;
    const updated = [...selectedIngredients];
    updated[index] = {
      ...updated[index],
      supplyId: targetSup.id,
      name: targetSup.name,
      quantity: quantity,
      unit: targetSup.unit,
      costPerUnit: targetSup.costPerUnit,
      totalCost: targetSup.costPerUnit * quantity
    };
    setSelectedIngredients(updated);
  };

  const handleRemoveIngredient = (index: number) => {
    setSelectedIngredients(selectedIngredients.filter((_, i) => i !== index));
  };

  const ingredientsSubtotal = selectedIngredients.reduce((sum, ing) => sum + ing.totalCost, 0);
  const totalProductionCost = ingredientsSubtotal + packagingCost + laborCost;
  const marginFrac = targetMargin / 100;
  const suggestedPrice = marginFrac < 1 ? Math.round(totalProductionCost / (1 - marginFrac)) : totalProductionCost * 2;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newRecipe: Recipe = {
      id: `rec-${Date.now()}`,
      name: name.trim(),
      category,
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
      baseCost: Math.round(ingredientsSubtotal),
      packagingCost,
      laborCost,
      suggestedPrice,
      marginPercent: targetMargin,
      marginBadge: targetMargin >= 65 ? 'Alto' : targetMargin >= 50 ? 'Estándar' : 'Bajo',
      yieldUnits,
      yieldUnitName,
      preparationTimeMinutes: 45,
      description,
      ingredients: selectedIngredients
    };

    onSaveRecipe(newRecipe);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#fff8f6] rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-[#e0bec4]/40 overflow-hidden my-auto">
        <div className="p-5 border-b border-[#e0bec4]/40 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#b41254] text-[24px]">menu_book</span>
            <h3 className="font-headline text-2xl text-[#2b1613] font-bold">
              Crear Nueva Receta
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#ffe9e5] text-[#594045] hover:text-[#b41254] flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Nombre de la Creación *
              </label>
              <input
                type="text"
                required
                placeholder="Ej: Lemon Pie Artesanal"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] focus:border-[#fc8f34] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Categoría
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] focus:border-[#fc8f34] outline-none cursor-pointer"
              >
                <option value="Tartas Dulces">Tartas Dulces</option>
                <option value="Alfajores y Galletas">Alfajores y Galletas</option>
                <option value="Panadería Artesanal">Panadería Artesanal</option>
                <option value="Tortas de Eventos">Tortas de Eventos</option>
                <option value="Boxes y Regalos">Boxes y Regalos</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2b1613] mb-1">
              URL de Foto (opcional)
            </label>
            <input
              type="url"
              placeholder="https://..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-xs text-[#2b1613]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Rendimiento
              </label>
              <input
                type="text"
                value={yieldUnitName}
                onChange={(e) => setYieldUnitName(e.target.value)}
                placeholder="Ej: 1 Tarta (8 porciones)"
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                Packaging ($)
              </label>
              <input
                type="number"
                value={packagingCost}
                onChange={(e) => setPackagingCost(Number(e.target.value))}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613]"
              />
            </div>
          </div>

          {/* Ingredientes list */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase text-[#594045]">
                Ingredientes del Escandallo
              </label>
              <button
                type="button"
                onClick={handleAddIngredient}
                className="text-xs text-[#b41254] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                Agregar Ingrediente
              </button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {selectedIngredients.map((ing, idx) => (
                <div key={ing.id} className="p-2.5 rounded-xl bg-white border border-[#e0bec4]/60 flex items-center gap-2">
                  <select
                    value={ing.supplyId}
                    onChange={(e) => handleUpdateIngredient(idx, e.target.value, ing.quantity)}
                    className="flex-1 bg-[#fff0ee] border border-[#e0bec4] rounded-lg px-2 py-1.5 text-xs text-[#2b1613]"
                  >
                    {supplies.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} (${s.costPerUnit}/{s.unit})
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={ing.quantity}
                    onChange={(e) => handleUpdateIngredient(idx, ing.supplyId, Number(e.target.value))}
                    className="w-20 bg-[#fff0ee] border border-[#e0bec4] rounded-lg px-2 py-1.5 text-xs text-right font-semibold text-[#2b1613]"
                  />
                  <span className="text-xs text-[#594045] w-8">{ing.unit}</span>

                  <span className="text-xs font-bold text-[#2b1613] w-16 text-right tabular-nums">
                    ${ing.totalCost.toFixed(1)}
                  </span>

                  {selectedIngredients.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveIngredient(idx)}
                      className="text-[#ba1a1a] hover:text-[#93000a] p-1"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Preview */}
          <div className="p-4 bg-[#fff0ee] rounded-xl border border-[#e0bec4] space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#594045]">Subtotal Ingredientes:</span>
              <strong className="text-[#2b1613] tabular-nums">${ingredientsSubtotal.toFixed(2)}</strong>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#594045]">Margen Deseado:</span>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="30"
                  max="80"
                  value={targetMargin}
                  onChange={(e) => setTargetMargin(Number(e.target.value))}
                  className="w-28 accent-[#fc8f34]"
                />
                <span className="font-bold text-[#944a00]">{targetMargin}%</span>
              </div>
            </div>
            <div className="pt-2 border-t border-[#e0bec4]/50 flex justify-between items-center">
              <span className="font-bold text-xs uppercase text-[#944a00]">Precio Sugerido Estimado:</span>
              <strong className="font-headline text-2xl text-[#944a00] tabular-nums">
                ${suggestedPrice.toLocaleString('es-AR')}
              </strong>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#8c7075]/40 text-[#594045] text-sm font-medium hover:bg-[#fff0ee]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#b41254] text-white text-sm font-medium hover:bg-[#8f0040] btn-glow shadow-sm"
            >
              Guardar Receta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
