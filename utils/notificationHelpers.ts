// Notification helpers for triggering notifications based on events
import { notificationService } from '@/services/notificationService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Notification } from '@/types/notifications';

const NOTIFICATIONS_STORAGE_KEY = '@notifications';

/**
 * Add a notification to storage
 */
async function addNotificationToStorage(notification: Notification): Promise<void> {
  try {
    const stored = await AsyncStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    const notifications: Notification[] = stored ? JSON.parse(stored) : [];
    notifications.unshift(notification);
    await AsyncStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifications));
  } catch (error) {
    console.error('Error adding notification to storage:', error);
  }
}

/**
 * Send notification for new order
 */
export async function notifyNewOrder(orderId: string, orderNumber: string, customerName: string, total: number): Promise<void> {
  try {
    const title = 'New Order Received';
    const body = `Order ${orderNumber} from ${customerName} - $${total.toFixed(2)}`;
    
    await notificationService.scheduleLocalNotification(title, body, {
      type: 'order',
      orderId,
    });

    const notification: Notification = {
      id: Date.now().toString(),
      title,
      body,
      type: 'order',
      data: { orderId },
      read: false,
      createdAt: new Date().toISOString(),
    };

    await addNotificationToStorage(notification);
  } catch (error) {
    console.error('Error sending new order notification:', error);
  }
}

/**
 * Send notification for low stock
 */
export async function notifyLowStock(productId: string, productName: string, stock: number): Promise<void> {
  try {
    const title = 'Low Stock Alert';
    const body = `${productName} is running low (${stock} units remaining)`;
    
    await notificationService.scheduleLocalNotification(title, body, {
      type: 'inventory',
      productId,
    });

    const notification: Notification = {
      id: Date.now().toString(),
      title,
      body,
      type: 'inventory',
      data: { productId },
      read: false,
      createdAt: new Date().toISOString(),
    };

    await addNotificationToStorage(notification);
  } catch (error) {
    console.error('Error sending low stock notification:', error);
  }
}

/**
 * Send notification for out of stock
 */
export async function notifyOutOfStock(productId: string, productName: string): Promise<void> {
  try {
    const title = 'Out of Stock';
    const body = `${productName} is out of stock`;
    
    await notificationService.scheduleLocalNotification(title, body, {
      type: 'inventory',
      productId,
    });

    const notification: Notification = {
      id: Date.now().toString(),
      title,
      body,
      type: 'inventory',
      data: { productId },
      read: false,
      createdAt: new Date().toISOString(),
    };

    await addNotificationToStorage(notification);
  } catch (error) {
    console.error('Error sending out of stock notification:', error);
  }
}

/**
 * Send notification for order status change
 */
export async function notifyOrderStatusChange(orderId: string, orderNumber: string, status: string): Promise<void> {
  try {
    const title = 'Order Status Updated';
    const body = `Order ${orderNumber} is now ${status}`;
    
    await notificationService.scheduleLocalNotification(title, body, {
      type: 'order',
      orderId,
    });

    const notification: Notification = {
      id: Date.now().toString(),
      title,
      body,
      type: 'order',
      data: { orderId },
      read: false,
      createdAt: new Date().toISOString(),
    };

    await addNotificationToStorage(notification);
  } catch (error) {
    console.error('Error sending order status notification:', error);
  }
}

/**
 * Send notification for new product
 */
export async function notifyNewProduct(productId: string, productName: string): Promise<void> {
  try {
    const title = 'New Product Added';
    const body = `${productName} has been added to the catalog`;
    
    await notificationService.scheduleLocalNotification(title, body, {
      type: 'product',
      productId,
    });

    const notification: Notification = {
      id: Date.now().toString(),
      title,
      body,
      type: 'product',
      data: { productId },
      read: false,
      createdAt: new Date().toISOString(),
    };

    await addNotificationToStorage(notification);
  } catch (error) {
    console.error('Error sending new product notification:', error);
  }
}

