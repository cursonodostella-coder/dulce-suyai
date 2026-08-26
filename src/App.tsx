import React, { useState, useEffect } from 'react';
import { TabType, Recipe, SupplyItem, OrderItem, Transaction } from './types';
import { 
  initialRecipes, 
  initialSupplies, 
  initialOrders, 
  initialTransactions 
} from './data/initialData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { DashboardView } from './components/DashboardView';
import { RecipesView } from './components/RecipesView';
import { SuppliesView } from './components/SuppliesView';
import { AgendaView } from './components/AgendaView';
import { TransactionsView } from './components/TransactionsView';
import { AgendarPedidoModal } from './components/AgendarPedidoModal';
import { FacturaModal } from './components/FacturaModal';

export const App: React.FC = () => {
  // Navigation State
  const [currentTab, setCurrentTab] = useState<TabType>('dashboard');

  // Persistence State
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('dulce_suyai_recipes');
    return saved ? JSON.parse(saved) : initialRecipes;
  });

  const [supplies, setSupplies] = useState<SupplyItem[]>(() => {
    const saved = localStorage.getItem('dulce_suyai_supplies');
    return saved ? JSON.parse(saved) : initialSupplies;
  });

  const [orders, setOrders] = useState<OrderItem[]>(() => {
    const saved = localStorage.getItem('dulce_suyai_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('dulce_suyai_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  // Global Modals State
  const [isGlobalNewOrderOpen, setIsGlobalNewOrderOpen] = useState(false);
  const [isGlobalInvoiceOpen, setIsGlobalInvoiceOpen] = useState(false);

  // Notification Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('dulce_suyai_recipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem('dulce_suyai_supplies', JSON.stringify(supplies));
  }, [supplies]);

  useEffect(() => {
    localStorage.setItem('dulce_suyai_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('dulce_suyai_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Handlers for Recipes
  const handleUpdateRecipe = (updated: Recipe) => {
    setRecipes(prev => prev.map(r => r.id === updated.id ? updated : r));
    showToast(`¡Escandallo de ${updated.name} actualizado!`);
  };

  const handleAddRecipe = (newRecipe: Recipe) => {
    setRecipes(prev => [newRecipe, ...prev]);
    showToast(`¡Receta "${newRecipe.name}" creada con éxito!`);
  };

  // Handlers for Supplies
  const handleAddSupply = (newSupply: SupplyItem) => {
    setSupplies(prev => [newSupply, ...prev]);
    showToast(`¡Insumo "${newSupply.name}" añadido al stock!`);
  };

  const handleUpdateSupply = (updated: SupplyItem) => {
    setSupplies(prev => prev.map(s => s.id === updated.id ? updated : s));
    showToast(`¡Insumo "${updated.name}" actualizado!`);
  };

  const handleApplyInvoice = (updatedSupplies: SupplyItem[], newTx: Transaction) => {
    setSupplies(updatedSupplies);
    setTransactions(prev => [newTx, ...prev]);
    showToast('¡Factura procesada! Precios de insumos y gasto registrados.');
  };

  // Handlers for Orders
  const handleAddOrder = (newOrder: OrderItem) => {
    setOrders(prev => [newOrder, ...prev]);

    // Also register the deposit as income transaction
    if (newOrder.depositPaid > 0) {
      const today = new Date();
      const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
      const dateFormatted = `${today.getDate()} ${months[today.getMonth()]}`;

      const depositTx: Transaction = {
        id: `tx-dep-${Date.now()}`,
        date: dateFormatted,
        fullDate: today.toISOString().split('T')[0],
        description: `Seña: ${newOrder.productName} (${newOrder.customerName})`,
        category: 'Ventas',
        type: 'income',
        amount: newOrder.depositPaid,
        notes: `Seña por pedido agendado para ${newOrder.deliveryDate}`
      };
      setTransactions(prev => [depositTx, ...prev]);
    }

    showToast(`¡Pedido de ${newOrder.customerName} agendado!`);
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderItem['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    showToast(`Estado del pedido cambiado a "${status}"`);
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
    showToast('Pedido eliminado');
  };

  // Handlers for Transactions
  const handleAddTransaction = (newTx: Transaction) => {
    setTransactions(prev => [newTx, ...prev]);
    showToast(`¡Movimiento registrado ($${newTx.amount})!`);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    showToast('Movimiento eliminado');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fff8f6] text-[#2b1613] font-body selection:bg-[#ffd9df] selection:text-[#8f0040]">
      {/* Header with Navigation */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenNewOrder={() => setIsGlobalNewOrderOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-20 md:pb-12">
        {currentTab === 'dashboard' && (
          <DashboardView
            onOpenNewOrder={() => setIsGlobalNewOrderOpen(true)}
            onOpenUploadInvoice={() => setIsGlobalInvoiceOpen(true)}
            onNavigateToTab={setCurrentTab}
            orders={orders}
            recipes={recipes}
            supplies={supplies}
          />
        )}

        {currentTab === 'recipes' && (
          <RecipesView
            recipes={recipes}
            supplies={supplies}
            onUpdateRecipe={handleUpdateRecipe}
            onAddRecipe={handleAddRecipe}
          />
        )}

        {currentTab === 'supplies' && (
          <SuppliesView
            supplies={supplies}
            onAddSupply={handleAddSupply}
            onUpdateSupply={handleUpdateSupply}
            onApplyInvoice={handleApplyInvoice}
          />
        )}

        {currentTab === 'agenda' && (
          <AgendaView
            orders={orders}
            recipes={recipes}
            onAddOrder={handleAddOrder}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onDeleteOrder={handleDeleteOrder}
          />
        )}

        {currentTab === 'transactions' && (
          <TransactionsView
            transactions={transactions}
            onAddTransaction={handleAddTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
      />

      {/* Global Quick Action Modals */}
      <AgendarPedidoModal
        isOpen={isGlobalNewOrderOpen}
        onClose={() => setIsGlobalNewOrderOpen(false)}
        onSaveOrder={handleAddOrder}
        recipes={recipes}
      />

      <FacturaModal
        isOpen={isGlobalInvoiceOpen}
        onClose={() => setIsGlobalInvoiceOpen(false)}
        existingSupplies={supplies}
        onApplyInvoice={handleApplyInvoice}
      />

      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#2b1613] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 text-xs sm:text-sm font-medium border border-[#fc8f34]/40 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <span className="material-symbols-outlined text-[#fc8f34] text-[20px]">
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default App;
