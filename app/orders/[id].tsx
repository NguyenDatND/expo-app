import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useSafeArea } from '@/hooks/use-safe-area';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ordersApi } from '@/services/mockApi';
import { Order } from '@/types';
import { Ionicons } from '@expo/vector-icons';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const router = useRouter();
  const { paddingTop } = useSafeArea();

  useEffect(() => {
    if (id) {
      loadOrder();
    }
  }, [id]);

  const loadOrder = async () => {
    if (!id) return;
    try {
      const data = await ordersApi.getById(id);
      setOrder(data);
    } catch (error) {
      console.error('Failed to load order:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadgeVariant = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return 'success';
      case 'shipped':
        return 'info';
      case 'processing':
        return 'warning';
      case 'pending':
        return 'default';
      case 'cancelled':
        return 'danger';
      default:
        return 'default';
    }
  };

  const updateStatus = async (newStatus: Order['status']) => {
    if (!id) return;
    try {
      await ordersApi.updateStatus(id, newStatus);
      loadOrder();
    } catch (error) {
      console.error('Failed to update order status:', error);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor }, styles.center]}>
        <ActivityIndicator size="large" color={tintColor} />
      </View>
    );
  }

  if (!order) {
    return (
      <View style={[styles.container, { backgroundColor }, styles.center]}>
        <Text style={{ color: textColor }}>Order not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor }]}>
      <View style={[styles.header, { paddingTop: paddingTop + 20 }]}>
        <Button
          title="Back"
          onPress={() => router.back()}
          variant="outline"
          style={styles.backButton}
        />
      </View>

      <Card style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <View>
            <Text style={[styles.orderNumber, { color: textColor }]}>
              {order.orderNumber}
            </Text>
            <Text style={[styles.orderDate, { color: textColor }]}>
              {formatDate(order.createdAt)}
            </Text>
          </View>
          <View style={styles.badgesContainer}>
            <Badge
              text={order.status}
              variant={getStatusBadgeVariant(order.status) as any}
              style={styles.badge}
            />
            <Badge
              text={order.paymentStatus}
              variant={order.paymentStatus === 'paid' ? 'success' : 'warning'}
              style={styles.badge}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Customer Information</Text>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: textColor }]}>Name:</Text>
            <Text style={[styles.infoValue, { color: textColor }]}>{order.customerName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: textColor }]}>Email:</Text>
            <Text style={[styles.infoValue, { color: textColor }]}>{order.customerEmail}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Order Items</Text>
          {order.items.map((item, index) => (
            <View key={index} style={styles.orderItem}>
              <View style={styles.orderItemInfo}>
                <Text style={[styles.orderItemName, { color: textColor }]}>
                  {item.productName}
                </Text>
                <Text style={[styles.orderItemQuantity, { color: textColor }]}>
                  Quantity: {item.quantity}
                </Text>
              </View>
              <Text style={[styles.orderItemPrice, { color: tintColor }]}>
                {formatCurrency(item.total)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Shipping Address</Text>
          <Text style={[styles.address, { color: textColor }]}>
            {order.shippingAddress.street}{'\n'}
            {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}{'\n'}
            {order.shippingAddress.country}
          </Text>
        </View>

        <View style={styles.totalSection}>
          <Text style={[styles.totalLabel, { color: textColor }]}>Total Amount</Text>
          <Text style={[styles.totalValue, { color: tintColor }]}>
            {formatCurrency(order.total)}
          </Text>
        </View>

        <View style={styles.actions}>
          {order.status === 'pending' && (
            <Button
              title="Mark as Processing"
              onPress={() => updateStatus('processing')}
              style={styles.actionButton}
            />
          )}
          {order.status === 'processing' && (
            <Button
              title="Mark as Shipped"
              onPress={() => updateStatus('shipped')}
              style={styles.actionButton}
            />
          )}
          {order.status === 'shipped' && (
            <Button
              title="Mark as Delivered"
              onPress={() => updateStatus('delivered')}
              style={styles.actionButton}
            />
          )}
        </View>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 16,
    minHeight: 36,
  },
  orderCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  orderNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 14,
    opacity: 0.7,
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    marginBottom: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    opacity: 0.7,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  orderItemInfo: {
    flex: 1,
  },
  orderItemName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  orderItemQuantity: {
    fontSize: 14,
    opacity: 0.7,
  },
  orderItemPrice: {
    fontSize: 16,
    fontWeight: '600',
  },
  address: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginBottom: 24,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  actions: {
    gap: 12,
  },
  actionButton: {
    width: '100%',
  },
});

