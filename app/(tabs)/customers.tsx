import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, ActivityIndicator, TouchableOpacity, TextInput } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useSafeArea } from '@/hooks/use-safe-area';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { customersApi } from '@/services/mockApi';
import { Customer } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function CustomersScreen() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const borderColor = useThemeColor({}, 'icon');
  const router = useRouter();
  const { paddingTop } = useSafeArea();

  const loadCustomers = async () => {
    try {
      const data = await customersApi.getAll();
      setCustomers(data);
    } catch (error) {
      console.error('Failed to load customers:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadCustomers();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
        <Text style={[styles.headerTitle, { color: textColor }]}>Customers</Text>
      </View>

      <View style={[styles.searchContainer, { borderColor }]}>
        <Ionicons name="search-outline" size={20} color={borderColor} style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, { color: textColor }]}
          placeholder="Search customers..."
          placeholderTextColor={borderColor}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {filteredCustomers.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Text style={[styles.emptyText, { color: textColor }]}>
              {searchQuery ? 'No customers found' : 'No customers available'}
            </Text>
          </Card>
        ) : (
          filteredCustomers.map((customer) => (
            <TouchableOpacity
              key={customer.id}
              onPress={() => router.push(`/customers/${customer.id}`)}
            >
              <Card style={styles.customerCard}>
                <View style={styles.customerHeader}>
                  <View style={[styles.avatar, { backgroundColor: tintColor + '20' }]}>
                    <Text style={[styles.avatarText, { color: tintColor }]}>
                      {customer.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.customerInfo}>
                    <Text style={[styles.customerName, { color: textColor }]}>
                      {customer.name}
                    </Text>
                    <Text style={[styles.customerEmail, { color: textColor }]}>
                      {customer.email}
                    </Text>
                    <Text style={[styles.customerPhone, { color: textColor }]}>
                      {customer.phone}
                    </Text>
                  </View>
                  <Badge
                    text={customer.status}
                    variant={customer.status === 'active' ? 'success' : 'default'}
                  />
                </View>
                <View style={styles.customerStats}>
                  <View style={styles.statItem}>
                    <Text style={[styles.statValue, { color: tintColor }]}>
                      {customer.totalOrders}
                    </Text>
                    <Text style={[styles.statLabel, { color: textColor }]}>Orders</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={[styles.statValue, { color: tintColor }]}>
                      {formatCurrency(customer.totalSpent)}
                    </Text>
                    <Text style={[styles.statLabel, { color: textColor }]}>Total Spent</Text>
                  </View>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  scrollView: {
    flex: 1,
  },
  customerCard: {
    marginHorizontal: 20,
    marginBottom: 12,
  },
  customerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  customerEmail: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 2,
  },
  customerPhone: {
    fontSize: 14,
    opacity: 0.7,
  },
  customerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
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

