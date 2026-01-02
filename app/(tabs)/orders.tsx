import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useSafeArea } from '@/hooks/use-safe-area';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ordersApi } from '@/services/mockApi';
import { Order } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function OrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | Order['status']>('all');
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const router = useRouter();
  const { paddingTop } = useSafeArea();

  const loadOrders = async () => {
    try {
      const data = await ordersApi.getAll();
      setOrders(data);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadOrders();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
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

  const getPaymentStatusBadgeVariant = (status: Order['paymentStatus']) => {
    switch (status) {
      case 'paid':
        return 'success';
      case 'pending':
        return 'warning';
      case 'refunded':
        return 'danger';
      default:
        return 'default';
    }
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter);

  const statusFilters: Array<'all' | Order['status']> = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'];

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor }, styles.center]}>
        <ActivityIndicator size="large" color={tintColor} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={[styles.header, { paddingTop: paddingTop + 20 }]}>
        <Text style={[styles.headerTitle, { color: textColor }]}>Orders</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {statusFilters.map((status) => (
          <TouchableOpacity
            key={status}
            style={[
              styles.filterButton,
              filter === status && { backgroundColor: tintColor },
            ]}
            onPress={() => setFilter(status)}
          >
            <Text
              style={[
                styles.filterText,
                { color: filter === status ? '#fff' : textColor },
              ]}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {filteredOrders.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Ionicons name="receipt-outline" size={64} color={textColor} style={{ opacity: 0.3 }} />
            <Text style={[styles.emptyText, { color: textColor }]}>
              No orders found
            </Text>
          </Card>
        ) : (
          filteredOrders.map((order) => (
            <TouchableOpacity
              key={order.id}
              onPress={() => router.push(`/orders/${order.id}`)}
            >
              <Card style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={[styles.orderNumber, { color: textColor }]}>
                      {order.orderNumber}
                    </Text>
                    <Text style={[styles.orderCustomer, { color: textColor }]}>
                      {order.customerName}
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
                      variant={getPaymentStatusBadgeVariant(order.paymentStatus) as any}
                      style={styles.badge}
                    />
                  </View>
                </View>
                <View style={styles.orderItems}>
                  <Text style={[styles.orderItemsLabel, { color: textColor }]}>
                    Items ({order.items.length}):
                  </Text>
                  {order.items.slice(0, 2).map((item, index) => (
                    <Text key={index} style={[styles.orderItem, { color: textColor }]}>
                      • {item.productName} x{item.quantity}
                    </Text>
                  ))}
                  {order.items.length > 2 && (
                    <Text style={[styles.orderItem, { color: textColor }]}>
                      +{order.items.length - 2} more items
                    </Text>
                  )}
                </View>
                <View style={styles.orderFooter}>
                  <Text style={[styles.orderDate, { color: textColor }]}>
                    {formatDate(order.createdAt)}
                  </Text>
                  <Text style={[styles.orderTotal, { color: tintColor }]}>
                    {formatCurrency(order.total)}
                  </Text>
                </View>
              </Card>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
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
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  filterContainer: {
    maxHeight: 50,
    marginBottom: 16,
  },
  filterContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#e9ecef',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  orderCard: {
    marginHorizontal: 20,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderNumber: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  orderCustomer: {
    fontSize: 14,
    opacity: 0.7,
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
  },
  badge: {
    marginBottom: 4,
  },
  orderItems: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  orderItemsLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
    opacity: 0.7,
  },
  orderItem: {
    fontSize: 14,
    marginBottom: 2,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderDate: {
    fontSize: 12,
    opacity: 0.6,
  },
  orderTotal: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyCard: {
    marginHorizontal: 20,
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    opacity: 0.6,
    marginTop: 16,
  },
});

