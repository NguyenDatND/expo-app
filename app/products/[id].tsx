import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useSafeArea } from '@/hooks/use-safe-area';
import { useThemeColor } from '@/hooks/use-theme-color';
import { productsApi } from '@/services/mockApi';
import { Product } from '@/types';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const router = useRouter();
  const { paddingTop } = useSafeArea();

  useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    if (!id) return;
    try {
      const data = await productsApi.getById(id);
      setProduct(data);
    } catch (error) {
      console.error('Failed to load product:', error);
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

  const getStatusBadgeVariant = (status: Product['status']) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'default';
      case 'out_of_stock':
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

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor }, styles.center]}>
        <Text style={{ color: textColor }}>Product not found</Text>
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

      <Card style={styles.imageCard}>
        <Image
          source={{ uri: product.images[0] || 'https://via.placeholder.com/300' }}
          style={styles.productImage}
          resizeMode="cover"
        />
      </Card>

      <Card style={styles.detailsCard}>
        <View style={styles.productHeader}>
          <View style={styles.productTitleContainer}>
            <Text style={[styles.productName, { color: textColor }]}>{product.name}</Text>
            <Text style={[styles.productSku, { color: textColor }]}>SKU: {product.sku}</Text>
          </View>
          <Badge
            text={product.status}
            variant={getStatusBadgeVariant(product.status) as any}
          />
        </View>

        <View style={styles.priceContainer}>
          {product.originalPrice && (
            <Text style={[styles.originalPrice, { color: textColor }]}>
              {formatCurrency(product.originalPrice)}
            </Text>
          )}
          <Text style={[styles.productPrice, { color: tintColor }]}>
            {formatCurrency(product.price)}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Description</Text>
          <Text style={[styles.description, { color: textColor }]}>
            {product.description}
          </Text>
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={[styles.infoLabel, { color: textColor }]}>Category</Text>
            <Text style={[styles.infoValue, { color: tintColor }]}>
              {product.categoryName}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={[styles.infoLabel, { color: textColor }]}>Stock</Text>
            <Text style={[styles.infoValue, { color: textColor }]}>
              {product.stock} units
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            title="Edit Product"
            onPress={() => {
              router.push(`/products/edit/${id}`);
            }}
            style={styles.actionButton}
          />
          <Button
            title="Delete"
            onPress={async () => {
              if (id) {
                await productsApi.delete(id);
                router.back();
              }
            }}
            variant="danger"
            style={styles.actionButton}
          />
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
  imageCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 0,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: 300,
  },
  detailsCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  productTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productSku: {
    fontSize: 14,
    opacity: 0.6,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 12,
  },
  originalPrice: {
    fontSize: 18,
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  productPrice: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.8,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginBottom: 24,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  actions: {
    gap: 12,
  },
  actionButton: {
    width: '100%',
  },
});

