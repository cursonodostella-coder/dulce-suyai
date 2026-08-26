import React, { useState } from 'react';
import { Recipe, OrderItem, SupplyItem } from '../types';

interface DashboardViewProps {
  onOpenNewOrder: () => void;
  onOpenUploadInvoice: () => void;
  onNavigateToTab: (tab: 'recipes' | 'supplies' | 'agenda' | 'transactions') => void;
  orders: OrderItem[];
  recipes: Recipe[];
  supplies: SupplyItem[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onOpenNewOrder,
  onOpenUploadInvoice,
  onNavigateToTab,
  orders,
  recipes,
  supplies
}) => {
  // State for break-even calculator
  const [fixedCosts, setFixedCosts] = useState<number>(82500);
  const [avgPrice, setAvgPrice] = useState<number>(1850);
  const [avgVarCost, setAvgVarCost] = useState<number>(1300);
  const [showBreakEvenSettings, setShowBreakEvenSettings] = useState<boolean>(false);

  // Calculate break-even point
  const contributionMargin = Math.max(1, avgPrice - avgVarCost);
  const breakEvenUnits = Math.ceil(fixedCosts / contributionMargin);
  const breakEvenRevenue = breakEvenUnits * avgPrice;

  // Find low stock supplies
  const lowStockSupplies = supplies.filter(s => s.stock <= s.minStockThreshold);

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-6 md:py-10 space-y-8" id="dashboard-view">
      {/* Greeting Section */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-headline text-3xl md:text-4xl text-[#2b1613] font-semibold tracking-tight">
            ¡Hola, Stella!
          </h2>
          <p className="text-[#594045] text-base md:text-lg mt-1 font-normal">
            Aquí está el resumen de tu negocio hoy.
          </p>
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fff0ee] border border-[#e0bec4]/50 text-xs font-medium text-[#b41254]">
            <span className="w-2 h-2 rounded-full bg-[#b41254] animate-pulse"></span>
            Pastelería Abierta
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#e4e3db] text-xs font-medium text-[#1b1c17]">
            Octubre 2026
          </span>
        </div>
      </section>

      {/* Bento Grid: Summary Cards & Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
        {/* Quick Actions (Spans 12 cols on mobile, 4 on desktop) */}
        <div className="md:col-span-4 flex flex-col gap-3.5 h-full justify-between">
          <button
            onClick={onOpenNewOrder}
            className="w-full bg-[#b41254] hover:bg-[#8f0040] text-white font-medium text-sm py-4 px-6 rounded-xl flex items-center justify-center gap-2.5 btn-glow shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            id="btn-nuevo-pedido-hero"
          >
            <span className="material-symbols-outlined text-[22px]">add_circle</span>
            <span className="tracking-wide">Nuevo Pedido</span>
          </button>

          <button
            onClick={onOpenUploadInvoice}
            className="w-full bg-white hover:bg-[#ffe9e5] border border-[#944a00]/30 text-[#944a00] font-medium text-sm py-4 px-6 rounded-xl flex items-center justify-center gap-2.5 shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            id="btn-cargar-factura-hero"
          >
            <span className="material-symbols-outlined text-[22px]">upload_file</span>
            <span className="tracking-wide">Cargar Factura</span>
          </button>

          {/* Quick Notice Card */}
          {lowStockSupplies.length > 0 ? (
            <div 
              onClick={() => onNavigateToTab('supplies')}
              className="bg-[#ffdad6]/60 border border-[#ba1a1a]/30 rounded-xl p-3.5 flex items-center justify-between cursor-pointer hover:bg-[#ffdad6] transition-colors"
            >
              <div className="flex items-center gap-2.5 text-[#93000a]">
                <span className="material-symbols-outlined text-[20px]">warning</span>
                <span className="text-xs font-semibold">
                  {lowStockSupplies.length} {lowStockSupplies.length === 1 ? 'insumo con stock bajo' : 'insumos con stock bajo'}
                </span>
              </div>
              <span className="text-[11px] text-[#93000a] underline font-medium">Revisar</span>
            </div>
          ) : (
            <div className="bg-[#fff0ee] border border-[#e0bec4]/40 rounded-xl p-3.5 flex items-center gap-2.5 text-[#594045] text-xs">
              <span className="material-symbols-outlined text-[#fc8f34] text-[18px]">verified</span>
              <span>Todos los ingredientes tienen stock óptimo.</span>
            </div>
          )}
        </div>

        {/* Summary Cards (Spans 12 cols on mobile, 8 on desktop) */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 lg:gap-4">
          {/* Ganancia Neta */}
          <div 
            onClick={() => onNavigateToTab('transactions')}
            className="bg-white rounded-2xl p-5 soft-shadow border border-[#e0bec4]/30 flex flex-col justify-between hover:-translate-y-1 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-[#594045]">
                <span className="material-symbols-outlined text-[#fc8f34] fill-1 text-[22px]">
                  account_balance_wallet
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#594045]">
                  Ganancia Neta (Mes)
                </span>
              </div>
              <span className="material-symbols-outlined text-[#8c7075] text-[18px] opacity-0 group-hover:opacity-100 transition-opacity">
                arrow_forward
              </span>
            </div>
            <div>
              <div className="font-headline text-2xl lg:text-3xl text-[#2b1613] font-bold tabular-nums">
                $145.200
              </div>
              <div className="text-xs text-[#5c5c57] flex items-center gap-1 mt-1 font-medium">
                <span className="material-symbols-outlined text-xs text-[#fc8f34]">trending_up</span>
                <span className="text-[#944a00] font-semibold">+12%</span> vs mes anterior
              </div>
            </div>
          </div>

          {/* Ventas Totales */}
          <div 
            onClick={() => onNavigateToTab('agenda')}
            className="bg-white rounded-2xl p-5 soft-shadow border border-[#e0bec4]/30 flex flex-col justify-between hover:-translate-y-1 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-[#594045]">
                <span className="material-symbols-outlined text-[#b41254] fill-1 text-[22px]">
                  shopping_bag
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#594045]">
                  Ventas Totales
                </span>
              </div>
              <span className="material-symbols-outlined text-[#8c7075] text-[18px] opacity-0 group-hover:opacity-100 transition-opacity">
                arrow_forward
              </span>
            </div>
            <div>
              <div className="font-headline text-2xl lg:text-3xl text-[#2b1613] font-bold tabular-nums">
                342
              </div>
              <div className="text-xs text-[#5c5c57] flex items-center gap-1 mt-1 font-medium">
                <span className="material-symbols-outlined text-xs text-[#b41254]">trending_up</span>
                <span className="text-[#b41254] font-semibold">+5%</span> vs mes anterior
              </div>
            </div>
          </div>

          {/* Gastos */}
          <div 
            onClick={() => onNavigateToTab('transactions')}
            className="bg-white rounded-2xl p-5 soft-shadow border border-[#e0bec4]/30 flex flex-col justify-between hover:-translate-y-1 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-[#594045]">
                <span className="material-symbols-outlined text-[#75756f] fill-1 text-[22px]">
                  credit_card
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#594045]">
                  Gastos
                </span>
              </div>
              <span className="material-symbols-outlined text-[#8c7075] text-[18px] opacity-0 group-hover:opacity-100 transition-opacity">
                arrow_forward
              </span>
            </div>
            <div>
              <div className="font-headline text-2xl lg:text-3xl text-[#2b1613] font-bold tabular-nums">
                $82.500
              </div>
              <div className="text-xs text-[#5c5c57] flex items-center gap-1 mt-1 font-medium">
                <span className="material-symbols-outlined text-xs text-[#5c5c57]">trending_down</span>
                <span className="text-[#5c5c57] font-semibold">-2%</span> vs mes anterior
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Break-Even Section */}
      <section className="bg-white rounded-2xl p-6 md:p-8 soft-shadow border border-[#e0bec4]/30">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h3 className="font-headline text-2xl md:text-3xl text-[#2b1613] font-semibold">
              Punto de Equilibrio
            </h3>
            <p className="text-[#594045] text-sm md:text-base mt-1">
              Análisis de ingresos vs costos fijos y variables.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fc8f34]/15 text-[#663100] text-xs font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#fc8f34]"></span> Ingresos
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e0bec4]/30 text-[#594045] text-xs font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8c7075]"></span> Costos
            </span>
            <button
              onClick={() => setShowBreakEvenSettings(!showBreakEvenSettings)}
              className="text-xs px-3 py-1 rounded-lg border border-[#e0bec4] text-[#944a00] hover:bg-[#ffe9e5] transition-colors flex items-center gap-1 font-medium cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">tune</span>
              {showBreakEvenSettings ? 'Ocultar Parámetros' : 'Simular Parámetros'}
            </button>
          </div>
        </div>

        {/* Simulation Controls Panel (collapsible) */}
        {showBreakEvenSettings && (
          <div className="mb-6 p-4 rounded-xl bg-[#fff0ee] border border-[#e0bec4]/60 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-in fade-in duration-200">
            <div>
              <label className="block text-xs font-semibold text-[#594045] mb-1">
                Costos Fijos Mensuales ($)
              </label>
              <input
                type="number"
                value={fixedCosts}
                onChange={(e) => setFixedCosts(Number(e.target.value))}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613] font-semibold"
                step="1000"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#594045] mb-1">
                Precio Promedio por Unidad ($)
              </label>
              <input
                type="number"
                value={avgPrice}
                onChange={(e) => setAvgPrice(Number(e.target.value))}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613] font-semibold"
                step="50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#594045] mb-1">
                Costo Variable por Unidad ($)
              </label>
              <input
                type="number"
                value={avgVarCost}
                onChange={(e) => setAvgVarCost(Number(e.target.value))}
                className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613] font-semibold"
                step="50"
              />
            </div>
          </div>
        )}

        {/* Graph Area */}
        <div className="w-full h-64 md:h-80 bg-[#ffe9e5]/40 rounded-xl flex items-center justify-center border border-[#8c7075]/15 relative overflow-hidden">
          {/* Decorative grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between py-6 pointer-events-none opacity-25">
            <div className="w-full h-px bg-[#8c7075]"></div>
            <div className="w-full h-px bg-[#8c7075]"></div>
            <div className="w-full h-px bg-[#8c7075]"></div>
            <div className="w-full h-px bg-[#8c7075]"></div>
            <div className="w-full h-px bg-[#8c7075]"></div>
          </div>

          {/* SVG Line Chart */}
          <svg className="w-full h-full absolute inset-0" preserveAspectRatio="none" viewBox="0 0 1000 300">
            {/* Shaded profit area above break-even */}
            <path
              d="M 500 200 L 1000 50 L 1000 150 Z"
              fill="#fc8f34"
              fillOpacity="0.12"
            />
            {/* Shaded loss area below break-even */}
            <path
              d="M 0 250 L 500 200 L 0 280 Z"
              fill="#ba1a1a"
              fillOpacity="0.06"
            />

            {/* Costos Line (Muted Chocolate) */}
            <path 
              d="M 0 250 Q 250 235, 500 200 T 1000 150" 
              fill="none" 
              opacity="0.6" 
              stroke="#8c7075" 
              strokeLinecap="round" 
              strokeWidth="3.5"
            />

            {/* Ingresos Line (Warm Honey) */}
            <path 
              d="M 0 280 Q 300 260, 500 200 T 1000 50" 
              fill="none" 
              stroke="#fc8f34" 
              strokeLinecap="round" 
              strokeWidth="4.5"
            />

            {/* Break Even Point Circle */}
            <circle 
              cx="500" 
              cy="200" 
              fill="#fc8f34" 
              r="7" 
              stroke="#fff8f6" 
              strokeWidth="2.5"
            />

            {/* Vertical dotted guide */}
            <line 
              opacity="0.6" 
              stroke="#fc8f34" 
              strokeDasharray="4 4" 
              strokeWidth="2" 
              x1="500" 
              x2="500" 
              y1="200" 
              y2="300"
            />
          </svg>

          {/* Floating Target Badge */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white/95 border border-[#fc8f34]/40 px-4 py-2 rounded-xl shadow-md text-xs sm:text-sm font-semibold text-[#2b1613] backdrop-blur-sm flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#fc8f34]"></span>
            <span>Punto de Equilibrio: <strong className="text-[#944a00] font-bold">{breakEvenUnits} unidades</strong> (~${breakEvenRevenue.toLocaleString('es-AR')})</span>
          </div>
        </div>
      </section>

      {/* Quick Orders & Top Recipes Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today & Tomorrow Orders */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 soft-shadow border border-[#e0bec4]/30 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-headline text-xl md:text-2xl text-[#2b1613] font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-[#944a00]">notifications_active</span>
              Próximas Entregas
            </h3>
            <button 
              onClick={() => onNavigateToTab('agenda')}
              className="text-xs font-semibold text-[#b41254] hover:underline"
            >
              Ver Agenda Completa →
            </button>
          </div>

          <div className="space-y-3">
            {orders.slice(0, 2).map((order) => (
              <div 
                key={order.id}
                className="p-3.5 rounded-xl bg-[#fff0ee] border border-[#e0bec4]/40 flex items-center justify-between gap-3 hover:bg-[#ffe9e5] transition-colors cursor-pointer"
                onClick={() => onNavigateToTab('agenda')}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#fc8f34] text-[#301400] flex flex-col items-center justify-center font-bold text-xs flex-shrink-0">
                    <span>{order.deliveryDate.includes('Hoy') ? 'HOY' : order.deliveryDate.includes('Mañana') ? 'MAÑ' : 'PROX'}</span>
                    <span className="text-[10px] font-normal">{order.deliveryTime}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#2b1613] leading-tight">{order.productName}</h4>
                    <p className="text-xs text-[#594045]">Cliente: {order.customerName}</p>
                  </div>
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                  order.status === 'En Proceso' ? 'bg-[#ffd9df] text-[#8f0040]' : 'bg-[#ffdcc5] text-[#713700]'
                }`}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* High Margin Recipes Spotlight */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 soft-shadow border border-[#e0bec4]/30 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-headline text-xl md:text-2xl text-[#2b1613] font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-[#fc8f34]">auto_graph</span>
              Creaciones Más Rentables
            </h3>
            <button 
              onClick={() => onNavigateToTab('recipes')}
              className="text-xs font-semibold text-[#b41254] hover:underline"
            >
              Ver Todas →
            </button>
          </div>

          <div className="space-y-3">
            {recipes.slice(0, 2).map((recipe) => (
              <div 
                key={recipe.id}
                onClick={() => onNavigateToTab('recipes')}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#fff0ee] transition-colors cursor-pointer"
              >
                <img 
                  src={recipe.imageUrl} 
                  alt={recipe.name}
                  className="w-12 h-12 rounded-lg object-cover border border-[#e0bec4]/40"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-[#2b1613] truncate">{recipe.name}</h4>
                  <p className="text-xs text-[#594045]">Margen: <strong className="text-[#944a00]">{recipe.marginPercent}%</strong></p>
                </div>
                <span className="text-xs font-bold text-[#2b1613] tabular-nums">
                  ${recipe.suggestedPrice.toLocaleString('es-AR')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
