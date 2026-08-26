import React, { useState } from 'react';
import { Recipe, SupplyItem } from '../types';
import { EscandalloModal } from './EscandalloModal';
import { NuevaRecetaModal } from './NuevaRecetaModal';

interface RecipesViewProps {
  recipes: Recipe[];
  supplies: SupplyItem[];
  onUpdateRecipe: (recipe: Recipe) => void;
  onAddRecipe: (recipe: Recipe) => void;
}

export const RecipesView: React.FC<RecipesViewProps> = ({
  recipes,
  supplies,
  onUpdateRecipe,
  onAddRecipe
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMarginFilter, setSelectedMarginFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'margin' | 'az' | 'cost'>('margin');
  const [selectedRecipeForEscandallo, setSelectedRecipeForEscandallo] = useState<Recipe | null>(null);
  const [isNewRecipeModalOpen, setIsNewRecipeModalOpen] = useState(false);

  // Filter recipes
  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = 
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.ingredients.some(ing => ing.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesMargin = 
      selectedMarginFilter === 'all' ? true :
      selectedMarginFilter === 'alto' ? recipe.marginBadge === 'Alto' :
      selectedMarginFilter === 'estandar' ? recipe.marginBadge === 'Estándar' :
      selectedMarginFilter === 'bajo' ? recipe.marginBadge === 'Bajo' : true;

    return matchesSearch && matchesMargin;
  }).sort((a, b) => {
    if (sortBy === 'margin') return b.marginPercent - a.marginPercent;
    if (sortBy === 'az') return a.name.localeCompare(b.name);
    if (sortBy === 'cost') return b.baseCost - a.baseCost;
    return 0;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-6 md:py-10 space-y-8" id="recipes-view">
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="font-headline text-3xl md:text-5xl text-[#2b1613] font-semibold tracking-tight">
            Recetas y Costos
          </h2>
          <p className="text-[#594045] text-base md:text-lg mt-1 max-w-2xl font-normal">
            Gestioná el costo real de tus creaciones. Analizá márgenes y fijá precios de venta sugeridos basados en ingredientes y empaques.
          </p>
        </div>

        <button
          onClick={() => setIsNewRecipeModalOpen(true)}
          className="bg-[#b41254] hover:bg-[#8f0040] text-white px-6 py-3.5 rounded-full flex items-center justify-center gap-2 text-sm font-semibold btn-glow shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0 shrink-0 w-full sm:w-auto cursor-pointer"
          id="btn-crear-nueva-receta"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          <span>Crear Nueva Receta</span>
        </button>
      </div>

      {/* Search & Filter Bar (Matching Mockup) */}
      <div className="w-full bg-white rounded-2xl soft-shadow p-2.5 flex flex-col sm:flex-row gap-2.5 border border-[#e0bec4]/30">
        <div className="relative flex-grow">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8c7075]">
            search
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar recetas por nombre, ingrediente o categoría..."
            className="w-full pl-11 pr-4 py-3 bg-[#fff8f6] rounded-xl border border-transparent focus:border-[#fc8f34] text-sm text-[#2b1613] placeholder:text-[#8c7075] outline-none transition-colors"
          />
        </div>

        <div className="flex gap-2">
          {/* Quick margin filter selector */}
          <select
            value={selectedMarginFilter}
            onChange={(e) => setSelectedMarginFilter(e.target.value)}
            className="px-4 py-3 bg-[#ffe9e5] rounded-xl border border-transparent text-[#2b1613] text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#fc8f34] cursor-pointer outline-none"
          >
            <option value="all">Todos los márgenes</option>
            <option value="alto">Margen Alto (≥65%)</option>
            <option value="estandar">Margen Estándar (50-64%)</option>
            <option value="bajo">Margen Bajo (&lt;50%)</option>
          </select>

          {/* Sort selector */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-3 bg-[#ffe9e5] rounded-xl border border-transparent text-[#2b1613] text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#fc8f34] cursor-pointer outline-none"
          >
            <option value="margin">Ordenar por: Rentabilidad</option>
            <option value="az">Ordenar por: A-Z</option>
            <option value="cost">Ordenar por: Costo Alto</option>
          </select>
        </div>
      </div>

      {/* Recipe Grid (Bento Style Matching Screenshot) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-2xl overflow-hidden soft-shadow border border-[#e0bec4]/30 flex flex-col group hover:-translate-y-1 transition-all duration-300"
            id={`recipe-card-${recipe.id}`}
          >
            {/* Pastry Photo & Badge */}
            <div className="h-52 w-full relative overflow-hidden bg-[#fff0ee]">
              <img
                src={recipe.imageUrl}
                alt={recipe.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className={`absolute top-4 right-4 px-3.5 py-1 rounded-full text-xs font-bold shadow-sm ${
                recipe.marginBadge === 'Alto'
                  ? 'bg-[#fc8f34] text-[#301400]'
                  : recipe.marginBadge === 'Estándar'
                  ? 'bg-[#ffdcc5] text-[#713700] border border-[#e0bec4]/40'
                  : 'bg-[#75756f] text-white'
              }`}>
                {recipe.marginBadge === 'Alto' ? 'Alto Margen' : recipe.marginBadge === 'Estándar' ? 'Estándar' : 'Bajo Margen'}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-headline text-2xl text-[#2b1613] font-semibold leading-tight">
                    {recipe.name}
                  </h3>
                  <span className="text-xs text-[#8c7075] block mt-0.5">
                    {recipe.category} • {recipe.yieldUnitName}
                  </span>
                </div>
                <button 
                  onClick={() => setSelectedRecipeForEscandallo(recipe)}
                  className="text-[#8c7075] hover:text-[#b41254] transition-colors p-1"
                  title="Ver opciones"
                >
                  <span className="material-symbols-outlined text-[22px]">more_vert</span>
                </button>
              </div>

              {/* Data Grid: Base cost, packaging, suggested price, margin */}
              <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-6">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#8c7075] uppercase">
                    Costo Base
                  </p>
                  <p className="font-bold text-base text-[#2b1613] tabular-nums mt-0.5">
                    ${recipe.baseCost.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#8c7075] uppercase">
                    Empaque
                  </p>
                  <p className="font-bold text-base text-[#2b1613] tabular-nums mt-0.5">
                    ${recipe.packagingCost.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="col-span-2 border-t border-[#e0bec4]/30 pt-3 flex justify-between items-end">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#944a00] uppercase mb-0.5">
                      Precio Sugerido
                    </p>
                    <p className="font-headline text-2xl text-[#944a00] font-bold tabular-nums">
                      ${recipe.suggestedPrice.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[11px] font-bold tracking-wider text-[#8c7075] uppercase mb-0.5">
                      Margen
                    </p>
                    <p className="font-bold text-lg text-[#2b1613] tabular-nums">
                      {recipe.marginPercent}%
                    </p>
                  </div>
                </div>
              </div>

              {/* View Escandallo Button */}
              <div className="mt-auto">
                <button
                  onClick={() => setSelectedRecipeForEscandallo(recipe)}
                  className="w-full py-3 rounded-xl border border-[#8c7075]/40 text-[#2b1613] font-semibold text-xs sm:text-sm hover:bg-[#ffe9e5] hover:border-[#b41254] hover:text-[#b41254] transition-all cursor-pointer text-center"
                >
                  Ver Escandallo Completo
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#e0bec4]/30">
          <span className="material-symbols-outlined text-4xl text-[#8c7075] mb-2">cake</span>
          <p className="text-base font-semibold text-[#2b1613]">No se encontraron recetas</p>
          <p className="text-xs text-[#594045] mt-1">Probá cambiando el filtro o la búsqueda</p>
        </div>
      )}

      {/* Floating Action Button (Mobile Only) */}
      <button
        onClick={() => setIsNewRecipeModalOpen(true)}
        className="md:hidden fixed bottom-20 right-4 w-14 h-14 bg-[#b41254] text-white rounded-full shadow-xl flex items-center justify-center btn-glow active:scale-95 transition-transform z-40 cursor-pointer"
        aria-label="Nueva Receta"
      >
        <span className="material-symbols-outlined text-[28px]">add</span>
      </button>

      {/* Escandallo Modal */}
      {selectedRecipeForEscandallo && (
        <EscandalloModal
          recipe={selectedRecipeForEscandallo}
          onClose={() => setSelectedRecipeForEscandallo(null)}
          onUpdateRecipe={onUpdateRecipe}
        />
      )}

      {/* New Recipe Modal */}
      <NuevaRecetaModal
        isOpen={isNewRecipeModalOpen}
        onClose={() => setIsNewRecipeModalOpen(false)}
        onSaveRecipe={onAddRecipe}
        supplies={supplies}
      />
    </div>
  );
};
