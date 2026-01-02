import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as Notifications from 'expo-notifications';
import { Notification } from '@/types/notifications';
import { notificationService } from '@/services/notificationService';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  registerForPushNotifications: () => Promise<boolean>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  clearAllNotifications: () => Promise<void>;
  sendTestNotification: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const NOTIFICATIONS_STORAGE_KEY = '@notifications';

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  // Load notifications from storage
  useEffect(() => {
    loadNotifications();
    setupNotificationListeners();
    initializeNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const stored = await AsyncStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
      if (stored) {
        setNotifications(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveNotifications = async (newNotifications: Notification[]) => {
    try {
      await AsyncStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(newNotifications));
      setNotifications(newNotifications);
    } catch (error) {
      console.error('Error saving notifications:', error);
    }
  };

  const setupNotificationListeners = () => {
    // Handle notification received while app is in foreground
    const foregroundSubscription = Notifications.addNotificationReceivedListener(
      (notification) => {
        const newNotification: Notification = {
          id: notification.request.identifier || Date.now().toString(),
          title: notification.request.content.title || '',
          body: notification.request.content.body || '',
          type: (notification.request.content.data?.type as any) || 'system',
          data: notification.request.content.data,
          read: false,
          createdAt: new Date().toISOString(),
        };

        setNotifications((prev) => {
          const updated = [newNotification, ...prev];
          saveNotifications(updated);
          return updated;
        });
      }
    );

    // Handle notification tapped/opened
    const responseSubscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const notification = response.notification;
        // Handle navigation based on notification data
        console.log('Notification tapped:', notification);
      }
    );

    return () => {
      foregroundSubscription.remove();
      responseSubscription.remove();
    };
  };

  const initializeNotifications = async () => {
    try {
      await notificationService.configureAndroidChannel();
      await notificationService.requestPermissions();
    } catch (error) {
      console.error('Error initializing notifications:', error);
    }
  };

  const registerForPushNotifications = async (): Promise<boolean> => {
    try {
      const hasPermission = await notificationService.requestPermissions();
      if (hasPermission) {
        const token = await notificationService.getExpoPushToken();
        console.log('Expo Push Token:', token);
        return !!token;
      }
      return false;
    } catch (error) {
      console.error('Error registering for push notifications:', error);
      return false;
    }
  };

  const markAsRead = async (id: string) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    await saveNotifications(updated);
  };

  const markAllAsRead = async () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    await saveNotifications(updated);
    await notificationService.clearBadge();
  };

  const deleteNotification = async (id: string) => {
    const updated = notifications.filter((n) => n.id !== id);
    await saveNotifications(updated);
  };

  const clearAllNotifications = async () => {
    await saveNotifications([]);
    await notificationService.clearBadge();
  };

  const sendTestNotification = async () => {
    try {
      await notificationService.scheduleLocalNotification(
        'Test Notification',
        'This is a test notification from CMS App',
        { type: 'system' }
      );
    } catch (error) {
      console.error('Error sending test notification:', error);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Update badge count
  useEffect(() => {
    notificationService.setBadgeCount(unreadCount);
  }, [unreadCount]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        loading,
        registerForPushNotifications,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        clearAllNotifications,
        sendTestNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

