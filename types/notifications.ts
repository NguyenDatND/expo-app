// Notification types

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: 'order' | 'product' | 'inventory' | 'system';
  data?: {
    orderId?: string;
    productId?: string;
    [key: string]: any;
  };
  read: boolean;
  createdAt: string;
}

export interface NotificationPermissionStatus {
  granted: boolean;
  canAskAgain: boolean;
}

