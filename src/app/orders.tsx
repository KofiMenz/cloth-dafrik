import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BackHeader, Badge, Button, EmptyState, Screen } from '@/components/ui';
import { formatPrice, orderMilestones, productById } from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

export default function OrdersScreen() {
  const { orders, currency, requests } = useStore();

  return (
    <Screen>
      <BackHeader title="Orders & tracking" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.intro}>
          <Text style={styles.kicker}>After the order</Text>
          <Text style={styles.title}>Every step, in view.</Text>
          <Text style={styles.body}>
            Made-to-order and custom pieces move through six milestones. You approve the design before
            production begins.
          </Text>
        </View>

        {orders.length === 0 ? (
          <EmptyState
            icon="cube-outline"
            title="No orders yet"
            body="When you place an order, its production milestones appear here."
            action="Explore collections"
            onAction={() => router.replace('/(tabs)/explore')}
          />
        ) : (
          orders.map((order) => {
            const product = productById(order.productId);
            const progress = (order.status / (orderMilestones.length - 1)) * 100;
            return (
              <Pressable
                key={order.id}
                onPress={() => router.push(`/order/${order.id}`)}
                style={({ pressed }) => [styles.orderCard, pressed && { opacity: 0.92 }]}>
                <View style={styles.orderTop}>
                  <View>
                    <Text style={styles.orderId}>{order.id}</Text>
                    <Text style={styles.orderDate}>Placed {order.placed}</Text>
                  </View>
                  <Badge
                    label={orderMilestones[order.status]}
                    tone={order.status === 5 ? 'green' : order.status >= 3 ? 'gold' : 'burgundy'}
                  />
                </View>
                <View style={styles.orderBody}>
                  {product ? (
                    <Image source={product.images[0]} style={styles.orderImage} contentFit="cover" />
                  ) : null}
                  <View style={{ flex: 1 }}>
                    <Text style={styles.orderTitle} numberOfLines={2}>
                      {order.title}
                    </Text>
                    <Text style={styles.orderMeta}>
                      {order.custom ? 'Custom commission' : 'Ready-made'} · {order.deliveryTo}
                    </Text>
                    <Text style={styles.orderTotal}>{formatPrice(order.total, currency)}</Text>
                  </View>
                </View>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${progress}%` }]} />
                </View>
                <View style={styles.progressLabels}>
                  <Text style={styles.progressText}>Accepted</Text>
                  <Text style={styles.progressText}>Delivered</Text>
                </View>
              </Pressable>
            );
          })
        )}

        {requests.length > 0 ? (
          <View style={{ marginTop: 26 }}>
            <Text style={styles.sectionTitle}>Custom requests</Text>
            {requests.map((request) => {
              const product = productById(request.productId);
              return (
                <View key={request.id} style={styles.requestCard}>
                  <View style={styles.requestTop}>
                    <Text style={styles.requestId}>{request.id}</Text>
                    <Badge label="Awaiting quotation" tone="gold" />
                  </View>
                  <Text style={styles.requestTitle}>{product?.name ?? 'Custom commission'}</Text>
                  <Text style={styles.requestMeta}>
                    {request.occasion} · {request.fabric} · {request.budget}
                  </Text>
                  <Text style={styles.requestNote}>{request.note}</Text>
                </View>
              );
            })}
          </View>
        ) : null}

        <View style={styles.helpCard}>
          <Ionicons name="chatbubbles-outline" size={17} color={colors.goldDeep} />
          <View style={{ flex: 1 }}>
            <Text style={styles.helpTitle}>Something not right?</Text>
            <Text style={styles.helpBody}>
              Order protection covers non-delivery, misrepresentation and breakage. Disputes are reviewed
              by the platform within 48 hours.
            </Text>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { paddingHorizontal: layout.page, paddingTop: 6, paddingBottom: 18 },
  kicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 2.4,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  title: { fontFamily: fonts.display, fontSize: 34, color: colors.ink, marginTop: 4 },
  body: { fontFamily: fonts.body, fontSize: 12, lineHeight: 19, color: colors.muted, marginTop: 6, maxWidth: 460 },
  orderCard: {
    marginHorizontal: layout.page,
    marginBottom: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.ivorySoft,
  },
  orderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  orderId: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 11, letterSpacing: 1, color: colors.ink },
  orderDate: { fontFamily: fonts.body, fontSize: 9.5, color: colors.muted, marginTop: 1 },
  orderBody: { flexDirection: 'row', gap: 11 },
  orderImage: { width: 62, height: 76, borderRadius: 8 },
  orderTitle: { fontFamily: fonts.display, fontSize: 18, color: colors.ink },
  orderMeta: { fontFamily: fonts.body, fontSize: 9.5, color: colors.muted, marginTop: 2 },
  orderTotal: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 12, color: colors.ink, marginTop: 5 },
  progressTrack: {
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(11,10,9,0.08)',
    marginTop: 13,
    overflow: 'hidden',
  },
  progressFill: { height: 3, backgroundColor: colors.gold, borderRadius: 2 },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 },
  progressText: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 7.5,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.mutedLight,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.ink,
    paddingHorizontal: layout.page,
    marginBottom: 10,
  },
  requestCard: {
    marginHorizontal: layout.page,
    marginBottom: 10,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(198,161,90,0.35)',
    backgroundColor: 'rgba(198,161,90,0.07)',
  },
  requestTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  requestId: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 9.5, letterSpacing: 1, color: colors.muted },
  requestTitle: { fontFamily: fonts.display, fontSize: 19, color: colors.ink, marginTop: 6 },
  requestMeta: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10, color: colors.muted, marginTop: 2 },
  requestNote: { fontFamily: fonts.body, fontSize: 10, lineHeight: 15, color: colors.muted, marginTop: 6 },
  helpCard: {
    flexDirection: 'row',
    gap: 11,
    marginHorizontal: layout.page,
    marginTop: 24,
    padding: 14,
    borderRadius: 12,
    backgroundColor: colors.ivorySoft,
    borderWidth: 1,
    borderColor: colors.line,
  },
  helpTitle: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 12, color: colors.ink },
  helpBody: { fontFamily: fonts.body, fontSize: 10, lineHeight: 15, color: colors.muted, marginTop: 2 },
});
