import React, { useState } from 'react';
import { SupplyItem, Transaction } from '../types';

interface FacturaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyInvoice: (updatedSupplies: SupplyItem[], newTransaction: Transaction) => void;
  existingSupplies: SupplyItem[];
}

export const FacturaModal: React.FC<FacturaModalProps> = ({
  isOpen,
  onClose,
  onApplyInvoice,
  existingSupplies
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'upload' | 'review'>('upload');
  const [supplierName, setSupplierName] = useState('Distribuidora San Martín S.A.');
  const [invoiceNumber, setInvoiceNumber] = useState('FAC-A-0004-9821');
  const [invoiceTotal, setInvoiceTotal] = useState(14850);
  const [isProcessing, setIsProcessing] = useState(false);

  // Sample parsed lines that match common pastry supplies
  const [parsedItems, setParsedItems] = useState([
    { name: 'Harina 0000 (x25kg)', matchedSupplyId: 'sup-1', newCostPerUnit: 1320.00, addedStock: 25, unit: 'kg' },
    { name: 'Manteca Calidad Extra (x5kg)', matchedSupplyId: 'sup-3', newCostPerUnit: 8900.00, addedStock: 5, unit: 'kg' },
    { name: 'Azúcar Refinada Superior (x10kg)', matchedSupplyId: 'sup-2', newCostPerUnit: 1050.00, addedStock: 10, unit: 'kg' }
  ]);

  const handleSimulateScan = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep('review');
    }, 1000);
  };

  const handleConfirmInvoice = () => {
    const updatedSupplies = [...existingSupplies];

    parsedItems.forEach((item) => {
      const idx = updatedSupplies.findIndex(s => s.id === item.matchedSupplyId || s.name.toLowerCase().includes(item.name.toLowerCase().slice(0, 5)));
      if (idx !== -1) {
        updatedSupplies[idx] = {
          ...updatedSupplies[idx],
          costPerUnit: item.newCostPerUnit,
          stock: updatedSupplies[idx].stock + item.addedStock,
          lastUpdated: 'hoy (Factura)',
          lastUpdatedTimestamp: Date.now()
        };
      }
    });

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      date: 'Hoy',
      fullDate: new Date().toISOString().split('T')[0],
      description: `Compra Insumos: ${supplierName} (${invoiceNumber})`,
      category: 'Insumos',
      type: 'expense',
      amount: invoiceTotal,
      notes: `Ingreso automático de stock y actualización de costos de materias primas.`
    };

    onApplyInvoice(updatedSupplies, newTx);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#fff8f6] rounded-2xl max-w-lg w-full shadow-2xl border border-[#e0bec4]/40 overflow-hidden my-auto">
        <div className="p-5 border-b border-[#e0bec4]/40 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#b41254] text-[24px]">receipt_long</span>
            <h3 className="font-headline text-2xl text-[#2b1613] font-bold">
              Subir Factura de Insumos
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#ffe9e5] text-[#594045] hover:text-[#b41254] flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {step === 'upload' ? (
          <div className="p-6 space-y-5">
            <p className="text-sm text-[#594045]">
              Cargá el comprobante o foto de tu factura de compra para actualizar automáticamente los precios de costo de tus ingredientes y registrar el egreso contable.
            </p>

            {/* Dropzone */}
            <div 
              onClick={handleSimulateScan}
              className="border-2 border-dashed border-[#e0bec4] hover:border-[#b41254] bg-white rounded-2xl p-8 text-center cursor-pointer transition-colors group"
            >
              <div className="w-16 h-16 rounded-full bg-[#fff0ee] group-hover:bg-[#ffd9df] text-[#b41254] flex items-center justify-center mx-auto mb-3 transition-colors">
                <span className="material-symbols-outlined text-3xl">cloud_upload</span>
              </div>
              <p className="text-sm font-bold text-[#2b1613]">
                Hacé clic para seleccionar o arrastrá tu factura
              </p>
              <p className="text-xs text-[#8c7075] mt-1">
                Formatos soportados: PDF, JPG, PNG (AFIP / Proveedor)
              </p>
            </div>

            <div className="bg-[#ffe9e5] p-3.5 rounded-xl border border-[#e0bec4]/60 flex items-center justify-between">
              <span className="text-xs text-[#594045] font-medium">¿Probar con una factura de ejemplo?</span>
              <button
                type="button"
                onClick={handleSimulateScan}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-[#b41254] text-white rounded-lg text-xs font-semibold hover:bg-[#8f0040] transition-colors"
              >
                {isProcessing ? 'Escaneando...' : 'Cargar Demo'}
              </button>
            </div>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            <div className="bg-[#fff0ee] p-3.5 rounded-xl border border-[#e0bec4]/60 flex justify-between items-center text-xs">
              <div>
                <strong className="text-[#2b1613] block font-bold">{supplierName}</strong>
                <span className="text-[#8c7075]">{invoiceNumber}</span>
              </div>
              <div className="text-right">
                <span className="text-[#8c7075] block">Total Factura</span>
                <strong className="text-[#b41254] font-headline text-lg font-bold tabular-nums">
                  ${invoiceTotal.toLocaleString('es-AR')}
                </strong>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase text-[#594045] mb-2">
                Ítems detectados para actualizar
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {parsedItems.map((item, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white border border-[#e0bec4]/50 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-semibold text-[#2b1613]">{item.name}</p>
                      <span className="text-[#8c7075]">+{item.addedStock} {item.unit} al stock</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-[#8c7075] block">Nuevo costo</span>
                      <strong className="text-[#944a00] font-bold tabular-nums">
                        ${item.newCostPerUnit.toFixed(2)}/{item.unit}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 bg-[#e4e3db]/50 rounded-xl text-xs text-[#1b1c17] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#fc8f34]">check_circle</span>
              <span>Se actualizarán los escandallos asociados y se registrará el gasto en Movimientos.</span>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-[#e0bec4]/40">
              <button
                type="button"
                onClick={() => setStep('upload')}
                className="px-4 py-2 rounded-xl border border-[#8c7075]/40 text-[#594045] text-xs font-medium hover:bg-[#fff0ee]"
              >
                Atrás
              </button>
              <button
                type="button"
                onClick={handleConfirmInvoice}
                className="px-5 py-2 rounded-xl bg-[#b41254] text-white text-xs font-bold hover:bg-[#8f0040] btn-glow shadow-sm"
              >
                Confirmar y Aplicar Cambios
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
