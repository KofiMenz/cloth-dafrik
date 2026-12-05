import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { designerById, formatPrice, type Product } from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

export function ProductCard({ product, width }: { product: Product; width?: number }) {
  const { currency, wishlist, toggleWishlist, addToCart } = useStore();
  const saved = wishlist.includes(product.id);
  const designer = designerById(product.designerId);

  return (
    <View style={[styles.card, width != null && { width }]}>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push(`/product/${product.id}`)}
        style={({ pressed }) => [pressed && { opacity: 0.92 }]}>
        <View style={styles.imageWrap}>
          <Image source={product.images[0]} style={styles.image} contentFit="cover" transition={250} />
          <View style={styles.imageBadge}>
            <Text style={styles.imageBadgeText}>{product.availability}</Text>
          </View>
        </View>
        <Text style={styles.brand} numberOfLines={1}>
          {designer.brand}
        </Text>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.country}>{product.country}</Text>
          <Text style={styles.price}>{formatPrice(product.price, currency)}</Text>
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={saved ? 'Remove from wishlist' : 'Save to wishlist'}
        hitSlop={8}
        onPress={() => toggleWishlist(product.id)}
        style={styles.heart}>
        <Ionicons
          name={saved ? 'heart' : 'heart-outline'}
          size={16}
          color={saved ? colors.burgundy : colors.ink}
        />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Add ${product.name} to bag`}
        onPress={() => addToCart(product, product.sizes[0], product.colours[0])}
        style={({ pressed }) => [styles.quickAdd, pressed && { opacity: 0.7 }]}>
        <Ionicons name="add" size={13} color={colors.ink} />
        <Text style={styles.quickAddText}>Quick add</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 26 },
  imageWrap: {
    borderRadius: layout.radius,
    overflow: 'hidden',
    backgroundColor: colors.ivoryDeep,
    aspectRatio: 0.78,
  },
  image: { width: '100%', height: '100%' },
  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(247,241,229,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  imageBadge: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    backgroundColor: 'rgba(11,10,9,0.82)',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  imageBadgeText: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8,
    letterSpacing: 0.9,
    textTransform: 'uppercase',
    color: colors.ivory,
  },
  brand: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.muted,
    marginTop: 10,
  },
  name: { fontFamily: fonts.display, fontSize: 18.5, color: colors.ink, marginTop: 2 },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 3 },
  country: { fontFamily: fonts.body, fontSize: 11, color: colors.muted },
  price: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 12.5, color: colors.ink },
  quickAdd: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    alignSelf: 'flex-start',
    marginTop: 7,
  },
  quickAddText: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 10,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.muted,
  },
});
