import React, { useState } from 'react';
import { OrderItem, Recipe } from '../types';
import { AgendarPedidoModal } from './AgendarPedidoModal';

interface AgendaViewProps {
  orders: OrderItem[];
  recipes: Recipe[];
  onAddOrder: (order: OrderItem) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderItem['status']) => void;
  onDeleteOrder: (orderId: string) => void;
}

export const AgendaView: React.FC<AgendaViewProps> = ({
  orders,
  recipes,
  onAddOrder,
  onUpdateOrderStatus,
  onDeleteOrder
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('Todos');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const urgentOrders = orders.filter(
    o => o.deliveryDate.toLowerCase().includes('hoy') || o.deliveryDate.toLowerCase().includes('mañana')
  );

  const filteredOrders = orders.filter((o) => {
    if (selectedFilter === 'Todos') return true;
    return o.status === selectedFilter;
  });

  const getStatusBadge = (status: OrderItem['status']) => {
    switch (status) {
      case 'Listo':
        return 'bg-[#fc8f34] text-[#301400] font-bold';
      case 'En Proceso':
        return 'bg-[#ffd9df] text-[#8f0040] font-bold';
      case 'Entregado':
        return 'bg-[#e4e3db] text-[#1b1c17] font-medium';
      default:
        return 'bg-[#ffdcc5] text-[#713700] font-medium';
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-6 md:py-10 space-y-8" id="agenda-view">
      {/* Header & Action */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-headline text-3xl md:text-5xl text-[#2b1613] font-semibold tracking-tight">
            Tus Próximos Pedidos
          </h2>
          <p className="text-[#594045] text-base md:text-lg mt-1 font-normal">
            Revisá la agenda de entregas para organizar tu producción y hornear a tiempo.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#b41254] hover:bg-[#8f0040] text-white rounded-full text-sm font-semibold btn-glow shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0 shrink-0 w-full sm:w-auto cursor-pointer"
          id="btn-agendar-nuevo-pedido"
        >
          <span className="material-symbols-outlined text-[20px]">calendar_add_on</span>
          <span>Agendar Nuevo Pedido</span>
        </button>
      </div>

      {/* Section 1: Para Hoy y Mañana (Matching Mockup Image 11/17) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#fc8f34] fill-1 text-[22px]">
            alarm
          </span>
          <h3 className="font-headline text-2xl text-[#2b1613] font-semibold">
            Para Hoy y Mañana
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {urgentOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-6 soft-shadow border border-[#e0bec4]/40 flex flex-col justify-between relative overflow-hidden group"
              id={`urgent-order-${order.id}`}
            >
              {/* Highlight ribbon on side */}
              <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#fc8f34]"></div>

              <div>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-[#fc8f34] text-[#301400] text-xs font-bold rounded-lg uppercase tracking-wider">
                      {order.deliveryDate.split(',')[0]}
                    </span>
                    <span className="text-xs font-semibold text-[#594045]">
                      {order.deliveryTime}
                    </span>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full ${getStatusBadge(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                <h4 className="font-headline text-2xl text-[#2b1613] font-bold leading-tight mb-2">
                  {order.productName}
                </h4>

                <div className="space-y-1 text-xs text-[#594045] mb-4">
                  <p className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-[#8c7075]">person</span>
                    <strong>Cliente:</strong> {order.customerName}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-[#8c7075]">call</span>
                    <strong>Tel:</strong> <a href={`tel:${order.customerPhone}`} className="text-[#944a00] hover:underline font-medium">{order.customerPhone}</a>
                  </p>
                  {order.notes && (
                    <p className="flex items-start gap-1.5 pt-1 text-[#2b1613] bg-[#fff0ee] p-2 rounded-lg border border-[#e0bec4]/30">
                      <span className="material-symbols-outlined text-[16px] text-[#fc8f34]">note</span>
                      <span>{order.notes}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="border-t border-[#e0bec4]/30 pt-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase text-[#8c7075] block">Seña / Total</span>
                  <span className="text-sm font-bold text-[#2b1613]">
                    ${order.depositPaid.toLocaleString('es-AR')} <span className="text-[#8c7075] font-normal">de ${order.totalPrice.toLocaleString('es-AR')}</span>
                  </span>
                  <span className="inline-block ml-1.5 px-2 py-0.5 rounded-full bg-[#ffdcc5] text-[#713700] text-[10px] font-semibold">
                    Seña Pagada
                  </span>
                </div>

                {/* Status Toggle Buttons */}
                <div className="flex gap-2">
                  {order.status === 'Pendiente' && (
                    <button
                      onClick={() => onUpdateOrderStatus(order.id, 'En Proceso')}
                      className="px-3.5 py-1.5 bg-[#b41254] text-white rounded-lg text-xs font-bold hover:bg-[#8f0040] transition-colors"
                    >
                      Iniciar
                    </button>
                  )}
                  {order.status === 'En Proceso' && (
                    <button
                      onClick={() => onUpdateOrderStatus(order.id, 'Listo')}
                      className="px-3.5 py-1.5 bg-[#fc8f34] text-[#301400] rounded-lg text-xs font-bold hover:bg-[#e07820] transition-colors"
                    >
                      Marcar Listo
                    </button>
                  )}
                  {order.status === 'Listo' && (
                    <button
                      onClick={() => onUpdateOrderStatus(order.id, 'Entregado')}
                      className="px-3.5 py-1.5 bg-[#5c5c57] text-white rounded-lg text-xs font-bold hover:bg-[#474742] transition-colors"
                    >
                      Entregar
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Todos los Pedidos / Timeline */}
      <div className="space-y-4 pt-4 border-t border-[#e0bec4]/30">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h3 className="font-headline text-2xl text-[#2b1613] font-semibold">
            Todos los Pedidos
          </h3>

          <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full">
            {['Todos', 'Pendiente', 'En Proceso', 'Listo', 'Entregado'].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedFilter(status)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedFilter === status
                    ? 'bg-[#fc8f34] text-[#301400] shadow-sm'
                    : 'bg-[#ffe9e5] text-[#594045] hover:bg-[#ffdcc5]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table / Cards List */}
        <div className="bg-white rounded-2xl soft-shadow border border-[#e0bec4]/30 divide-y divide-[#e0bec4]/20 overflow-hidden">
          {filteredOrders.map((order) => (
            <div key={order.id} className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-[#fff8f6] transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#ffe9e5] text-[#b41254] flex flex-col items-center justify-center font-bold flex-shrink-0">
                  <span className="text-xs">{order.deliveryTime}</span>
                  <span className="text-[9px] uppercase text-[#8c7075]">{order.deliveryDate.split(',')[0]}</span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-base text-[#2b1613]">{order.productName}</h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${getStatusBadge(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#594045] mt-0.5">
                    Cliente: <strong>{order.customerName}</strong> ({order.customerPhone})
                  </p>
                  {order.notes && (
                    <p className="text-[11px] text-[#8c7075] mt-0.5">
                      Nota: {order.notes}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-[#e0bec4]/20">
                <div className="text-right">
                  <span className="text-xs text-[#8c7075] block">Total</span>
                  <span className="font-bold text-sm text-[#2b1613] tabular-nums">
                    ${order.totalPrice.toLocaleString('es-AR')}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={order.status}
                    onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as any)}
                    className="text-xs p-2 rounded-lg bg-[#ffe9e5] border border-[#e0bec4] text-[#2b1613] font-semibold cursor-pointer outline-none"
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="En Proceso">En Proceso</option>
                    <option value="Listo">Listo</option>
                    <option value="Entregado">Entregado</option>
                  </select>

                  <button
                    onClick={() => onDeleteOrder(order.id)}
                    className="p-1.5 text-[#8c7075] hover:text-[#ba1a1a] transition-colors"
                    title="Eliminar pedido"
                  >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredOrders.length === 0 && (
            <div className="p-12 text-center">
              <span className="material-symbols-outlined text-4xl text-[#8c7075] mb-2">
                event_busy
              </span>
              <p className="text-sm font-semibold text-[#2b1613]">No hay pedidos con este estado</p>
            </div>
          )}
        </div>
      </div>

      {/* Agendar Pedido Modal */}
      <AgendarPedidoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSaveOrder={onAddOrder}
        recipes={recipes}
      />
    </div>
  );
};
