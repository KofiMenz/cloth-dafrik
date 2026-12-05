import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackHeader, Badge, Button, Divider, Screen } from '@/components/ui';
import { designerById, formatPrice, products } from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

type OrderRow = {
  id: string;
  customer: string;
  item: string;
  total: number;
  status: 'New' | 'In production' | 'Ready';
};

type RequestRow = {
  id: string;
  customer: string;
  piece: string;
  occasion: string;
  budget: string;
  status: 'New' | 'Quoted' | 'Declined';
};

const seedOrders: OrderRow[] = [
  { id: 'ORD-7712', customer: 'Efua A.', item: 'Akosua Ankara Gown', total: 925, status: 'New' },
  { id: 'ORD-7708', customer: 'Kwame O.', item: 'Adepa Kente Bridal Gown', total: 3440, status: 'In production' },
  { id: 'ORD-7691', customer: 'Adjoa M.', item: 'Little Adinkra Set × 2', total: 795, status: 'Ready' },
  { id: 'ORD-7684', customer: 'Sarah B.', item: 'Bonwire Kente, 4 yards', total: 354, status: 'In production' },
];

const seedRequests: RequestRow[] = [
  {
    id: 'REQ-2081',
    customer: 'Nadia K. · London',
    piece: 'Kente gown, custom length',
    occasion: 'Wedding guest',
    budget: 'GH₵ 1,200 – 2,500',
    status: 'New',
  },
  {
    id: 'REQ-2074',
    customer: 'Kojo D. · Accra',
    piece: 'Family kente set, 4 pieces',
    occasion: 'Family ceremony',
    budget: 'GH₵ 2,500+',
    status: 'New',
  },
];

const revenueBars = [42, 58, 51, 74, 66, 88];
const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];

export default function DesignerDashboard() {
  const insets = useSafeAreaInsets();
  const { currency, requests } = useStore();
  const designer = designerById('nkyinkyim');
  const [tab, setTab] = useState<'Orders' | 'Requests' | 'Products' | 'Plan'>('Orders');
  const [orders, setOrders] = useState(seedOrders);
  const [requestRows, setRequestRows] = useState<RequestRow[]>(seedRequests);
  const [productState, setProductState] = useState<Record<string, boolean>>({});
  const [quoted, setQuoted] = useState<string[]>([]);
  const [notice, setNotice] = useState<string | null>(null);

  const myProducts = useMemo(() => products.filter((p) => p.designerId === designer.id), [designer.id]);

  const advanceOrder = (id: string) => {
    setOrders((current) =>
      current.map((order) => {
        if (order.id !== id) return order;
        if (order.status === 'New') return { ...order, status: 'In production' };
        if (order.status === 'In production') return { ...order, status: 'Ready' };
        return order;
      }),
    );
    setNotice('Order updated. The customer has been notified at the next milestone.');
  };

  const decideRequest = (id: string, decision: 'Quoted' | 'Declined') => {
    setRequestRows((current) =>
      current.map((request) => (request.id === id ? { ...request, status: decision } : request)),
    );
    if (decision === 'Quoted') setQuoted((current) => [...current, id]);
    setNotice(decision === 'Quoted' ? 'Quotation sent. Production waits for customer approval.' : 'Request declined.');
  };

  return (
    <Screen>
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 24) }}>
        <BackHeader
          title="Atelier dashboard"
          right={
            <Pressable onPress={() => router.replace('/(tabs)/home')} hitSlop={6}>
              <Ionicons name="storefront-outline" size={19} color={colors.ink} />
            </Pressable>
          }
        />

        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroKicker}>Good evening, Nana Ama</Text>
              <Text style={styles.heroBrand}>{designer.brand}</Text>
              <Text style={styles.heroMeta}>
                {designer.city}, {designer.country} · Professional plan
              </Text>
            </View>
            <Badge label="Verified" tone="gold" />
          </View>

          <Text style={styles.heroRevenueLabel}>Revenue this month</Text>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 10 }}>
            <Text style={styles.heroRevenue}>{formatPrice(18420, currency)}</Text>
            <Text style={styles.heroDelta}>+12% vs October</Text>
          </View>

          <View style={styles.chartRow}>
            {revenueBars.map((value, index) => (
              <View key={months[index]} style={styles.chartCol}>
                <View style={[styles.chartBar, { height: value, opacity: index === revenueBars.length - 1 ? 1 : 0.45 }]} />
                <Text style={styles.chartMonth}>{months[index]}</Text>
              </View>
            ))}
          </View>

          <View style={styles.heroStats}>
            {[
              { value: '34', label: 'Orders' },
              { value: '6', label: 'Commissions' },
              { value: '2.1k', label: 'Followers' },
              { value: '4.9', label: 'Rating' },
            ].map((stat, index) => (
              <React.Fragment key={stat.label}>
                {index > 0 ? <View style={styles.heroStatDivider} /> : null}
                <View style={{ alignItems: 'center' }}>
                  <Text style={styles.heroStatValue}>{stat.value}</Text>
                  <Text style={styles.heroStatLabel}>{stat.label}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </View>

        <Pressable style={styles.boostCard} onPress={() => setTab('Plan')}>
          <View style={styles.boostIcon}>
            <Ionicons name="trending-up" size={18} color={colors.goldBright} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.boostLabel}>Afrik Trending · rank #3</Text>
            <Text style={styles.boostTitle}>Boost your SS/26 bridal edit</Text>
            <Text style={styles.boostBody}>
              2,764 votes this week. Featured placement is available from GH₵120.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="rgba(247,241,229,0.5)" />
        </Pressable>

        {notice ? (
          <View style={styles.notice}>
            <Ionicons name="checkmark-circle" size={15} color={colors.success} />
            <Text style={styles.noticeText}>{notice}</Text>
          </View>
        ) : null}

        <View style={styles.tabRow}>
          {(['Orders', 'Requests', 'Products', 'Plan'] as const).map((item) => (
            <Pressable
              key={item}
              onPress={() => setTab(item)}
              style={[styles.tabChip, tab === item && styles.tabChipActive]}>
              <Text style={[styles.tabText, tab === item && { color: colors.ivory }]}>
                {item}
                {item === 'Requests' && requestRows.some((r) => r.status === 'New') ? ' · 2' : ''}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.panel}>
          {tab === 'Orders'
            ? orders.map((order) => (
                <View key={order.id} style={styles.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowId}>{order.id} · {order.customer}</Text>
                    <Text style={styles.rowTitle}>{order.item}</Text>
                    <Text style={styles.rowMeta}>{formatPrice(order.total, currency)}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end', gap: 6 }}>
                    <Badge
                      label={order.status}
                      tone={order.status === 'New' ? 'burgundy' : order.status === 'Ready' ? 'green' : 'gold'}
                    />
                    {order.status !== 'Ready' ? (
                      <Pressable onPress={() => advanceOrder(order.id)} style={styles.smallAction}>
                        <Text style={styles.smallActionText}>
                          {order.status === 'New' ? 'Accept' : 'Mark ready'}
                        </Text>
                      </Pressable>
                    ) : null}
                  </View>
                </View>
              ))
            : null}

          {tab === 'Requests' ? (
            <>
              {requests.map((request) => (
                <View key={request.id} style={styles.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowId}>{request.id} · from storefront</Text>
                    <Text style={styles.rowTitle}>
                      {request.occasion} · {request.fabric}
                    </Text>
                    <Text style={styles.rowMeta}>{request.budget}</Text>
                  </View>
                  <Badge label="Awaiting quote" tone="gold" />
                </View>
              ))}
              {requestRows.map((request) => (
                <View key={request.id} style={styles.rowColumn}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={styles.rowId}>{request.id} · {request.customer}</Text>
                    <Badge
                      label={request.status}
                      tone={request.status === 'New' ? 'burgundy' : request.status === 'Quoted' ? 'green' : 'neutral'}
                    />
                  </View>
                  <Text style={styles.rowTitle}>{request.piece}</Text>
                  <Text style={styles.rowMeta}>
                    {request.occasion} · {request.budget}
                  </Text>
                  {request.status === 'New' ? (
                    <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
                      <Pressable onPress={() => decideRequest(request.id, 'Quoted')} style={styles.secondaryAction}>
                        <Text style={styles.secondaryActionText}>Send quote</Text>
                      </Pressable>
                      <Pressable onPress={() => decideRequest(request.id, 'Declined')} style={styles.declineAction}>
                        <Text style={styles.declineText}>Decline</Text>
                      </Pressable>
                    </View>
                  ) : quoted.includes(request.id) ? (
                    <Text style={styles.quotedNote}>
                      Quotation sent · awaiting approval. Production begins after design sign-off.
                    </Text>
                  ) : null}
                </View>
              ))}
            </>
          ) : null}

          {tab === 'Products'
            ? myProducts.map((product) => {
                const active = productState[product.id] ?? true;
                return (
                  <View key={product.id} style={styles.row}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.rowId}>{product.category} · {product.availability}</Text>
                      <Text style={styles.rowTitle}>{product.name}</Text>
                      <Text style={styles.rowMeta}>
                        {formatPrice(product.price, currency)} · {product.production}
                      </Text>
                    </View>
                    <Pressable
                      onPress={() => {
                        setProductState((current) => ({ ...current, [product.id]: !active }));
                        setNotice(`${product.name} is now ${active ? 'paused' : 'live'}.`);
                      }}
                      style={[styles.statusToggle, active && styles.statusToggleOn]}>
                      <Text style={[styles.statusToggleText, active && { color: colors.success }]}>
                        {active ? 'Live' : 'Paused'}
                      </Text>
                    </Pressable>
                  </View>
                );
              })
            : null}

          {tab === 'Plan' ? (
            <View style={{ paddingVertical: 4 }}>
              <Text style={styles.planKicker}>Current plan</Text>
              <Text style={styles.planName}>Professional · GH₵100 / month</Text>
              <View style={styles.planFeatures}>
                {[
                  'Up to 40 live listings',
                  'Commission rate 10% (vs 15% on Starter)',
                  'Custom request inbox and quotations',
                  'Monthly analytics and payout reports',
                  'One AFRIK TRENDING boost each quarter',
                ].map((feature) => (
                  <View key={feature} style={styles.featureRow}>
                    <Ionicons name="checkmark" size={13} color={colors.goldDeep} />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
              <Divider />
              <View style={styles.planActions}>
                <Button label="Upgrade to Premium" onPress={() => setNotice('Plan billing connects in Phase 2.')} />
                <Button
                  label="Preview storefront"
                  variant="outline"
                  onPress={() => router.push(`/designer/${designer.id}`)}
                />
              </View>
              <Text style={styles.planNote}>
                Starter is free · Premium GH₵250 · Enterprise GH₵500. Billing and payouts are demo-only
                in this build.
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.footerNote}>
          <Text style={styles.footerText}>
            Demo dashboard with sample data. Orders, payouts and messaging connect in Phase 2.
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginHorizontal: layout.page,
    marginTop: 4,
    padding: 18,
    borderRadius: 20,
    backgroundColor: colors.ink,
  },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  heroKicker: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 9,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.62)',
  },
  heroBrand: { fontFamily: fonts.display, fontSize: 26, color: colors.ivory, marginTop: 2 },
  heroMeta: { fontFamily: fonts.body, fontSize: 9.5, color: 'rgba(247,241,229,0.62)', marginTop: 1 },
  heroRevenueLabel: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 9,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.62)',
    marginTop: 20,
  },
  heroRevenue: { fontFamily: fonts.display, fontSize: 40, lineHeight: 44, color: colors.ivory },
  heroDelta: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10, color: colors.goldBright, marginBottom: 8 },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 100,
    marginTop: 14,
    gap: 8,
  },
  chartCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 5 },
  chartBar: { width: '100%', maxWidth: 34, borderRadius: 3, backgroundColor: colors.gold },
  chartMonth: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 7,
    letterSpacing: 0.6,
    color: 'rgba(247,241,229,0.62)',
  },
  heroStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(247,241,229,0.14)',
  },
  heroStatValue: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 14, color: colors.ivory },
  heroStatLabel: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 7.5,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.62)',
    marginTop: 1,
  },
  heroStatDivider: { width: 1, height: 22, backgroundColor: 'rgba(247,241,229,0.14)' },
  boostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: layout.page,
    marginTop: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.forest,
  },
  boostIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(198,161,90,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boostLabel: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.goldBright,
  },
  boostTitle: { fontFamily: fonts.display, fontSize: 18, color: colors.ivory, marginTop: 2 },
  boostBody: { fontFamily: fonts.body, fontSize: 9.5, lineHeight: 14, color: 'rgba(247,241,229,0.65)', marginTop: 2 },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: layout.page,
    marginTop: 12,
    padding: 11,
    borderRadius: 10,
    backgroundColor: 'rgba(47,107,79,0.10)',
  },
  noticeText: { flex: 1, fontFamily: fonts.body, fontSize: 9.5, lineHeight: 14, color: colors.success },
  tabRow: {
    flexDirection: 'row',
    gap: 7,
    paddingHorizontal: layout.page,
    marginTop: 20,
    marginBottom: 10,
  },
  tabChip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.14)',
  },
  tabChipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  tabText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10.5, color: colors.ink },
  panel: {
    marginHorizontal: layout.page,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    backgroundColor: colors.ivorySoft,
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(11,10,9,0.06)',
  },
  rowColumn: {
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(11,10,9,0.06)',
  },
  rowId: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8.5,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  rowTitle: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 12.5, color: colors.ink, marginTop: 2 },
  rowMeta: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, marginTop: 2 },
  smallAction: {
    backgroundColor: colors.gold,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  smallActionText: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8.5,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.ink,
  },
  secondaryAction: {
    backgroundColor: colors.ink,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  secondaryActionText: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8.5,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.ivory,
  },
  declineAction: {
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.18)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  declineText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 8.5, letterSpacing: 0.8, textTransform: 'uppercase', color: colors.muted },
  quotedNote: { fontFamily: fonts.body, fontSize: 9.5, color: colors.success, marginTop: 8 },
  statusToggle: {
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.16)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  statusToggleOn: { borderColor: 'rgba(47,107,79,0.4)', backgroundColor: 'rgba(47,107,79,0.08)' },
  statusToggleText: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 8.5, letterSpacing: 0.8, textTransform: 'uppercase', color: colors.muted },
  planKicker: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 9,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  planName: { fontFamily: fonts.display, fontSize: 24, color: colors.ink, marginTop: 3, marginBottom: 12 },
  planFeatures: { gap: 9, marginBottom: 14 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  featureText: { flex: 1, fontFamily: fonts.body, fontSize: 11, color: colors.muted },
  planActions: { flexDirection: 'column', gap: 8, marginTop: 14 },
  planNote: {
    fontFamily: fonts.body,
    fontSize: 9,
    lineHeight: 14,
    color: colors.mutedLight,
    marginTop: 10,
    marginBottom: 10,
  },
  footerNote: { alignItems: 'center', marginTop: 18, paddingHorizontal: 30 },
  footerText: { fontFamily: fonts.body, fontSize: 9, lineHeight: 14, color: colors.mutedLight, textAlign: 'center' },
});
