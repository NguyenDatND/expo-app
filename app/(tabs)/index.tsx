import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useNotifications } from '@/contexts/NotificationContext';
import { useSafeArea } from '@/hooks/use-safe-area';
import { useThemeColor } from '@/hooks/use-theme-color';
import { dashboardApi } from '@/services/mockApi';
import { DashboardStats, Order } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DashboardScreen() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const router = useRouter();
  const { user, logout } = useAuth();
  const { paddingTop } = useSafeArea();
  const { unreadCount } = useNotifications();

  const loadStats = async () => {
    try {
      const data = await dashboardApi.getStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load dashboard stats:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadStats();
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

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor }, styles.center]}>
        <ActivityIndicator size="large" color={tintColor} />
      </View>
    );
  }

  if (!stats) {
    return (
      <View style={[styles.container, { backgroundColor }, styles.center]}>
        <Text style={{ color: textColor }}>Failed to load dashboard</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={[styles.header, { paddingTop: paddingTop + 20 }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.headerTitle, { color: textColor }]}>Dashboard</Text>
            <Text style={[styles.headerSubtitle, { color: textColor }]}>Overview of your store</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={[styles.userName, { color: textColor }]}>{user?.name}</Text>
            <Button
              title="Logout"
              onPress={async () => {
                await logout();
                router.replace('/login');
              }}
              variant="outline"
              style={styles.logoutButton}
            />
          </View>
        </View>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <View style={styles.statRow}>
            <View style={[styles.statIcon, { backgroundColor: tintColor + '20' }]}>
              <Ionicons name="cash-outline" size={24} color={tintColor} />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: textColor }]}>
                {formatCurrency(stats.totalRevenue)}
              </Text>
              <Text style={[styles.statLabel, { color: textColor }]}>Total Revenue</Text>
              <Text style={[styles.statChange, { color: '#28a745' }]}>
                +{stats.revenueChange}%
              </Text>
            </View>
          </View>
        </Card>

        <Card style={styles.statCard}>
          <View style={styles.statRow}>
            <View style={[styles.statIcon, { backgroundColor: '#28a74520' }]}>
              <Ionicons name="receipt-outline" size={24} color="#28a745" />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: textColor }]}>{stats.totalOrders}</Text>
              <Text style={[styles.statLabel, { color: textColor }]}>Total Orders</Text>
              <Text style={[styles.statChange, { color: '#28a745' }]}>
                +{stats.ordersChange}%
              </Text>
            </View>
          </View>
        </Card>

        <Card style={styles.statCard}>
          <View style={styles.statRow}>
            <View style={[styles.statIcon, { backgroundColor: '#ffc10720' }]}>
              <Ionicons name="cube-outline" size={24} color="#ffc107" />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: textColor }]}>{stats.totalProducts}</Text>
              <Text style={[styles.statLabel, { color: textColor }]}>Products</Text>
              <Text style={[styles.statChange, { color: '#28a745' }]}>
                +{stats.productsChange}%
              </Text>
            </View>
          </View>
        </Card>

        <Card style={styles.statCard}>
          <View style={styles.statRow}>
            <View style={[styles.statIcon, { backgroundColor: '#17a2b820' }]}>
              <Ionicons name="people-outline" size={24} color="#17a2b8" />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: textColor }]}>{stats.totalCustomers}</Text>
              <Text style={[styles.statLabel, { color: textColor }]}>Customers</Text>
              <Text style={[styles.statChange, { color: '#28a745' }]}>
                +{stats.customersChange}%
              </Text>
            </View>
          </View>
        </Card>
      </View>

      {/* Recent Orders */}
      <Card title="Recent Orders" style={styles.section}>
        {stats.recentOrders.map((order) => (
          <TouchableOpacity
            key={order.id}
            style={styles.orderItem}
            onPress={() => router.push(`/orders/${order.id}`)}
          >
            <View style={styles.orderHeader}>
              <Text style={[styles.orderNumber, { color: textColor }]}>
                {order.orderNumber}
              </Text>
              <Badge
                text={order.status}
                variant={getStatusBadgeVariant(order.status) as any}
              />
            </View>
            <Text style={[styles.orderCustomer, { color: textColor }]}>
              {order.customerName}
            </Text>
            <View style={styles.orderFooter}>
              <Text style={[styles.orderDate, { color: textColor }]}>
                {formatDate(order.createdAt)}
              </Text>
              <Text style={[styles.orderTotal, { color: tintColor }]}>
                {formatCurrency(order.total)}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </Card>

      {/* Top Products */}
      <Card title="Top Products" style={styles.section}>
        {stats.topProducts.map((product) => (
          <TouchableOpacity
            key={product.id}
            style={styles.productItem}
            onPress={() => router.push(`/products/${product.id}`)}
          >
            <View style={styles.productInfo}>
              <Text style={[styles.productName, { color: textColor }]}>{product.name}</Text>
              <Text style={[styles.productCategory, { color: textColor }]}>
                {product.categoryName}
              </Text>
            </View>
            <View style={styles.productStats}>
              <Text style={[styles.productStock, { color: textColor }]}>
                Stock: {product.stock}
              </Text>
              <Text style={[styles.productPrice, { color: tintColor }]}>
                {formatCurrency(product.price)}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  userInfo: {
    alignItems: 'flex-end',
  },
  userName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  logoutButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    minHeight: 32,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  statCard: {
    width: '47%',
    marginVertical: 0,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  statChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  orderItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '600',
  },
  orderCustomer: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 8,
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
    fontSize: 16,
    fontWeight: '600',
  },
  productItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  productInfo: {
    marginBottom: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 12,
    opacity: 0.6,
  },
  productStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productStock: {
    fontSize: 14,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '600',
  },
});

