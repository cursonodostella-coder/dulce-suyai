import React, { useState } from 'react';
import { OrderItem, Recipe } from '../types';

interface AgendarPedidoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveOrder: (order: OrderItem) => void;
  recipes: Recipe[];
}

export const AgendarPedidoModal: React.FC<AgendarPedidoModalProps> = ({
  isOpen,
  onClose,
  onSaveOrder,
  recipes
}) => {
  if (!isOpen) return null;

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [selectedRecipeId, setSelectedRecipeId] = useState(recipes[0]?.id || '');
  const [customProduct, setCustomProduct] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('Mañana, 16:00 hs');
  const [deliveryTime, setDeliveryTime] = useState('16:00');
  const [totalPrice, setTotalPrice] = useState<number>(recipes[0]?.suggestedPrice || 3500);
  const [depositAmount, setDepositAmount] = useState<number>(1500);
  const [notes, setNotes] = useState('');
  const [notify24h, setNotify24h] = useState(true);
  const [notify2h, setNotify2h] = useState(true);

  const handleRecipeChange = (recId: string) => {
    setSelectedRecipeId(recId);
    if (recId === 'custom') {
      // Keep existing custom
    } else {
      const rec = recipes.find(r => r.id === recId);
      if (rec) {
        setTotalPrice(rec.suggestedPrice);
        setDepositAmount(Math.round(rec.suggestedPrice * 0.5));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;

    const prodName = selectedRecipeId === 'custom' 
      ? customProduct || 'Pedido Personalizado'
      : recipes.find(r => r.id === selectedRecipeId)?.name || 'Producto';

    const newOrder: OrderItem = {
      id: `ord-${Date.now()}`,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim() || '+54 9 11 0000-0000',
      productName: prodName,
      deliveryDate: deliveryDate.trim() || 'Próximamente',
      deliveryTime: deliveryTime || '12:00',
      status: 'Pendiente',
      depositPaid: depositAmount,
      totalPrice: totalPrice,
      notes: notes.trim(),
      notify24hBefore: notify24h,
      notify2hBefore: notify2h
    };

    onSaveOrder(newOrder);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#fff8f6] rounded-2xl max-w-lg w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#e0bec4]/40 overflow-hidden my-auto">
        {/* Header matching Image 19/21 */}
        <div className="p-5 border-b border-[#e0bec4]/40 bg-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose}
              className="text-[#594045] hover:text-[#b41254] transition-colors p-1"
            >
              <span className="material-symbols-outlined text-[22px]">arrow_back</span>
            </button>
            <h3 className="font-headline text-2xl text-[#2b1613] font-bold">
              Agendar Pedido
            </h3>
          </div>
          <span className="material-symbols-outlined text-[#fc8f34] text-[24px]">
            calendar_month
          </span>
        </div>

        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-5">
          {/* Section 1: Detalles del Cliente */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#b41254] mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">person</span>
              Detalles del Cliente
            </h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                  Cliente (Nombre y Apellido) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Lucía Méndez"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] focus:border-[#fc8f34] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                  Teléfono / WhatsApp *
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#8c7075] text-[18px]">
                    call
                  </span>
                  <input
                    type="tel"
                    placeholder="+54 9 11 4455-6677"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#e0bec4] rounded-lg text-sm text-[#2b1613] focus:border-[#fc8f34] outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Detalles del Producto */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#b41254] mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">cake</span>
              Detalles del Producto y Entrega
            </h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                  Producto de la Pastelería
                </label>
                <select
                  value={selectedRecipeId}
                  onChange={(e) => handleRecipeChange(e.target.value)}
                  className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2.5 text-sm text-[#2b1613] focus:border-[#fc8f34] outline-none cursor-pointer font-medium"
                >
                  {recipes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} (${r.suggestedPrice.toLocaleString('es-AR')})
                    </option>
                  ))}
                  <option value="custom">+ Producto Personalizado / Especial</option>
                </select>
              </div>

              {selectedRecipeId === 'custom' && (
                <div>
                  <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                    Descripción del Pedido Especial
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Torta Temática Sirenita 2kg"
                    value={customProduct}
                    onChange={(e) => setCustomProduct(e.target.value)}
                    className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613]"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                    Fecha de Entrega
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Mañana, 28 Octubre"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                    Hora Estimada
                  </label>
                  <input
                    type="text"
                    placeholder="17:00 hs"
                    value={deliveryTime}
                    onChange={(e) => setDeliveryTime(e.target.value)}
                    className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                    Precio Total ($) *
                  </label>
                  <input
                    type="number"
                    value={totalPrice}
                    onChange={(e) => setTotalPrice(Number(e.target.value))}
                    className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                    Seña / Adelanto ($)
                  </label>
                  <input
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(Number(e.target.value))}
                    className="w-full bg-white border border-[#e0bec4] rounded-lg px-3 py-2 text-sm text-[#2b1613] font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2b1613] mb-1">
                  Notas Especiales (Alérgenos, dedicatoria, etc)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ej: Mensaje 'Feliz Cumple Sofía' en chocolate blanco. Sin frutos secos."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-white border border-[#e0bec4] rounded-lg p-3 text-xs text-[#2b1613] outline-none resize-none"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Activar Recordatorios (matching Image 19/21) */}
          <div className="p-4 bg-[#fff0ee] rounded-xl border border-[#e0bec4]/70 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#944a00] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">notifications</span>
              Activar Recordatorios
            </h4>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs text-[#2b1613] font-medium">Avisar 24hs antes del retiro</span>
              <input
                type="checkbox"
                checked={notify24h}
                onChange={(e) => setNotify24h(e.target.checked)}
                className="w-4 h-4 accent-[#b41254] rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs text-[#2b1613] font-medium">Avisar 2hs antes de la preparación</span>
              <input
                type="checkbox"
                checked={notify2h}
                onChange={(e) => setNotify2h(e.target.checked)}
                className="w-4 h-4 accent-[#b41254] rounded cursor-pointer"
              />
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-[#e0bec4]/40">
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
              Guardar Pedido
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
