import { Recipe, SupplyItem, Transaction, OrderItem } from '../types';

export const initialSupplies: SupplyItem[] = [
  {
    id: 'sup-1',
    name: 'Harina 0000',
    category: 'Secos',
    costPerUnit: 1250.00,
    unit: 'kg',
    stock: 25,
    minStockThreshold: 10,
    lastUpdated: 'hace 2 días',
    lastUpdatedTimestamp: Date.now() - 2 * 24 * 3600 * 1000,
    supplier: 'Molinos Río de la Plata'
  },
  {
    id: 'sup-2',
    name: 'Azúcar Refinada',
    category: 'Secos',
    costPerUnit: 980.50,
    unit: 'kg',
    stock: 40,
    minStockThreshold: 15,
    lastUpdated: 'hoy',
    lastUpdatedTimestamp: Date.now() - 3600 * 1000,
    supplier: 'Ledesma'
  },
  {
    id: 'sup-3',
    name: 'Manteca',
    category: 'Lácteos',
    costPerUnit: 8450.00,
    unit: 'kg',
    stock: 2,
    minStockThreshold: 5,
    lastUpdated: 'hace 1 semana',
    lastUpdatedTimestamp: Date.now() - 7 * 24 * 3600 * 1000,
    supplier: 'La Serenísima'
  },
  {
    id: 'sup-4',
    name: 'Esencia de Vainilla',
    category: 'Extractos',
    costPerUnit: 12.50,
    unit: 'ml',
    stock: 1500,
    minStockThreshold: 200,
    lastUpdated: '> 30 días',
    lastUpdatedTimestamp: Date.now() - 35 * 24 * 3600 * 1000,
    supplier: 'Fleibor'
  },
  {
    id: 'sup-5',
    name: 'Dulce de Leche Repostero',
    category: 'Lácteos',
    costPerUnit: 4200.00,
    unit: 'kg',
    stock: 12,
    minStockThreshold: 4,
    lastUpdated: 'hace 3 días',
    lastUpdatedTimestamp: Date.now() - 3 * 24 * 3600 * 1000,
    supplier: 'Vacalin'
  },
  {
    id: 'sup-6',
    name: 'Frutos Rojos Congelados',
    category: 'Frutas',
    costPerUnit: 6800.00,
    unit: 'kg',
    stock: 6,
    minStockThreshold: 3,
    lastUpdated: 'hace 4 días',
    lastUpdatedTimestamp: Date.now() - 4 * 24 * 3600 * 1000,
    supplier: 'Patagonia Berries'
  },
  {
    id: 'sup-7',
    name: 'Cajas Premium para Tarta',
    category: 'Envases',
    costPerUnit: 120.00,
    unit: 'unidad',
    stock: 50,
    minStockThreshold: 20,
    lastUpdated: 'hace 5 días',
    lastUpdatedTimestamp: Date.now() - 5 * 24 * 3600 * 1000,
    supplier: 'PackArt'
  },
  {
    id: 'sup-8',
    name: 'Cajas para Alfajores (x12)',
    category: 'Envases',
    costPerUnit: 80.00,
    unit: 'unidad',
    stock: 75,
    minStockThreshold: 25,
    lastUpdated: 'hace 1 semana',
    lastUpdatedTimestamp: Date.now() - 7 * 24 * 3600 * 1000,
    supplier: 'PackArt'
  },
  {
    id: 'sup-9',
    name: 'Chocolate Cobertura Semi Amargo',
    category: 'Chocolates',
    costPerUnit: 9800.00,
    unit: 'kg',
    stock: 8,
    minStockThreshold: 3,
    lastUpdated: 'hace 2 días',
    lastUpdatedTimestamp: Date.now() - 2 * 24 * 3600 * 1000,
    supplier: 'Fénix Chocolates'
  },
  {
    id: 'sup-10',
    name: 'Huevos de Campo',
    category: 'Lácteos',
    costPerUnit: 320.00,
    unit: 'unidad',
    stock: 60,
    minStockThreshold: 24,
    lastUpdated: 'hoy',
    lastUpdatedTimestamp: Date.now() - 4 * 3600 * 1000,
    supplier: 'Granja San Juan'
  }
];

export const initialRecipes: Recipe[] = [
  {
    id: 'rec-1',
    name: 'Tarta de Frutos Rojos',
    category: 'Tartas Dulces',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCj5LpUaz7Ey4saljpLa-OUolptyaiPRgvx-GFkKlnT8nep6wgUsadhtWS_ec9pdEszODvvTDF-a0Xrz3_GXHXNW79a5H5SwsshRcL983ug1qOXhBdUlcgY2KA5bfxc_q13Mr1C6Uyp29OLyryE0jqhMi-cXUVCTJL76v14vtkk97QpxKMNhv5h-8H_QRmVMOMalRZD51ap7AvgmGdt6M6cXQhnkcEnI9FmJ8wcV-VAHFO0mE_ECBZvXw',
    baseCost: 850.00,
    packagingCost: 120.00,
    laborCost: 200.00,
    suggestedPrice: 2800.00,
    marginPercent: 65,
    marginBadge: 'Alto',
    yieldUnits: 1,
    yieldUnitName: '1 Tarta (24cm, 8 porciones)',
    preparationTimeMinutes: 45,
    description: 'Base de masa sablée crujiente con crema pastelera aromatizada con vainilla y cubierta con mix de frutos rojos frescos.',
    ingredients: [
      { id: 'i-1', supplyId: 'sup-1', name: 'Harina 0000', quantity: 0.25, unit: 'kg', costPerUnit: 1250, totalCost: 312.50 },
      { id: 'i-2', supplyId: 'sup-3', name: 'Manteca', quantity: 0.12, unit: 'kg', costPerUnit: 8450, totalCost: 1014.00 },
      { id: 'i-3', supplyId: 'sup-2', name: 'Azúcar Refinada', quantity: 0.10, unit: 'kg', costPerUnit: 980.50, totalCost: 98.05 },
      { id: 'i-4', supplyId: 'sup-6', name: 'Frutos Rojos', quantity: 0.20, unit: 'kg', costPerUnit: 6800, totalCost: 1360.00 },
      { id: 'i-5', supplyId: 'sup-4', name: 'Esencia Vainilla', quantity: 5, unit: 'ml', costPerUnit: 12.5, totalCost: 62.50 }
    ],
    instructions: [
      'Preparar la masa sablée combinando manteca pomada, azúcar, yema y harina.',
      'Llevar a frío por 30 minutos.',
      'Hornear a blanco durante 15 minutos a 180°C.',
      'Rellenar con crema pastelera fría.',
      'Decorar con abundantes frutos rojos y dar brillo.'
    ]
  },
  {
    id: 'rec-2',
    name: 'Alfajores de Maicena (x12)',
    category: 'Alfajores y Galletas',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGviCZiC0eGjSVkd9DiRUh5edpdxqLUM5FN9oKcjPbX_cX6ICXOPVBcwtEgjq-TXj5vRIZVkzP3Cw07b_gLb_VAp5v-kO2vGmbR5T-PSsgbi2ajfHG7xia5p_CiCiK7PSVcT3CIoCFoIDOeiBWeaqKPUcbJRkvw3VYnmXcmc2Ah_k7C7lyNmAUXcr8_nuhOL5QQSu5iujx9iWyZ4mhmc15fJ4tPH980Ae3FCCQXpmGgjmYu0dJZAlkGA',
    baseCost: 450.00,
    packagingCost: 80.00,
    laborCost: 150.00,
    suggestedPrice: 1500.00,
    marginPercent: 64,
    marginBadge: 'Estándar',
    yieldUnits: 12,
    yieldUnitName: 'Docena (12 unidades)',
    preparationTimeMinutes: 35,
    description: 'Típicos alfajores argentinos de fécula de maíz con masa súper tierna que se deshace en la boca, abundancia de dulce de leche repostero y coco rallado.',
    ingredients: [
      { id: 'i-6', supplyId: 'sup-1', name: 'Harina y Almidón', quantity: 0.30, unit: 'kg', costPerUnit: 1250, totalCost: 375.00 },
      { id: 'i-7', supplyId: 'sup-3', name: 'Manteca', quantity: 0.15, unit: 'kg', costPerUnit: 8450, totalCost: 1267.50 },
      { id: 'i-8', supplyId: 'sup-5', name: 'Dulce de Leche', quantity: 0.35, unit: 'kg', costPerUnit: 4200, totalCost: 1470.00 },
      { id: 'i-9', supplyId: 'sup-2', name: 'Azúcar Impalpable', quantity: 0.10, unit: 'kg', costPerUnit: 980.50, totalCost: 98.05 }
    ],
    instructions: [
      'Batir manteca con azúcar y ralladura de limón.',
      'Incorporar yemas y luego los secos tamizados sin amasar de más.',
      'Estirar a 5mm de grosor y cortar tapas.',
      'Hornear a 160°C durante 10-12 minutos cuidando que no tomen color.',
      'Rellenar generosamente con dulce de leche y rodar por coco rallado.'
    ]
  },
  {
    id: 'rec-3',
    name: 'Pan de Masa Madre Clásico',
    category: 'Panadería Artesanal',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtj30TkgRY_9uTEuXg4SLtQzGwL-5tEKikBFM6Q5DInop0jg_28rW_85k8xhQJvFl4uT90Ak8NajXzclS9nsxKMgeQDVYCSZR0p9NP2JT2ZT1-dw_zEvRnk7rrZiN9CH6ltAR_aKTP9-slraOZ4k75EcPb1wkGKzmPhO_yrN5csCrNja1z5JG9YpG4b2wn_Bdovww40xYQtgqwgkIv-cJ-SY8u4zJru7jjRz97bMfd5KtllNxVZvxFFQ',
    baseCost: 320.00,
    packagingCost: 40.00,
    laborCost: 100.00,
    suggestedPrice: 700.00,
    marginPercent: 48,
    marginBadge: 'Bajo',
    yieldUnits: 1,
    yieldUnitName: '1 Hogaza (800g)',
    preparationTimeMinutes: 60,
    description: 'Hogaza rústica de fermentación lenta de 24 horas con masa madre activa, corteza crujiente caramelizada y miga alveolada.',
    ingredients: [
      { id: 'i-10', supplyId: 'sup-1', name: 'Harina de Fuerza', quantity: 0.50, unit: 'kg', costPerUnit: 1250, totalCost: 625.00 },
      { id: 'i-11', supplyId: 'sup-1', name: 'Masa Madre Viva', quantity: 0.10, unit: 'kg', costPerUnit: 300, totalCost: 30.00 },
      { id: 'i-12', supplyId: 'sup-2', name: 'Agua filtrada y Sal', quantity: 0.35, unit: 'l', costPerUnit: 50, totalCost: 17.50 }
    ],
    instructions: [
      'Autólisis de 45 minutos.',
      'Añadir masa madre y sal, realizar 4 pliegues cada 30 minutos.',
      'Fermentación en bloque y formado en banneton.',
      'Retardo en frío durante 18 horas.',
      'Hornear en olla de hierro a 240°C con vapor.'
    ]
  },
  {
    id: 'rec-4',
    name: 'Torta de Bodas Floral (3 Pisos)',
    category: 'Tortas de Eventos',
    imageUrl: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    baseCost: 28500.00,
    packagingCost: 3500.00,
    laborCost: 12000.00,
    suggestedPrice: 85000.00,
    marginPercent: 68,
    marginBadge: 'Alto',
    yieldUnits: 1,
    yieldUnitName: '1 Torta 3 pisos (50 porciones)',
    preparationTimeMinutes: 240,
    description: 'Bizcocho húmedo de vainilla de Madagascar con ganache de chocolate blanco, relleno de curd de frambuesa y flores naturales comestibles.',
    ingredients: [
      { id: 'i-13', supplyId: 'sup-1', name: 'Harina 0000', quantity: 1.5, unit: 'kg', costPerUnit: 1250, totalCost: 1875.00 },
      { id: 'i-14', supplyId: 'sup-3', name: 'Manteca', quantity: 1.2, unit: 'kg', costPerUnit: 8450, totalCost: 10140.00 },
      { id: 'i-15', supplyId: 'sup-10', name: 'Huevos', quantity: 24, unit: 'unidad', costPerUnit: 320, totalCost: 7680.00 }
    ],
    instructions: [
      'Hornear 3 bizcochuelos de diferentes diámetros (24cm, 18cm, 12cm).',
      'Nivelar y embeber con almíbar aromático.',
      'Estructurar con pisos y varillas de soporte.',
      'Cubrir con ganache selladora y decorar con flores.'
    ]
  },
  {
    id: 'rec-5',
    name: 'Box Desayuno Premium',
    category: 'Boxes y Regalos',
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    baseCost: 4200.00,
    packagingCost: 950.00,
    laborCost: 1000.00,
    suggestedPrice: 12500.00,
    marginPercent: 63,
    marginBadge: 'Estándar',
    yieldUnits: 1,
    yieldUnitName: '1 Box individual de lujo',
    preparationTimeMinutes: 50,
    description: 'Caja con mini torta, 4 medialunas de manteca, 4 alfajores artesanales, jugo natural exprimido y taza artesanal de cerámica.',
    ingredients: [
      { id: 'i-16', supplyId: 'sup-1', name: 'Insumos repostería surtidos', quantity: 1, unit: 'unidad', costPerUnit: 3200, totalCost: 3200.00 },
      { id: 'i-17', supplyId: 'sup-7', name: 'Box rígido con visor', quantity: 1, unit: 'unidad', costPerUnit: 950, totalCost: 950.00 }
    ],
    instructions: [
      'Hornear medialunas a primera hora.',
      'Acondicionar caja con papel seda y moño.',
      'Disponer los productos de forma armónica.',
      'Cerrar con tarjeta dedicatoria personalizada.'
    ]
  }
];

export const initialOrders: OrderItem[] = [
  {
    id: 'ord-1',
    customerName: 'Mariana Lopez',
    customerPhone: '+54 9 11 4598-2234',
    phone: '+54 9 11 4598-2234',
    recipeId: 'rec-4',
    productName: 'Torta de Bodas Floral (3 Pisos)',
    quantity: 1,
    deliveryDate: 'Hoy, 17:00 hs',
    deliveryTime: '17:00',
    totalPrice: 35000.00,
    depositPaid: 15000.00,
    status: 'En Proceso',
    priority: 'Alta Prioridad',
    notes: 'Decoración con flores blancas y toques dorados comestibles. Entregar en Salón Los Olivos.',
    specialNotes: 'Decoración con flores blancas y toques dorados comestibles. Entregar en Salón Los Olivos.',
    remind24hBefore: true,
    remind2hBefore: true,
    notify24hBefore: true,
    notify2hBefore: true,
    createdAt: '2026-10-10'
  },
  {
    id: 'ord-2',
    customerName: 'Carlos Bianchi',
    customerPhone: '+54 9 11 2233-4455',
    phone: '+54 9 11 2233-4455',
    recipeId: 'rec-2',
    productName: '2 Docenas Medialunas Artesanales + 1 Tarta Frutos Rojos',
    quantity: 2,
    deliveryDate: 'Mañana, 10:30 hs',
    deliveryTime: '10:30',
    totalPrice: 7800.00,
    depositPaid: 2500.00,
    status: 'Pendiente',
    priority: 'Normal',
    notes: 'Entrega en mostrador para servicio de brunch.',
    specialNotes: 'Entrega en mostrador para servicio de brunch.',
    remind24hBefore: true,
    remind2hBefore: false,
    notify24hBefore: true,
    notify2hBefore: false,
    createdAt: '2026-10-14'
  },
  {
    id: 'ord-3',
    customerName: 'Julieta Gomez',
    customerPhone: '+54 9 11 6721-9904',
    phone: '+54 9 11 6721-9904',
    recipeId: 'rec-1',
    productName: 'Tarta de Frutos Rojos',
    quantity: 1,
    deliveryDate: '18 Octubre',
    deliveryTime: '14:30',
    totalPrice: 2800.00,
    depositPaid: 1400.00,
    status: 'Pendiente',
    priority: 'Normal',
    notes: 'Para festejo de cumpleaños. Agregar velita y cartelito "Feliz Cumple Mamá".',
    specialNotes: 'Para festejo de cumpleaños. Agregar velita y cartelito "Feliz Cumple Mamá".',
    remind24hBefore: true,
    remind2hBefore: true,
    notify24hBefore: true,
    notify2hBefore: true,
    createdAt: '2026-10-12'
  },
  {
    id: 'ord-4',
    customerName: 'Carlos Ruiz',
    customerPhone: '+54 9 11 8834-0019',
    phone: '+54 9 11 8834-0019',
    recipeId: 'rec-5',
    productName: 'Box Desayuno Premium',
    quantity: 1,
    deliveryDate: '20 Octubre',
    deliveryTime: '08:30',
    totalPrice: 12500.00,
    depositPaid: 12500.00,
    status: 'Listo',
    priority: 'Normal',
    notes: 'Sorpresa de aniversario. Incluir café descafeinado y notas en sobre cerrado.',
    specialNotes: 'Sorpresa de aniversario. Incluir café descafeinado y notas en sobre cerrado.',
    remind24hBefore: true,
    remind2hBefore: true,
    notify24hBefore: true,
    notify2hBefore: true,
    createdAt: '2026-10-13'
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: 'tx-1',
    date: '24 Oct',
    fullDate: '2026-10-24',
    description: 'Venta: Tarta de Bodas (3 Pisos)',
    category: 'Ventas',
    type: 'income',
    amount: 850.00,
    notes: 'Cobro de saldo restante'
  },
  {
    id: 'tx-2',
    date: '22 Oct',
    fullDate: '2026-10-22',
    description: 'Gasto: Alquiler Local',
    category: 'Alquiler',
    type: 'expense',
    amount: 1200.00,
    notes: 'Pago mensual de taller de producción'
  },
  {
    id: 'tx-3',
    date: '20 Oct',
    fullDate: '2026-10-20',
    description: 'Compra: Insumos (Harina, Azúcar)',
    category: 'Insumos',
    type: 'expense',
    amount: 340.50,
    notes: 'Factura A-0002-881'
  },
  {
    id: 'tx-4',
    date: '18 Oct',
    fullDate: '2026-10-18',
    description: 'Venta: Docena Alfajores de Maicena',
    category: 'Ventas',
    type: 'income',
    amount: 45.00,
    notes: 'Pedido take-away'
  },
  {
    id: 'tx-5',
    date: '16 Oct',
    fullDate: '2026-10-16',
    description: 'Venta: Tarta de Frutos Rojos x2',
    category: 'Ventas',
    type: 'income',
    amount: 5600.00,
    notes: 'Clientes particulares'
  },
  {
    id: 'tx-6',
    date: '14 Oct',
    fullDate: '2026-10-14',
    description: 'Gasto: Packaging y Cajas con Visor',
    category: 'Packaging',
    type: 'expense',
    amount: 300.00,
    notes: 'Reposición mensual de cajas'
  }
];

export const initialBreakEven = {
  fixedCosts: 82500,
  averageSalePrice: 1850,
  averageVariableCost: 650,
  unitsTarget: 150
};
