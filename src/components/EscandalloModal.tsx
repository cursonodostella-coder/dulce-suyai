import React, { useState } from 'react';
import { Recipe } from '../types';

interface EscandalloModalProps {
  recipe: Recipe | null;
  onClose: () => void;
  onUpdateRecipe: (updated: Recipe) => void;
}

export const EscandalloModal: React.FC<EscandalloModalProps> = ({
  recipe,
  onClose,
  onUpdateRecipe
}) => {
  if (!recipe) return null;

  // Local state to dynamically adjust margin and see updated pricing
  const [targetMargin, setTargetMargin] = useState<number>(recipe.marginPercent);
  const [batchMultiplier, setBatchMultiplier] = useState<number>(1);
  const [laborAmount, setLaborAmount] = useState<number>(recipe.laborCost || 200);

  // Total ingredients subtotal
  const ingredientsCost = recipe.ingredients.reduce((sum, ing) => sum + (ing.totalCost * batchMultiplier), 0);
  const packagingCost = recipe.packagingCost * batchMultiplier;
  const currentLabor = laborAmount * batchMultiplier;

  // Total production cost
  const totalCost = ingredientsCost + packagingCost + currentLabor;
  const unitCost = totalCost / (recipe.yieldUnits * batchMultiplier);

  // Calculated suggested price from target margin formula: Cost / (1 - Margin%)
  const marginFraction = targetMargin / 100;
  const calculatedPrice = marginFraction < 1 ? Math.round(totalCost / (1 - marginFraction)) : totalCost * 2;
  const calculatedUnitPrice = Math.round(calculatedPrice / (recipe.yieldUnits * batchMultiplier));
  const profitPerBatch = calculatedPrice - totalCost;

  const handleSaveMargin = () => {
    const updatedRecipe: Recipe = {
      ...recipe,
      baseCost: ingredientsCost / batchMultiplier,
      laborCost: laborAmount,
      suggestedPrice: calculatedPrice / batchMultiplier,
      marginPercent: targetMargin,
      marginBadge: targetMargin >= 65 ? 'Alto' : targetMargin >= 50 ? 'Estándar' : 'Bajo'
    };
    onUpdateRecipe(updatedRecipe);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#fff8f6] rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-[#e0bec4]/40 overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="p-5 border-b border-[#e0bec4]/40 bg-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={recipe.imageUrl} 
              alt={recipe.name} 
              className="w-12 h-12 rounded-xl object-cover border border-[#e0bec4]"
            />
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-[#b41254]">
                Escandallo de Costos
              </span>
              <h3 className="font-headline text-2xl text-[#2b1613] font-bold leading-tight">
                {recipe.name}
              </h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#ffe9e5] text-[#594045] hover:text-[#b41254] flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-6">
          {/* Yield & Batch Controller */}
          <div className="bg-white p-4 rounded-xl border border-[#e0bec4]/40 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs text-[#594045] block font-medium">Rendimiento por tanda</span>
              <strong className="text-sm text-[#2b1613] font-semibold">{recipe.yieldUnitName}</strong>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#594045]">Escala de producción:</span>
              <div className="flex items-center border border-[#e0bec4] rounded-lg bg-[#fff0ee] overflow-hidden">
                <button 
                  onClick={() => setBatchMultiplier(Math.max(1, batchMultiplier - 1))}
                  className="px-2.5 py-1 text-sm font-bold text-[#b41254] hover:bg-[#ffe9e5]"
                >
                  -
                </button>
                <span className="px-3 py-1 text-sm font-bold text-[#2b1613] tabular-nums">
                  {batchMultiplier}x
                </span>
                <button 
                  onClick={() => setBatchMultiplier(batchMultiplier + 1)}
                  className="px-2.5 py-1 text-sm font-bold text-[#b41254] hover:bg-[#ffe9e5]"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Detailed Ingredients Table */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#594045] mb-2 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-[#944a00]">grain</span>
              Desglose de Ingredientes
            </h4>
            <div className="bg-white rounded-xl border border-[#e0bec4]/40 overflow-hidden shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#ffe9e5]/60 text-[#594045] border-b border-[#e0bec4]/40 font-semibold">
                  <tr>
                    <th className="p-2.5 sm:p-3">Ingrediente</th>
                    <th className="p-2.5 sm:p-3 text-right">Cantidad</th>
                    <th className="p-2.5 sm:p-3 text-right">Costo Unit.</th>
                    <th className="p-2.5 sm:p-3 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e0bec4]/20">
                  {recipe.ingredients.map((ing) => (
                    <tr key={ing.id} className="hover:bg-[#fff0ee]/50">
                      <td className="p-2.5 sm:p-3 font-medium text-[#2b1613]">{ing.name}</td>
                      <td className="p-2.5 sm:p-3 text-right text-[#594045] tabular-nums">
                        {(ing.quantity * batchMultiplier).toFixed(2)} {ing.unit}
                      </td>
                      <td className="p-2.5 sm:p-3 text-right text-[#594045] tabular-nums">
                        ${ing.costPerUnit.toFixed(2)}
                      </td>
                      <td className="p-2.5 sm:p-3 text-right font-semibold text-[#2b1613] tabular-nums">
                        ${(ing.totalCost * batchMultiplier).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Secondary Costs: Packaging & Labor */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-3.5 rounded-xl bg-white border border-[#e0bec4]/40 flex justify-between items-center">
              <div>
                <span className="text-xs text-[#594045] block font-medium">Packaging / Empaque</span>
                <span className="text-xs text-[#8c7075]">Cajas, etiquetas y cintas</span>
              </div>
              <span className="font-bold text-sm text-[#2b1613] tabular-nums">
                ${packagingCost.toFixed(2)}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#e0bec4]/40 flex justify-between items-center">
              <div>
                <span className="text-xs text-[#594045] block font-medium">Mano de Obra Estimada</span>
                <span className="text-xs text-[#8c7075]">{recipe.preparationTimeMinutes} min estimados</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs text-[#594045]">$</span>
                <input 
                  type="number" 
                  value={laborAmount} 
                  onChange={(e) => setLaborAmount(Number(e.target.value))}
                  className="w-20 bg-[#fff0ee] border border-[#e0bec4] rounded px-2 py-1 text-right text-xs font-bold text-[#2b1613]"
                />
              </div>
            </div>
          </div>

          {/* Total Cost & Margin Simulator */}
          <div className="bg-[#fff0ee] p-4 rounded-xl border border-[#e0bec4]/70 space-y-4">
            <div className="flex justify-between items-center border-b border-[#e0bec4]/40 pb-3">
              <div>
                <span className="text-xs uppercase font-bold text-[#594045]">Costo Total de Producción</span>
                <div className="text-xl sm:text-2xl font-bold text-[#b41254] tabular-nums">
                  ${totalCost.toFixed(2)}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs uppercase font-bold text-[#594045]">Costo por Unidad</span>
                <div className="text-lg sm:text-xl font-bold text-[#2b1613] tabular-nums">
                  ${unitCost.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Interactive Margin Slider */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-semibold text-[#594045]">Margen de Ganancia Objetivo:</span>
                <span className="text-sm font-bold text-[#944a00] bg-[#ffdcc5] px-2.5 py-0.5 rounded-full tabular-nums">
                  {targetMargin}%
                </span>
              </div>
              <input 
                type="range" 
                min="30" 
                max="85" 
                value={targetMargin} 
                onChange={(e) => setTargetMargin(Number(e.target.value))}
                className="w-full accent-[#fc8f34] cursor-pointer"
              />
            </div>

            {/* Suggested Price Result */}
            <div className="p-3.5 bg-white rounded-xl border border-[#fc8f34]/40 flex flex-wrap justify-between items-center gap-3">
              <div>
                <span className="text-xs text-[#944a00] uppercase font-bold block">Precio de Venta Sugerido</span>
                <span className="font-headline text-2xl sm:text-3xl text-[#944a00] font-bold tabular-nums">
                  ${calculatedPrice.toLocaleString('es-AR')}
                </span>
                <span className="text-xs text-[#594045] block">
                  (${calculatedUnitPrice.toLocaleString('es-AR')} por unidad/porción)
                </span>
              </div>

              <div className="text-right">
                <span className="text-xs text-[#594045] uppercase font-bold block">Ganancia Neta</span>
                <span className="text-base sm:text-lg font-bold text-[#b41254] tabular-nums">
                  +${profitPerBatch.toLocaleString('es-AR')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-white border-t border-[#e0bec4]/40 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-[#8c7075]/40 text-[#594045] text-sm font-medium hover:bg-[#fff0ee] transition-colors"
          >
            Cerrar
          </button>
          <button
            onClick={handleSaveMargin}
            className="px-6 py-2.5 rounded-xl bg-[#b41254] text-white text-sm font-medium hover:bg-[#8f0040] btn-glow transition-all active:scale-95 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">save</span>
            Guardar Escandallo
          </button>
        </div>
      </div>
    </div>
  );
};
