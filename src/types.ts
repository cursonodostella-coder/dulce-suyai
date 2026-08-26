export type TabType = 'dashboard' | 'recipes' | 'supplies' | 'agenda' | 'transactions';

export type MarginCategory = 'Alto' | 'Estándar' | 'Bajo';

export interface IngredientUsage {
  id: string;
  supplyId: string;
  name: string;
  quantity: number; // in unit (e.g., 0.5 kg, 200 g, 50 ml)
  unit: string;
  costPerUnit: number;
  totalCost: number;
}

export interface Recipe {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  baseCost: number;
  packagingCost: number;
  laborCost?: number;
  suggestedPrice: number;
  marginPercent: number;
  marginBadge: MarginCategory;
  yieldUnits: number;
  yieldUnitName: string; // e.g. "1 tarta", "12 alfajores", "1 pan"
  preparationTimeMinutes: number;
  description: string;
  ingredients: IngredientUsage[];
  instructions?: string[];
}

export interface SupplyItem {
  id: string;
  name: string;
  category: 'Secos' | 'Lácteos' | 'Extractos' | 'Chocolates' | 'Envases' | 'Frutas' | 'Otros';
  costPerUnit: number;
  unit: 'kg' | 'g' | 'l' | 'ml' | 'unidad' | 'docena';
  stock: number;
  minStockThreshold: number;
  lastUpdated: string; // e.g. "hoy", "hace 2 días", "hace 1 semana", "> 30 días"
  lastUpdatedTimestamp: number;
  supplier?: string;
}

export interface Transaction {
  id: string;
  date: string; // "24 Oct"
  fullDate: string; // "2026-10-24"
  description: string;
  category: 'Ventas' | 'Insumos' | 'Alquiler' | 'Servicios' | 'Packaging' | 'Otros';
  type: 'income' | 'expense';
  amount: number;
  orderId?: string;
  notes?: string;
}

export interface OrderItem {
  id: string;
  customerName: string;
  customerPhone: string;
  phone?: string;
  recipeId?: string;
  productName: string;
  quantity?: number;
  deliveryDate: string; // "Hoy (15 Oct)" or "18 Octubre"
  deliveryTime: string; // "14:00"
  totalPrice: number;
  depositPaid: number; // Seña
  status: 'Pendiente' | 'En Proceso' | 'Listo' | 'Entregado';
  priority?: 'Alta Prioridad' | 'Normal';
  notes?: string;
  specialNotes?: string;
  notify24hBefore?: boolean;
  notify2hBefore?: boolean;
  remind24hBefore?: boolean;
  remind2hBefore?: boolean;
  createdAt?: string;
}

export interface BreakEvenData {
  fixedCosts: number; // monthly fixed costs (alquiler, servicios, sueldo fijo)
  averageSalePrice: number;
  averageVariableCost: number;
  unitsTarget: number;
}
