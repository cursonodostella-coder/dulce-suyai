import React, { useState } from 'react';
import { SupplyItem, Transaction } from '../types';
import { NuevoInsumoModal } from './NuevoInsumoModal';
import { FacturaModal } from './FacturaModal';

interface SuppliesViewProps {
  supplies: SupplyItem[];
  onAddSupply: (supply: SupplyItem) => void;
  onUpdateSupply: (supply: SupplyItem) => void;
  onApplyInvoice: (supplies: SupplyItem[], tx: Transaction) => void;
}

export const SuppliesView: React.FC<SuppliesViewProps> = ({
  supplies,
  onAddSupply,
  onUpdateSupply,
  onApplyInvoice
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSupply, setEditingSupply] = useState<SupplyItem | null>(null);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);

  const categories = ['Todas', 'Secos', 'Lácteos', 'Extractos', 'Chocolates', 'Envases', 'Frutas'];

  const filteredSupplies = supplies.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (s.supplier && s.supplier.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'Todas' ? true : s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Secos': return 'grain';
      case 'Lácteos': return 'kitchen';
      case 'Extractos': return 'water_drop';
      case 'Chocolates': return 'cookie';
      case 'Envases': return 'package_2';
      case 'Frutas': return 'nutrition';
      default: return 'category';
    }
  };

  const handleExportCSV = () => {
    const headers = "ID,Nombre,Categoria,CostoUnitario,Unidad,Stock,AlertaMinima,Proveedor\n";
    const rows = supplies.map(s => `"${s.id}","${s.name}","${s.category}",${s.costPerUnit},"${s.unit}",${s.stock},${s.minStockThreshold},"${s.supplier || ''}"`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Insumos_DulceSuyai_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-6 md:py-10 space-y-8" id="supplies-view">
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-headline text-3xl md:text-5xl text-[#2b1613] font-semibold tracking-tight">
            Gestión de Insumos
          </h2>
          <p className="text-[#594045] text-base md:text-lg mt-1 font-normal">
            Seguí tus ingredientes y actualizá costos sin vueltas.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <button
            onClick={handleExportCSV}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 border border-[#944a00]/30 rounded-xl text-[#944a00] hover:bg-[#ffe9e5] font-semibold text-xs sm:text-sm shadow-sm transition-all active:scale-95 cursor-pointer bg-white"
            id="btn-importar-exportar-csv"
            title="Exportar inventario en CSV"
          >
            <span className="material-symbols-outlined text-[20px]">download</span>
            <span>Exportar CSV</span>
          </button>

          <button
            onClick={() => setIsInvoiceModalOpen(true)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-[#b41254] hover:bg-[#8f0040] text-white rounded-xl text-xs sm:text-sm font-semibold btn-glow shadow-sm transition-all active:scale-95 cursor-pointer"
            id="btn-subir-factura"
          >
            <span className="material-symbols-outlined text-[20px]">receipt</span>
            <span>Subir Factura</span>
          </button>
        </div>
      </div>

      {/* Search and Category Pills Bar */}
      <div className="bg-white p-3.5 rounded-2xl border border-[#e0bec4]/30 flex flex-col md:flex-row gap-4 items-center soft-shadow">
        <div className="relative w-full flex-1">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8c7075]">
            search
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar insumos por nombre o proveedor..."
            className="w-full pl-11 pr-4 py-2.5 bg-[#fff8f6] rounded-xl border border-transparent focus:border-[#fc8f34] text-sm text-[#2b1613] placeholder:text-[#8c7075] outline-none transition-colors"
          />
        </div>

        {/* Category Pills (matching screenshot) */}
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#fc8f34] text-[#301400] shadow-sm'
                  : 'bg-[#ffe9e5] text-[#594045] hover:bg-[#ffdad4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Supply Grid (Bento Grid matching mockup screenshots) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSupplies.map((supply) => {
          const isLowStock = supply.stock <= supply.minStockThreshold;
          const isOutdated = supply.lastUpdated.includes('> 30') || supply.lastUpdated.includes('desactualizado');

          return (
            <div
              key={supply.id}
              onClick={() => setEditingSupply(supply)}
              className="bg-white rounded-2xl border border-[#e0bec4]/30 p-6 flex flex-col justify-between soft-shadow hover:shadow-md transition-all group relative overflow-hidden cursor-pointer"
              id={`supply-card-${supply.id}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#b41254]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-headline text-2xl text-[#2b1613] font-semibold leading-tight">
                      {supply.name}
                    </h3>
                    <span className="text-xs font-medium text-[#8c7075] mt-0.5 inline-block">
                      {supply.category} {supply.supplier ? `• ${supply.supplier}` : ''}
                    </span>
                  </div>
                  <div className="p-2.5 bg-[#ffe9e5] rounded-xl text-[#944a00] group-hover:bg-[#ffdcc5] transition-colors">
                    <span className="material-symbols-outlined text-[22px]">
                      {getCategoryIcon(supply.category)}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-end mt-4 border-t border-[#e0bec4]/20 pt-4">
                  <div>
                    <span className="text-xs text-[#594045] block font-medium">
                      Costo por unidad ({supply.unit})
                    </span>
                    <span className="font-headline text-2xl text-[#2b1613] font-bold tabular-nums">
                      ${supply.costPerUnit.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className={`text-xs block font-semibold ${isLowStock ? 'text-[#ba1a1a]' : 'text-[#b41254]'}`}>
                      {isLowStock ? 'Stock Bajo' : 'Stock'}
                    </span>
                    <span className={`text-xl font-bold tabular-nums ${isLowStock ? 'text-[#ba1a1a]' : 'text-[#2b1613]'}`}>
                      {supply.stock} {supply.unit}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Pill matching image */}
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold ${
                  isOutdated
                    ? 'bg-[#ffdad6] text-[#93000a]'
                    : isLowStock
                    ? 'bg-[#ffdad6] text-[#93000a]'
                    : supply.lastUpdated.includes('hoy')
                    ? 'bg-[#ffe9e5] text-[#594045]'
                    : 'bg-[#ffd9df] text-[#8f0040]'
                }`}>
                  <span className="material-symbols-outlined text-[14px]">
                    {isOutdated ? 'warning' : isLowStock ? 'warning' : 'history'}
                  </span>
                  <span>
                    {isOutdated
                      ? 'Precio desactualizado (> 30 días)'
                      : `Precio actualizado ${supply.lastUpdated}`}
                  </span>
                </span>

                <span className="text-xs text-[#944a00] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Editar →
                </span>
              </div>
            </div>
          );
        })}

        {/* Add New Supply Card (Dashed Border matching mockup Image 3/8) */}
        <button
          onClick={() => {
            setEditingSupply(null);
            setIsAddModalOpen(true);
          }}
          className="bg-[#ffe9e5]/40 border-2 border-dashed border-[#8c7075]/30 hover:border-[#b41254] hover:bg-[#ffe9e5] rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all min-h-[220px] cursor-pointer group"
          id="btn-card-agregar-ingrediente"
        >
          <div className="w-12 h-12 rounded-full bg-[#b41254]/10 group-hover:bg-[#b41254] group-hover:text-white flex items-center justify-center text-[#b41254] transition-colors">
            <span className="material-symbols-outlined text-3xl">add</span>
          </div>
          <h3 className="font-headline text-2xl text-[#2b1613] font-semibold text-center">
            Agregar Ingrediente
          </h3>
          <p className="text-xs text-[#594045] text-center max-w-[220px]">
            Registrá un nuevo insumo manualmente en tu inventario.
          </p>
        </button>
      </div>

      {/* Add / Edit Supply Modal */}
      {(isAddModalOpen || editingSupply) && (
        <NuevoInsumoModal
          isOpen={isAddModalOpen || !!editingSupply}
          editingSupply={editingSupply}
          onClose={() => {
            setIsAddModalOpen(false);
            setEditingSupply(null);
          }}
          onSaveSupply={(supply) => {
            if (editingSupply) {
              onUpdateSupply(supply);
            } else {
              onAddSupply(supply);
            }
            setIsAddModalOpen(false);
            setEditingSupply(null);
          }}
        />
      )}

      {/* Invoice Upload Modal */}
      <FacturaModal
        isOpen={isInvoiceModalOpen}
        onClose={() => setIsInvoiceModalOpen(false)}
        existingSupplies={supplies}
        onApplyInvoice={onApplyInvoice}
      />
    </div>
  );
};
