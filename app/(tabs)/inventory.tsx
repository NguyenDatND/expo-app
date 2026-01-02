import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useSafeArea } from '@/hooks/use-safe-area';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { inventoryApi } from '@/services/mockApi';
import { InventoryItem } from '@/types';
import { Ionicons } from '@expo/vector-icons';

export default function InventoryScreen() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const { paddingTop } = useSafeArea();

  const loadInventory = async () => {
    try {
      const data = await inventoryApi.getAll();
      setInventory(data);
    } catch (error) {
      console.error('Failed to load inventory:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadInventory();
  };

  const getStatusBadgeVariant = (status: InventoryItem['status']) => {
    switch (status) {
      case 'in_stock':
        return 'success';
      case 'low_stock':
        return 'warning';
      case 'out_of_stock':
        return 'danger';
      default:
        return 'default';
    }
  };

  const getStockColor = (item: InventoryItem) => {
    if (item.status === 'out_of_stock') return '#dc3545';
    if (item.status === 'low_stock') return '#ffc107';
    return '#28a745';
  };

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
        <Text style={[styles.headerTitle, { color: textColor }]}>Inventory</Text>
        <View style={styles.summary}>
          <Text style={[styles.summaryText, { color: textColor }]}>
            Total Items: {inventory.length}
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {inventory.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Text style={[styles.emptyText, { color: textColor }]}>
              No inventory items available
            </Text>
          </Card>
        ) : (
          inventory.map((item) => (
            <Card key={item.productId} style={styles.inventoryCard}>
              <View style={styles.inventoryHeader}>
                <View style={styles.productInfo}>
                  <Text style={[styles.productName, { color: textColor }]}>
                    {item.productName}
                  </Text>
                  <Text style={[styles.productSku, { color: textColor }]}>
                    SKU: {item.sku}
                  </Text>
                </View>
                <Badge
                  text={item.status.replace('_', ' ')}
                  variant={getStatusBadgeVariant(item.status) as any}
                />
              </View>
              <View style={styles.stockInfo}>
                <View style={styles.stockItem}>
                  <Text style={[styles.stockLabel, { color: textColor }]}>Current Stock</Text>
                  <Text style={[styles.stockValue, { color: getStockColor(item) }]}>
                    {item.currentStock}
                  </Text>
                </View>
                <View style={styles.stockItem}>
                  <Text style={[styles.stockLabel, { color: textColor }]}>Available</Text>
                  <Text style={[styles.stockValue, { color: getStockColor(item) }]}>
                    {item.availableStock}
                  </Text>
                </View>
                <View style={styles.stockItem}>
                  <Text style={[styles.stockLabel, { color: textColor }]}>Threshold</Text>
                  <Text style={[styles.stockValue, { color: textColor }]}>
                    {item.lowStockThreshold}
                  </Text>
                </View>
              </View>
              {item.status === 'low_stock' && (
                <View style={[styles.warningBanner, { backgroundColor: '#fff3cd' }]}>
                  <Ionicons name="warning-outline" size={16} color="#856404" />
                  <Text style={[styles.warningText, { color: '#856404' }]}>
                    Low stock warning
                  </Text>
                </View>
              )}
              {item.status === 'out_of_stock' && (
                <View style={[styles.warningBanner, { backgroundColor: '#f8d7da' }]}>
                  <Ionicons name="alert-circle-outline" size={16} color="#721c24" />
                  <Text style={[styles.warningText, { color: '#721c24' }]}>
                    Out of stock
                  </Text>
                </View>
              )}
            </Card>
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
    marginBottom: 8,
  },
  summary: {
    marginTop: 8,
  },
  summaryText: {
    fontSize: 14,
    opacity: 0.7,
  },
  scrollView: {
    flex: 1,
  },
  inventoryCard: {
    marginHorizontal: 20,
    marginBottom: 12,
  },
  inventoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  productInfo: {
    flex: 1,
    marginRight: 12,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  productSku: {
    fontSize: 12,
    opacity: 0.6,
  },
  stockInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  stockItem: {
    alignItems: 'center',
  },
  stockLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  stockValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    gap: 8,
  },
  warningText: {
    fontSize: 14,
    fontWeight: '500',
  },
  emptyCard: {
    marginHorizontal: 20,
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    opacity: 0.6,
  },
});

