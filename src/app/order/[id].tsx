import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BackHeader, Badge, Button, Screen } from '@/components/ui';
import { formatPrice, orderMilestones, productById } from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { orders, currency, lastOrderId } = useStore();
  const order = orders.find((o) => o.id === id);
  const product = order ? productById(order.productId) : undefined;

  if (!order) {
    return (
      <Screen>
        <BackHeader title="Order" />
        <View style={{ padding: layout.page, gap: 14 }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 26, color: colors.ink }}>
            We could not find that order.
          </Text>
          <Button label="View all orders" onPress={() => router.replace('/orders')} />
        </View>
      </Screen>
    );
  }

  const justPlaced = lastOrderId === order.id;

  return (
    <Screen style={{ backgroundColor: colors.ivorySoft }}>
      <BackHeader title={`Order ${order.id}`} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        {justPlaced ? (
          <View style={styles.successBanner}>
            <View style={styles.successIcon}>
              <Ionicons name="checkmark" size={16} color={colors.ivory} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.successTitle}>Order placed</Text>
              <Text style={styles.successBody}>
                Demo order {order.id} created. No payment was taken and no goods will ship.
              </Text>
            </View>
          </View>
        ) : null}

        <View style={styles.head}>
          <Text style={styles.kicker}>Status</Text>
          <Text style={styles.title}>{orderMilestones[order.status]}</Text>
          <Badge
            label={product?.availability ?? (order.custom ? 'Custom commission' : 'Ready-made')}
            tone={
              (product?.availability ?? '') === 'Custom-made'
                ? 'burgundy'
                : order.custom || product?.availability === 'Made-to-order'
                  ? 'gold'
                  : 'neutral'
            }
          />
        </View>

        <View style={styles.card}>
          <View style={styles.cardTop}>
            {product ? (
              <Image source={product.images[0]} style={styles.image} contentFit="cover" />
            ) : null}
            <View style={{ flex: 1 }}>
              <Text style={styles.orderTitle}>{order.title}</Text>
              <Text style={styles.orderMeta}>Placed {order.placed}</Text>
              <Text style={styles.orderPrice}>{formatPrice(order.total, currency)}</Text>
            </View>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Payment</Text>
            <Text style={styles.detailValue}>{order.payment}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Deliver to</Text>
            <Text style={styles.detailValue}>{order.deliveryTo}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Reference</Text>
            <Text style={styles.detailValue}>{order.id}</Text>
          </View>
        </View>

        <View style={styles.timelineCard}>
          <Text style={styles.timelineTitle}>Production milestones</Text>
          {orderMilestones.map((milestone, index) => {
            const done = index < order.status;
            const current = index === order.status;
            return (
              <View key={milestone} style={styles.timelineRow}>
                <View style={styles.timelineRail}>
                  <View
                    style={[
                      styles.timelineDot,
                      done && { backgroundColor: colors.gold, borderColor: colors.gold },
                      current && { borderColor: colors.gold, backgroundColor: colors.ivorySoft },
                    ]}>
                    {done ? <Ionicons name="checkmark" size={10} color={colors.ink} /> : null}
                    {current ? <View style={styles.currentDot} /> : null}
                  </View>
                  {index < orderMilestones.length - 1 ? (
                    <View
                      style={[
                        styles.timelineLine,
                        done && { backgroundColor: 'rgba(198,161,90,0.6)' },
                      ]}
                    />
                  ) : null}
                </View>
                <View style={{ flex: 1, paddingBottom: index < orderMilestones.length - 1 ? 24 : 0 }}>
                  <Text style={[styles.timelineLabel, (done || current) && { color: colors.ink }]}>
                    {milestone}
                  </Text>
                  <Text style={styles.timelineNote}>
                    {done
                      ? 'Completed'
                      : current
                        ? order.custom
                          ? 'In progress — you will be notified at the next milestone'
                          : 'In progress'
                        : 'Scheduled'}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.note}>
          <Ionicons name="shield-checkmark-outline" size={16} color={colors.success} />
          <Text style={styles.noteText}>
            Order protection applies from payment to delivery. Message the atelier from the order if a
            milestone requires your approval.
          </Text>
        </View>

        <View style={{ paddingHorizontal: layout.page, marginTop: 22, gap: 10 }}>
          <Button label="View all orders" variant="dark" onPress={() => router.push('/orders')} />
          <Button
            label="Back to the marketplace"
            variant="outline"
            onPress={() => router.replace('/(tabs)/home')}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  successBanner: {
    flexDirection: 'row',
    gap: 11,
    alignItems: 'center',
    marginHorizontal: layout.page,
    marginBottom: 4,
    padding: 13,
    borderRadius: 12,
    backgroundColor: 'rgba(47,107,79,0.10)',
  },
  successIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 13, color: colors.ink },
  successBody: { fontFamily: fonts.body, fontSize: 9.5, lineHeight: 14, color: colors.muted, marginTop: 1 },
  head: { paddingHorizontal: layout.page, paddingTop: 12, paddingBottom: 14, gap: 4 },
  kicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  title: { fontFamily: fonts.display, fontSize: 32, color: colors.ink },
  card: {
    marginHorizontal: layout.page,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.ivory,
    borderWidth: 1,
    borderColor: colors.line,
  },
  cardTop: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  image: { width: 68, height: 84, borderRadius: 9 },
  orderTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.ink },
  orderMeta: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, marginTop: 2 },
  orderPrice: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 13, color: colors.ink, marginTop: 5 },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  detailLabel: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 9,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  detailValue: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 11, color: colors.ink, maxWidth: '62%', textAlign: 'right' },
  timelineCard: {
    marginHorizontal: layout.page,
    marginTop: 14,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.ivory,
    borderWidth: 1,
    borderColor: colors.line,
  },
  timelineTitle: { fontFamily: fonts.display, fontSize: 22, color: colors.ink, marginBottom: 14 },
  timelineRow: { flexDirection: 'row', gap: 12 },
  timelineRail: { width: 20, alignItems: 'center' },
  timelineDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: 'rgba(11,10,9,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.ivory,
  },
  currentDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.goldDeep },
  timelineLine: { width: 1.5, flex: 1, backgroundColor: 'rgba(11,10,9,0.12)', marginVertical: 3 },
  timelineLabel: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 12.5, color: colors.muted },
  timelineNote: { fontFamily: fonts.body, fontSize: 9.5, color: colors.mutedLight, marginTop: 2 },
  note: {
    flexDirection: 'row',
    gap: 9,
    marginHorizontal: layout.page,
    marginTop: 16,
    padding: 13,
    borderRadius: 12,
    backgroundColor: 'rgba(47,107,79,0.08)',
  },
  noteText: { flex: 1, fontFamily: fonts.body, fontSize: 9.5, lineHeight: 14, color: colors.muted },
});
