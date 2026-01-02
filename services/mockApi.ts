// Mock API Service for CMS E-commerce
import { Product, Order, Customer, Category, DashboardStats, InventoryItem } from '@/types';

// Mock data storage
let mockProducts: Product[] = [];
let mockOrders: Order[] = [];
let mockCustomers: Customer[] = [];
let mockCategories: Category[] = [];

// Initialize mock data
const initializeMockData = () => {
  // Categories
  mockCategories = [
    {
      id: 'cat1',
      name: 'Electronics',
      description: 'Electronic devices and accessories',
      productCount: 15,
      createdAt: '2024-01-01T00:00:00Z',
    },
    {
      id: 'cat2',
      name: 'Clothing',
      description: 'Fashion and apparel',
      productCount: 25,
      createdAt: '2024-01-01T00:00:00Z',
    },
    {
      id: 'cat3',
      name: 'Home & Garden',
      description: 'Home improvement and garden supplies',
      productCount: 18,
      createdAt: '2024-01-01T00:00:00Z',
    },
    {
      id: 'cat4',
      name: 'Sports',
      description: 'Sports equipment and accessories',
      productCount: 12,
      createdAt: '2024-01-01T00:00:00Z',
    },
  ];

  // Products
  mockProducts = [
    {
      id: 'prod1',
      name: 'iPhone 15 Pro',
      description: 'Latest iPhone with advanced features',
      price: 999,
      originalPrice: 1099,
      categoryId: 'cat1',
      categoryName: 'Electronics',
      sku: 'IPH15PRO001',
      stock: 45,
      images: ['https://via.placeholder.com/300'],
      status: 'active',
      createdAt: '2024-01-15T00:00:00Z',
      updatedAt: '2024-01-15T00:00:00Z',
    },
    {
      id: 'prod2',
      name: 'Samsung Galaxy S24',
      description: 'Flagship Android smartphone',
      price: 899,
      categoryId: 'cat1',
      categoryName: 'Electronics',
      sku: 'SGS24001',
      stock: 32,
      images: ['https://via.placeholder.com/300'],
      status: 'active',
      createdAt: '2024-01-16T00:00:00Z',
      updatedAt: '2024-01-16T00:00:00Z',
    },
    {
      id: 'prod3',
      name: 'Nike Air Max',
      description: 'Comfortable running shoes',
      price: 129,
      categoryId: 'cat2',
      categoryName: 'Clothing',
      sku: 'NIKEAM001',
      stock: 78,
      images: ['https://via.placeholder.com/300'],
      status: 'active',
      createdAt: '2024-01-17T00:00:00Z',
      updatedAt: '2024-01-17T00:00:00Z',
    },
    {
      id: 'prod4',
      name: 'Adidas T-Shirt',
      description: 'Classic cotton t-shirt',
      price: 29,
      categoryId: 'cat2',
      categoryName: 'Clothing',
      sku: 'ADIDTS001',
      stock: 0,
      images: ['https://via.placeholder.com/300'],
      status: 'out_of_stock',
      createdAt: '2024-01-18T00:00:00Z',
      updatedAt: '2024-01-18T00:00:00Z',
    },
    {
      id: 'prod5',
      name: 'Garden Tool Set',
      description: 'Complete gardening tool collection',
      price: 79,
      categoryId: 'cat3',
      categoryName: 'Home & Garden',
      sku: 'GTS001',
      stock: 15,
      images: ['https://via.placeholder.com/300'],
      status: 'active',
      createdAt: '2024-01-19T00:00:00Z',
      updatedAt: '2024-01-19T00:00:00Z',
    },
    {
      id: 'prod6',
      name: 'Yoga Mat',
      description: 'Premium non-slip yoga mat',
      price: 39,
      categoryId: 'cat4',
      categoryName: 'Sports',
      sku: 'YM001',
      stock: 56,
      images: ['https://via.placeholder.com/300'],
      status: 'active',
      createdAt: '2024-01-20T00:00:00Z',
      updatedAt: '2024-01-20T00:00:00Z',
    },
  ];

  // Customers
  mockCustomers = [
    {
      id: 'cust1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+1234567890',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
      },
      totalOrders: 12,
      totalSpent: 2450,
      status: 'active',
      createdAt: '2024-01-01T00:00:00Z',
    },
    {
      id: 'cust2',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      phone: '+1234567891',
      address: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        country: 'USA',
      },
      totalOrders: 8,
      totalSpent: 1890,
      status: 'active',
      createdAt: '2024-01-02T00:00:00Z',
    },
    {
      id: 'cust3',
      name: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      phone: '+1234567892',
      address: {
        street: '789 Pine Rd',
        city: 'Chicago',
        state: 'IL',
        zipCode: '60601',
        country: 'USA',
      },
      totalOrders: 5,
      totalSpent: 650,
      status: 'active',
      createdAt: '2024-01-03T00:00:00Z',
    },
  ];

  // Orders
  mockOrders = [
    {
      id: 'ord1',
      orderNumber: 'ORD-2024-001',
      customerId: 'cust1',
      customerName: 'John Doe',
      customerEmail: 'john.doe@example.com',
      items: [
        {
          productId: 'prod1',
          productName: 'iPhone 15 Pro',
          quantity: 1,
          price: 999,
          total: 999,
        },
      ],
      total: 999,
      status: 'delivered',
      paymentStatus: 'paid',
      shippingAddress: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
      },
      createdAt: '2024-01-25T10:00:00Z',
      updatedAt: '2024-01-27T14:00:00Z',
    },
    {
      id: 'ord2',
      orderNumber: 'ORD-2024-002',
      customerId: 'cust2',
      customerName: 'Jane Smith',
      customerEmail: 'jane.smith@example.com',
      items: [
        {
          productId: 'prod3',
          productName: 'Nike Air Max',
          quantity: 2,
          price: 129,
          total: 258,
        },
        {
          productId: 'prod6',
          productName: 'Yoga Mat',
          quantity: 1,
          price: 39,
          total: 39,
        },
      ],
      total: 297,
      status: 'shipped',
      paymentStatus: 'paid',
      shippingAddress: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        country: 'USA',
      },
      createdAt: '2024-01-26T11:00:00Z',
      updatedAt: '2024-01-28T09:00:00Z',
    },
    {
      id: 'ord3',
      orderNumber: 'ORD-2024-003',
      customerId: 'cust3',
      customerName: 'Bob Johnson',
      customerEmail: 'bob.johnson@example.com',
      items: [
        {
          productId: 'prod5',
          productName: 'Garden Tool Set',
          quantity: 1,
          price: 79,
          total: 79,
        },
      ],
      total: 79,
      status: 'processing',
      paymentStatus: 'paid',
      shippingAddress: {
        street: '789 Pine Rd',
        city: 'Chicago',
        state: 'IL',
        zipCode: '60601',
        country: 'USA',
      },
      createdAt: '2024-01-27T15:00:00Z',
      updatedAt: '2024-01-27T15:00:00Z',
    },
    {
      id: 'ord4',
      orderNumber: 'ORD-2024-004',
      customerId: 'cust1',
      customerName: 'John Doe',
      customerEmail: 'john.doe@example.com',
      items: [
        {
          productId: 'prod2',
          productName: 'Samsung Galaxy S24',
          quantity: 1,
          price: 899,
          total: 899,
        },
      ],
      total: 899,
      status: 'pending',
      paymentStatus: 'pending',
      shippingAddress: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
      },
      createdAt: '2024-01-28T08:00:00Z',
      updatedAt: '2024-01-28T08:00:00Z',
    },
  ];
};

// Initialize on first load
initializeMockData();

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Products API
export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    await delay(500);
    return [...mockProducts];
  },
  getById: async (id: string): Promise<Product | null> => {
    await delay(300);
    return mockProducts.find(p => p.id === id) || null;
  },
  create: async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> => {
    await delay(500);
    const newProduct: Product = {
      ...product,
      id: `prod${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockProducts.push(newProduct);
    return newProduct;
  },
  update: async (id: string, updates: Partial<Product>): Promise<Product | null> => {
    await delay(500);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) return null;
    mockProducts[index] = {
      ...mockProducts[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return mockProducts[index];
  },
  delete: async (id: string): Promise<boolean> => {
    await delay(300);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) return false;
    mockProducts.splice(index, 1);
    return true;
  },
};

// Orders API
export const ordersApi = {
  getAll: async (): Promise<Order[]> => {
    await delay(500);
    return [...mockOrders].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },
  getById: async (id: string): Promise<Order | null> => {
    await delay(300);
    return mockOrders.find(o => o.id === id) || null;
  },
  updateStatus: async (id: string, status: Order['status']): Promise<Order | null> => {
    await delay(500);
    const index = mockOrders.findIndex(o => o.id === id);
    if (index === -1) return null;
    mockOrders[index] = {
      ...mockOrders[index],
      status,
      updatedAt: new Date().toISOString(),
    };
    return mockOrders[index];
  },
  updatePaymentStatus: async (id: string, paymentStatus: Order['paymentStatus']): Promise<Order | null> => {
    await delay(500);
    const index = mockOrders.findIndex(o => o.id === id);
    if (index === -1) return null;
    mockOrders[index] = {
      ...mockOrders[index],
      paymentStatus,
      updatedAt: new Date().toISOString(),
    };
    return mockOrders[index];
  },
};

// Customers API
export const customersApi = {
  getAll: async (): Promise<Customer[]> => {
    await delay(500);
    return [...mockCustomers];
  },
  getById: async (id: string): Promise<Customer | null> => {
    await delay(300);
    return mockCustomers.find(c => c.id === id) || null;
  },
};

// Categories API
export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    await delay(300);
    return [...mockCategories];
  },
  getById: async (id: string): Promise<Category | null> => {
    await delay(200);
    return mockCategories.find(c => c.id === id) || null;
  },
  create: async (category: Omit<Category, 'id' | 'createdAt' | 'productCount'>): Promise<Category> => {
    await delay(500);
    const newCategory: Category = {
      ...category,
      id: `cat${Date.now()}`,
      productCount: 0,
      createdAt: new Date().toISOString(),
    };
    mockCategories.push(newCategory);
    return newCategory;
  },
  update: async (id: string, updates: Partial<Category>): Promise<Category | null> => {
    await delay(500);
    const index = mockCategories.findIndex(c => c.id === id);
    if (index === -1) return null;
    mockCategories[index] = {
      ...mockCategories[index],
      ...updates,
    };
    return mockCategories[index];
  },
  delete: async (id: string): Promise<boolean> => {
    await delay(300);
    const index = mockCategories.findIndex(c => c.id === id);
    if (index === -1) return false;
    mockCategories.splice(index, 1);
    return true;
  },
};

// Dashboard API
export const dashboardApi = {
  getStats: async (): Promise<DashboardStats> => {
    await delay(600);
    const totalRevenue = mockOrders
      .filter(o => o.paymentStatus === 'paid')
      .reduce((sum, o) => sum + o.total, 0);
    const totalOrders = mockOrders.length;
    const totalProducts = mockProducts.length;
    const totalCustomers = mockCustomers.length;
    
    const recentOrders = [...mockOrders]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
    
    const topProducts = [...mockProducts]
      .sort((a, b) => b.stock - a.stock)
      .slice(0, 5);

    return {
      totalRevenue,
      totalOrders,
      totalProducts,
      totalCustomers,
      revenueChange: 12.5,
      ordersChange: 8.3,
      productsChange: 5.2,
      customersChange: 15.7,
      recentOrders,
      topProducts,
    };
  },
};

// Inventory API
export const inventoryApi = {
  getAll: async (): Promise<InventoryItem[]> => {
    await delay(500);
    return mockProducts.map(product => ({
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      currentStock: product.stock,
      reservedStock: 0,
      availableStock: product.stock,
      lowStockThreshold: 10,
      status: product.stock === 0 
        ? 'out_of_stock' 
        : product.stock < 10 
        ? 'low_stock' 
        : 'in_stock',
    }));
  },
  updateStock: async (productId: string, newStock: number): Promise<InventoryItem | null> => {
    await delay(500);
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return null;
    
    product.stock = newStock;
    product.updatedAt = new Date().toISOString();
    
    return {
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      currentStock: product.stock,
      reservedStock: 0,
      availableStock: product.stock,
      lowStockThreshold: 10,
      status: product.stock === 0 
        ? 'out_of_stock' 
        : product.stock < 10 
        ? 'low_stock' 
        : 'in_stock',
    };
  },
};

