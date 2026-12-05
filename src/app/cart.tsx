import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackHeader, Button, EmptyState, Screen } from '@/components/ui';
import { designerById, formatPrice, productById } from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

export default function CartScreen() {
  const { cart, removeLine, setQty, subtotal, currency } = useStore();
  const insets = useSafeAreaInsets();
  const itemCount = cart.reduce((n, l) => n + l.qty, 0);

  return (
    <Screen style={{ backgroundColor: colors.ivorySoft }}>
      <BackHeader title="Your bag" />
      {cart.length === 0 ? (
        <EmptyState
          icon="bag-outline"
          title="Your bag is empty"
          body="Pieces you choose from verified ateliers will collect here."
          action="Explore collections"
          onAction={() => router.replace('/(tabs)/explore')}
        />
      ) : (
        <>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 140 }}>
            <View style={styles.countRow}>
              <Text style={styles.countText}>
                {itemCount} {itemCount === 1 ? 'item' : 'items'} · ships from multiple ateliers
              </Text>
              <Text style={styles.countNote}>Order protection included</Text>
            </View>

            {cart.map((line) => {
              const product = productById(line.productId);
              if (!product) return null;
              const designer = designerById(product.designerId);
              return (
                <View key={line.key} style={styles.line}>
                  <Pressable onPress={() => router.push(`/product/${product.id}`)}>
                    <Image source={product.images[0]} style={styles.lineImage} contentFit="cover" />
                  </Pressable>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.lineBrand}>{designer.brand}</Text>
                    <Text style={styles.lineName} numberOfLines={1}>
                      {product.name}
                    </Text>
                    <Text style={styles.lineMeta}>
                      Size {line.size} · {line.colour}
                    </Text>
                    <Text style={styles.lineMeta}>{product.production}</Text>
                    <View style={styles.lineBottom}>
                      <View style={styles.stepper}>
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel="Decrease quantity"
                          onPress={() => (line.qty === 1 ? removeLine(line.key) : setQty(line.key, line.qty - 1))}
                          style={styles.stepButton}>
                          <Ionicons name="remove" size={14} color={colors.ink} />
                        </Pressable>
                        <Text style={styles.qty}>{line.qty}</Text>
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel="Increase quantity"
                          onPress={() => setQty(line.key, line.qty + 1)}
                          style={styles.stepButton}>
                          <Ionicons name="add" size={14} color={colors.ink} />
                        </Pressable>
                      </View>
                      <Text style={styles.linePrice}>{formatPrice(product.price * line.qty, currency)}</Text>
                    </View>
                  </View>
                  <Pressable
                    onPress={() => removeLine(line.key)}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel="Remove item"
                    style={styles.removeButton}>
                    <Ionicons name="close" size={15} color={colors.muted} />
                  </Pressable>
                </View>
              );
            })}

            <View style={styles.summary}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>{formatPrice(subtotal, currency)}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery</Text>
                <Text style={styles.summaryValue}>Calculated at checkout</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Customs & import</Text>
                <Text style={styles.summaryValue}>Shown per destination</Text>
              </View>
              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{formatPrice(subtotal, currency)}</Text>
              </View>
            </View>

            <View style={styles.demoNote}>
              <Ionicons name="information-circle-outline" size={14} color={colors.muted} />
              <Text style={styles.demoText}>
                Demo checkout. No payment is taken and no order is dispatched.
              </Text>
            </View>
          </ScrollView>

          <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.bottomTotal}>{formatPrice(subtotal, currency)}</Text>
              <Text style={styles.bottomMeta}>Delivery calculated next</Text>
            </View>
            <Button
              label="Checkout"
              icon="arrow-forward"
              onPress={() => router.push('/checkout')}
              style={{ flex: 1.3 }}
            />
          </View>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: layout.page,
    paddingBottom: 10,
  },
  countText: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  countNote: { fontFamily: fonts.body, fontSize: 9, color: colors.success },
  line: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: layout.page,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  lineImage: { width: 86, height: 108, borderRadius: 10, backgroundColor: colors.ivoryDeep },
  lineBrand: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8,
    letterSpacing: 1.3,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  lineName: { fontFamily: fonts.display, fontSize: 19, color: colors.ink, marginTop: 2 },
  lineMeta: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, marginTop: 2 },
  lineBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    paddingTop: 8,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.16)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  stepButton: { padding: 2 },
  qty: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 11, color: colors.ink, minWidth: 12, textAlign: 'center' },
  linePrice: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 12.5, color: colors.ink },
  removeButton: { padding: 4, alignSelf: 'flex-start' },
  summary: {
    marginTop: 18,
    marginHorizontal: layout.page,
    padding: 16,
    borderRadius: 14,
    backgroundColor: colors.ivory,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 9,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { fontFamily: fonts.body, fontSize: 11.5, color: colors.muted },
  summaryValue: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 11.5, color: colors.ink },
  totalRow: { borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 10, marginTop: 2 },
  totalLabel: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 13, color: colors.ink },
  totalValue: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 15, color: colors.ink },
  demoNote: {
    flexDirection: 'row',
    gap: 7,
    marginHorizontal: layout.page,
    marginTop: 14,
    alignItems: 'center',
  },
  demoText: { flex: 1, fontFamily: fonts.body, fontSize: 9.5, lineHeight: 14, color: colors.muted },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: layout.page,
    paddingTop: 12,
    backgroundColor: colors.ivorySoft,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  bottomTotal: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 17, color: colors.ink },
  bottomMeta: { fontFamily: fonts.body, fontSize: 9.5, color: colors.muted, marginTop: 1 },
});
