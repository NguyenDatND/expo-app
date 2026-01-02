import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useSafeArea } from '@/hooks/use-safe-area';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { categoriesApi } from '@/services/mockApi';
import { Category } from '@/types';
import { Ionicons } from '@expo/vector-icons';

export default function CategoriesScreen() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const { paddingTop } = useSafeArea();

  const loadCategories = async () => {
    try {
      const data = await categoriesApi.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Failed to load categories:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadCategories();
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
        <Text style={[styles.headerTitle, { color: textColor }]}>Categories</Text>
        <Button
          title="Add Category"
          onPress={() => {
            // TODO: Navigate to add category screen
            console.log('Add category');
          }}
          style={styles.addButton}
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {categories.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Text style={[styles.emptyText, { color: textColor }]}>
              No categories available
            </Text>
          </Card>
        ) : (
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <Card key={category.id} style={styles.categoryCard}>
                <View style={[styles.categoryIcon, { backgroundColor: tintColor + '20' }]}>
                  <Ionicons name="grid-outline" size={32} color={tintColor} />
                </View>
                <Text style={[styles.categoryName, { color: textColor }]}>
                  {category.name}
                </Text>
                <Text style={[styles.categoryDescription, { color: textColor }]} numberOfLines={2}>
                  {category.description}
                </Text>
                <View style={styles.categoryFooter}>
                  <Text style={[styles.categoryCount, { color: tintColor }]}>
                    {category.productCount} products
                  </Text>
                </View>
              </Card>
            ))}
          </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  addButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minHeight: 36,
  },
  scrollView: {
    flex: 1,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryCard: {
    width: '47%',
    marginVertical: 0,
    alignItems: 'center',
  },
  categoryIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  categoryDescription: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: 12,
  },
  categoryFooter: {
    width: '100%',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  categoryCount: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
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

