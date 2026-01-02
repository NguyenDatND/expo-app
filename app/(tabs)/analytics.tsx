import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, ActivityIndicator } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useSafeArea } from '@/hooks/use-safe-area';
import { Card } from '@/components/ui/card';
import { dashboardApi, ordersApi, productsApi } from '@/services/mockApi';
import { Order, Product } from '@/types';
import { Ionicons } from '@expo/vector-icons';

interface AnalyticsData {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  ordersByStatus: Record<string, number>;
  topSellingProducts: Array<{ product: Product; sales: number }>;
  revenueByMonth: Array<{ month: string; revenue: number }>;
  ordersByMonth: Array<{ month: string; orders: number }>;
}

export default function AnalyticsScreen() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const { paddingTop } = useSafeArea();

  const loadAnalytics = async () => {
    try {
      const [stats, orders, products] = await Promise.all([
        dashboardApi.getStats(),
        ordersApi.getAll(),
        productsApi.getAll(),
      ]);

      // Calculate analytics
      const paidOrders = orders.filter(o => o.paymentStatus === 'paid');
      const totalRevenue = paidOrders.reduce((sum, o) => sum + o.total, 0);
      const averageOrderValue = paidOrders.length > 0 ? totalRevenue / paidOrders.length : 0;

      // Orders by status
      const ordersByStatus: Record<string, number> = {};
      orders.forEach(order => {
        ordersByStatus[order.status] = (ordersByStatus[order.status] || 0) + 1;
      });

      // Top selling products (mock calculation)
      const topSellingProducts = products
        .slice(0, 5)
        .map(product => ({
          product,
          sales: Math.floor(Math.random() * 100) + 10, // Mock sales data
        }))
        .sort((a, b) => b.sales - a.sales);

      // Revenue by month (last 6 months)
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      const revenueByMonth = months.map((month, index) => ({
        month,
        revenue: totalRevenue * (0.8 + Math.random() * 0.4), // Mock data
      }));

      const ordersByMonth = months.map((month, index) => ({
        month,
        orders: Math.floor(orders.length * (0.8 + Math.random() * 0.4)), // Mock data
      }));

      setAnalytics({
        totalRevenue,
        totalOrders: orders.length,
        averageOrderValue,
        ordersByStatus,
        topSellingProducts,
        revenueByMonth,
        ordersByMonth,
      });
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadAnalytics();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return '#28a745';
      case 'shipped':
        return '#17a2b8';
      case 'processing':
        return '#ffc107';
      case 'pending':
        return '#6c757d';
      case 'cancelled':
        return '#dc3545';
      default:
        return tintColor;
    }
  };

  const getMaxValue = (data: Array<{ revenue?: number; orders?: number }>) => {
    return Math.max(...data.map(d => d.revenue || d.orders || 0), 1);
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor }, styles.center]}>
        <ActivityIndicator size="large" color={tintColor} />
      </View>
    );
  }

  if (!analytics) {
    return (
      <View style={[styles.container, { backgroundColor }, styles.center]}>
        <Text style={{ color: textColor }}>Failed to load analytics</Text>
      </View>
    );
  }

  const maxRevenue = getMaxValue(analytics.revenueByMonth);
  const maxOrders = getMaxValue(analytics.ordersByMonth);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={[styles.header, { paddingTop: paddingTop + 20 }]}>
        <Text style={[styles.headerTitle, { color: textColor }]}>Analytics & Reports</Text>
        <Text style={[styles.headerSubtitle, { color: textColor }]}>Detailed insights</Text>
      </View>

      {/* Key Metrics */}
      <View style={styles.metricsGrid}>
        <Card style={styles.metricCard}>
          <View style={[styles.metricIcon, { backgroundColor: tintColor + '20' }]}>
            <Ionicons name="cash-outline" size={24} color={tintColor} />
          </View>
          <Text style={[styles.metricValue, { color: textColor }]}>
            {formatCurrency(analytics.totalRevenue)}
          </Text>
          <Text style={[styles.metricLabel, { color: textColor }]}>Total Revenue</Text>
        </Card>

        <Card style={styles.metricCard}>
          <View style={[styles.metricIcon, { backgroundColor: '#28a74520' }]}>
            <Ionicons name="receipt-outline" size={24} color="#28a745" />
          </View>
          <Text style={[styles.metricValue, { color: textColor }]}>
            {analytics.totalOrders}
          </Text>
          <Text style={[styles.metricLabel, { color: textColor }]}>Total Orders</Text>
        </Card>

        <Card style={styles.metricCard}>
          <View style={[styles.metricIcon, { backgroundColor: '#17a2b820' }]}>
            <Ionicons name="stats-chart-outline" size={24} color="#17a2b8" />
          </View>
          <Text style={[styles.metricValue, { color: textColor }]}>
            {formatCurrency(analytics.averageOrderValue)}
          </Text>
          <Text style={[styles.metricLabel, { color: textColor }]}>Avg Order Value</Text>
        </Card>
      </View>

      {/* Orders by Status */}
      <Card title="Orders by Status" style={styles.section}>
        {Object.entries(analytics.ordersByStatus).map(([status, count]) => (
          <View key={status} style={styles.statusRow}>
            <View style={styles.statusInfo}>
              <View style={[styles.statusDot, { backgroundColor: getStatusColor(status) }]} />
              <Text style={[styles.statusText, { color: textColor }]}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Text>
            </View>
            <Text style={[styles.statusCount, { color: textColor }]}>{count}</Text>
          </View>
        ))}
      </Card>

      {/* Revenue Chart */}
      <Card title="Revenue Trend (Last 6 Months)" style={styles.section}>
        <View style={styles.chartContainer}>
          {analytics.revenueByMonth.map((item, index) => (
            <View key={index} style={styles.chartBarContainer}>
              <View style={styles.chartBarWrapper}>
                <View
                  style={[
                    styles.chartBar,
                    {
                      height: `${(item.revenue / maxRevenue) * 100}%`,
                      backgroundColor: tintColor,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.chartLabel, { color: textColor }]}>{item.month}</Text>
              <Text style={[styles.chartValue, { color: textColor }]}>
                {formatCurrency(item.revenue)}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      {/* Orders Chart */}
      <Card title="Orders Trend (Last 6 Months)" style={styles.section}>
        <View style={styles.chartContainer}>
          {analytics.ordersByMonth.map((item, index) => (
            <View key={index} style={styles.chartBarContainer}>
              <View style={styles.chartBarWrapper}>
                <View
                  style={[
                    styles.chartBar,
                    {
                      height: `${(item.orders / maxOrders) * 100}%`,
                      backgroundColor: '#28a745',
                    },
                  ]}
                />
              </View>
              <Text style={[styles.chartLabel, { color: textColor }]}>{item.month}</Text>
              <Text style={[styles.chartValue, { color: textColor }]}>{item.orders}</Text>
            </View>
          ))}
        </View>
      </Card>

      {/* Top Selling Products */}
      <Card title="Top Selling Products" style={styles.section}>
        {analytics.topSellingProducts.map((item, index) => (
          <View key={item.product.id} style={styles.productRow}>
            <View style={styles.productRank}>
              <Text style={[styles.rankText, { color: tintColor }]}>#{index + 1}</Text>
            </View>
            <View style={styles.productInfo}>
              <Text style={[styles.productName, { color: textColor }]}>
                {item.product.name}
              </Text>
              <Text style={[styles.productSales, { color: textColor }]}>
                {item.sales} sales
              </Text>
            </View>
            <Text style={[styles.productRevenue, { color: tintColor }]}>
              {formatCurrency(item.product.price * item.sales)}
            </Text>
          </View>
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
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  metricCard: {
    width: '47%',
    marginVertical: 0,
    alignItems: 'center',
  },
  metricIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  section: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  statusInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 16,
    textTransform: 'capitalize',
  },
  statusCount: {
    fontSize: 16,
    fontWeight: '600',
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 200,
    marginTop: 16,
  },
  chartBarContainer: {
    flex: 1,
    alignItems: 'center',
  },
  chartBarWrapper: {
    width: '80%',
    height: 150,
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  chartBar: {
    width: '100%',
    minHeight: 4,
    borderRadius: 4,
  },
  chartLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  chartValue: {
    fontSize: 10,
    opacity: 0.7,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  productRank: {
    width: 40,
    alignItems: 'center',
  },
  rankText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  productSales: {
    fontSize: 12,
    opacity: 0.7,
  },
  productRevenue: {
    fontSize: 16,
    fontWeight: '600',
  },
});

