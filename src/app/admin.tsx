import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { Badge, Button, Wordmark } from '@/components/ui';
import { formatPrice } from '@/data';
import { colors, fonts } from '@/theme';

type Section = 'Overview' | 'Designers' | 'Products' | 'Orders' | 'AFRIK TRENDING' | 'Revenue';

const sections: { key: Section; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'Overview', icon: 'grid-outline' },
  { key: 'Designers', icon: 'ribbon-outline' },
  { key: 'Products', icon: 'shirt-outline' },
  { key: 'Orders', icon: 'cube-outline' },
  { key: 'AFRIK TRENDING', icon: 'trending-up-outline' },
  { key: 'Revenue', icon: 'cash-outline' },
];

const pendingDesigners = [
  { id: 'DSG-118', name: 'Yaa Asantewaa', brand: 'Adinkra House', country: 'Ghana', docs: 'Ghana Card · business registration', applied: '2 days ago' },
  { id: 'DSG-121', name: 'Ibrahim Traoré', brand: 'Sahel Weave', country: "Côte d'Ivoire", docs: 'Passport · tax certificate', applied: '4 days ago' },
  { id: 'DSG-124', name: 'Fatima Al-Hassan', brand: 'Kano Threads', country: 'Nigeria', docs: 'Business registration', applied: '6 days ago' },
];

const moderationQueue = [
  { id: 'PRD-9021', name: 'Aso Oke Ceremony Set', seller: 'House of Agbada', issue: 'Awaiting category approval', price: 1850 },
  { id: 'PRD-9034', name: 'Kitenge Utility Jacket', seller: 'Mokoena Studio', issue: 'Image quality below standard', price: 720 },
  { id: 'PRD-9040', name: 'Bazin Grand Boubou', seller: 'Atelier Sahel', issue: 'Duplicate listing suspected', price: 690 },
  { id: 'PRD-9052', name: 'Adire Silk Wrap', seller: 'Kano Threads', issue: 'New seller — first listing', price: 260 },
];

const adminOrders = [
  { id: 'CDA-4821', buyer: 'Ama M. · Accra', designer: 'Nkyinkyim Atelier', total: 3440, status: 'In production', country: 'Ghana' },
  { id: 'CDA-4810', buyer: 'Kwame O. · London', designer: 'House of Agbada', total: 1285, status: 'Dispatched', country: 'UK' },
  { id: 'CDA-4802', buyer: 'Sarah B. · Toronto', designer: 'Mokoena Studio', total: 980, status: 'Delivered', country: 'Canada' },
  { id: 'CDA-4798', buyer: 'Nadia K. · Dakar', designer: 'Atelier Sahel', total: 720, status: 'Awaiting design', country: 'Senegal' },
  { id: 'CDA-4791', buyer: 'Kojo D. · Accra', designer: 'Habesha Threads', total: 1450, status: 'Disputed', country: 'Ghana' },
];

const trendingRows = [
  { rank: 1, name: 'Akosua Ankara Gown', designer: 'Nkyinkyim Atelier', votes: 3842, featured: true },
  { rank: 2, name: 'Royal Heritage Agbada', designer: 'House of Agbada', votes: 3215, featured: true },
  { rank: 3, name: 'Adepa Kente Bridal Gown', designer: 'Nkyinkyim Atelier', votes: 2764, featured: false },
  { rank: 4, name: 'Accra Ankara Hoodie', designer: 'Nkyinkyim Atelier', votes: 2190, featured: false },
];

const revenueStreams = [
  { label: 'Sales commission', share: 52, amount: 129428 },
  { label: 'Designer subscriptions', share: 18, amount: 44802 },
  { label: 'Featured listings', share: 14, amount: 34846 },
  { label: 'Brand advertising', share: 9, amount: 22401 },
  { label: 'Wholesale fees', share: 7, amount: 17423 },
];

const weeklyViews = [38, 52, 47, 66, 58, 72, 84];

export default function AdminScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 820;
  const [section, setSection] = useState<Section>('Overview');
  const [designers, setDesigners] = useState(pendingDesigners);
  const [queue, setQueue] = useState(moderationQueue);
  const [featured, setFeatured] = useState<string[]>(['Akosua Ankara Gown', 'Royal Heritage Agbada']);
  const [notice, setNotice] = useState<string | null>(null);

  if (Platform.OS !== 'web') {
    return (
      <View style={styles.nativeFallback}>
        <Wordmark />
        <Text style={styles.nativeTitle}>The admin console runs on the web.</Text>
        <Text style={styles.nativeBody}>
          Open this build in a browser and visit /admin. The marketplace app itself is available on
          this device.
        </Text>
        <Button label="Back to the app" onPress={() => router.replace('/(tabs)/home')} />
      </View>
    );
  }

  const approveDesigner = (id: string) => {
    setDesigners((current) => current.filter((d) => d.id !== id));
    setNotice(`${id} verified. The atelier can now publish and receive orders.`);
  };

  const resolveProduct = (id: string, approved: boolean) => {
    setQueue((current) => current.filter((p) => p.id !== id));
    setNotice(approved ? `${id} approved and published.` : `${id} flagged and returned to the seller.`);
  };

  const toggleFeatured = (name: string) => {
    setFeatured((current) =>
      current.includes(name) ? current.filter((x) => x !== name) : [...current, name],
    );
  };

  const renderSection = () => {
    if (section === 'Overview') {
      return (
        <>
          <View style={styles.kpiGrid}>
            <Kpi label="GMV this month" value={formatPrice(248900, 'GHS')} delta="+18% vs October" wide={isWide} />
            <Kpi label="Orders" value="1,284" delta="+9.4%" wide={isWide} />
            <Kpi label="Designers" value="312" delta="24 pending verification" wide={isWide} />
            <Kpi label="Live products" value="1,846" delta="+112 this week" wide={isWide} />
          </View>

          <View style={[styles.twoCol, !isWide && { flexDirection: 'column' }]}>
            <Card style={isWide ? { flex: 1.4 } : undefined}>
              <SectionTitle kicker="Last 7 days" title="Orders per day" />
              <View style={styles.weekChart}>
                {weeklyViews.map((value, index) => (
                  <View key={index} style={styles.weekCol}>
                    <View style={[styles.weekBar, { height: value * 1.5 }]} />
                    <Text style={styles.weekLabel}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</Text>
                  </View>
                ))}
              </View>
            </Card>
            <Card style={isWide ? { flex: 1 } : undefined}>
              <SectionTitle kicker="Attention" title="Needs review" />
              <QueueLine label="Designer verifications" value={designers.length} tone="gold" onPress={() => setSection('Designers')} />
              <QueueLine label="Products in moderation" value={queue.length} tone="burgundy" onPress={() => setSection('Products')} />
              <QueueLine label="Open disputes" value={2} tone="neutral" onPress={() => setSection('Orders')} />
              <QueueLine label="Payouts due Friday" value={18} tone="neutral" onPress={() => setSection('Revenue')} />
            </Card>
          </View>

          <Card>
            <SectionTitle kicker="Destination mix" title="Where the wardrobe travels" />
            {[
              { label: 'Ghana', value: 46 },
              { label: 'Nigeria', value: 23 },
              { label: 'Diaspora (UK, US, Canada)', value: 18 },
              { label: 'Other African markets', value: 13 },
            ].map((row) => (
              <View key={row.label} style={styles.shareRow}>
                <Text style={styles.shareLabel}>{row.label}</Text>
                <View style={styles.shareTrack}>
                  <View style={[styles.shareFill, { width: `${row.value}%` }]} />
                </View>
                <Text style={styles.shareValue}>{row.value}%</Text>
              </View>
            ))}
          </Card>
        </>
      );
    }

    if (section === 'Designers') {
      return (
        <>
          <SectionTitle kicker={`${designers.length} awaiting`} title="Verification queue" />
          {designers.length === 0 ? (
            <EmptyNote text="Queue cleared. New applications arrive from the designer registration flow." />
          ) : (
            designers.map((designer) => (
              <Card key={designer.id}>
                <View style={styles.rowBetween}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowKicker}>{designer.id} · applied {designer.applied}</Text>
                    <Text style={styles.rowTitle}>{designer.brand}</Text>
                    <Text style={styles.rowBody}>
                      {designer.name} · {designer.country}
                    </Text>
                    <Text style={styles.rowFootnote}>Documents: {designer.docs}</Text>
                  </View>
                  <Badge label="Pending" tone="gold" />
                </View>
                <View style={styles.rowActions}>
                  <Button label="Verify seller" onPress={() => approveDesigner(designer.id)} />
                  <Button label="Request documents" variant="outline" onPress={() => setNotice(`Document request sent to ${designer.brand}.`)} />
                </View>
              </Card>
            ))
          )}
        </>
      );
    }

    if (section === 'Products') {
      return (
        <>
          <SectionTitle kicker={`${queue.length} in queue`} title="Product moderation" />
          {queue.length === 0 ? (
            <EmptyNote text="All listings reviewed. New submissions appear here for category and image checks." />
          ) : (
            queue.map((product) => (
              <Card key={product.id}>
                <View style={styles.rowBetween}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowKicker}>{product.id} · {product.seller}</Text>
                    <Text style={styles.rowTitle}>{product.name}</Text>
                    <Text style={styles.rowBody}>
                      {product.issue} · {formatPrice(product.price, 'GHS')}
                    </Text>
                  </View>
                  <Badge label="Hold" tone="burgundy" />
                </View>
                <View style={styles.rowActions}>
                  <Button label="Approve" onPress={() => resolveProduct(product.id, true)} />
                  <Button label="Flag seller" variant="outline" onPress={() => resolveProduct(product.id, false)} />
                </View>
              </Card>
            ))
          )}
        </>
      );
    }

    if (section === 'Orders') {
      return (
        <>
          <SectionTitle kicker="All markets" title="Recent orders" />
          {adminOrders.map((order) => (
            <Card key={order.id}>
              <View style={styles.rowBetween}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowKicker}>{order.id} · {order.country}</Text>
                  <Text style={styles.rowTitle}>{order.buyer}</Text>
                  <Text style={styles.rowBody}>{order.designer} · {formatPrice(order.total, 'GHS')}</Text>
                </View>
                <Badge
                  label={order.status}
                  tone={
                    order.status === 'Delivered'
                      ? 'green'
                      : order.status === 'Disputed'
                        ? 'burgundy'
                        : 'gold'
                  }
                />
              </View>
            </Card>
          ))}
          <Card>
            <SectionTitle kicker="Resolution" title="Dispute #DSP-217" />
            <Text style={styles.rowBody}>
              Buyer reports a sizing mismatch on a custom agbada. Designer has offered a remake. Platform
              mediation open for 2 days.
            </Text>
            <View style={styles.rowActions}>
              <Button label="Open case file" variant="outline" onPress={() => setNotice('Case file opens in Phase 2 tooling.')} />
            </View>
          </Card>
        </>
      );
    }

    if (section === 'AFRIK TRENDING') {
      return (
        <>
          <SectionTitle kicker="This week's vote" title="Trending curation" />
          <Card>
            {trendingRows.map((row) => (
              <View key={row.rank} style={styles.trendRow}>
                <Text style={styles.trendRank}>{row.rank}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>{row.name}</Text>
                  <Text style={styles.rowBody}>
                    {row.designer} · {row.votes.toLocaleString('en-US')} votes
                  </Text>
                </View>
                <Pressable
                  onPress={() => toggleFeatured(row.name)}
                  style={[styles.featureToggle, featured.includes(row.name) && styles.featureToggleOn]}>
                  <Text
                    style={[
                      styles.featureToggleText,
                      featured.includes(row.name) && { color: colors.ink },
                    ]}>
                    {featured.includes(row.name) ? 'Featured' : 'Feature'}
                  </Text>
                </Pressable>
              </View>
            ))}
          </Card>
          <Card>
            <SectionTitle kicker="Promotion inventory" title="Paid placements" />
            <Text style={styles.rowBody}>
              Featured listings from GH₵120. Sponsored homepage rail GH₵900 per week. Designer of the
              Month is editorial, not sold.
            </Text>
          </Card>
        </>
      );
    }

    const total = revenueStreams.reduce((sum, stream) => sum + stream.amount, 0);
    return (
      <>
        <SectionTitle kicker="November 2026" title="Revenue mix" />
        <View style={styles.kpiGrid}>
          <Kpi label="Net revenue" value={formatPrice(total, 'GHS')} delta="Demo data" wide={isWide} />
          <Kpi label="Take rate" value="11.4%" delta="Target 12%" wide={isWide} />
          <Kpi label="Active subscriptions" value="186" delta="61% of designers" wide={isWide} />
          <Kpi label="Payouts due" value={formatPrice(86400, 'GHS')} delta="Friday" wide={isWide} />
        </View>
        <Card>
          {revenueStreams.map((stream) => (
            <View key={stream.label} style={styles.shareRow}>
              <Text style={[styles.shareLabel, { width: 128 }]} numberOfLines={1}>
                {stream.label}
              </Text>
              <View style={styles.shareTrack}>
                <View style={[styles.shareFill, { width: `${stream.share * 1.6}%` }]} />
              </View>
              <Text style={styles.shareValue}>{formatPrice(stream.amount, 'GHS')}</Text>
            </View>
          ))}
        </Card>
        <Card>
          <SectionTitle kicker="Assumptions" title="Commercial model" />
          <Text style={styles.rowBody}>
            8–15% commission by plan · starter free, professional GH₵100, premium GH₵250, enterprise
            GH₵500 · featured listings and brand advertising · wholesale transaction fees in Phase 3.
            Figures are illustrative demo data, not audited results.
          </Text>
        </Card>
      </>
    );
  };

  return (
    <View style={[styles.root, { flexDirection: isWide ? 'row' : 'column' }]}>
      <View style={[styles.sidebar, isWide ? styles.sidebarWide : styles.sidebarNarrow]}>
        <View style={styles.sidebarTop}>
          <Wordmark light />
          <Text style={styles.consoleLabel}>Platform console</Text>
        </View>
        <ScrollView
          horizontal={!isWide}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={isWide ? styles.navColumn : styles.navRow}>
          {sections.map((item) => (
            <Pressable
              key={item.key}
              onPress={() => setSection(item.key)}
              style={[styles.navItem, section === item.key && styles.navItemActive]}>
              <Ionicons
                name={item.icon}
                size={15}
                color={section === item.key ? colors.ink : 'rgba(247,241,229,0.6)'}
              />
              <Text
                numberOfLines={1}
                style={[
                  styles.navText,
                  section === item.key && { color: colors.ink },
                ]}>
                {item.key}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
        <View style={styles.sidebarFooter}>
          <Text style={styles.sidebarFooterText}>Signed in as platform admin</Text>
          <Text style={styles.sidebarFooterText}>Demo data · Nov 2026</Text>
          <Pressable onPress={() => router.replace('/(tabs)/home')} style={styles.exitLink}>
            <Ionicons name="arrow-back" size={12} color={colors.goldBright} />
            <Text style={styles.exitText}>Back to marketplace</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.mainContent}>
        <View style={styles.mainInner}>
          <View style={styles.pageHeader}>
            <View>
              <Text style={styles.pageKicker}>CLOTHIN D&apos;AFRIKA</Text>
              <Text style={styles.pageTitle}>{section}</Text>
            </View>
            <Badge label={isWide ? 'Operations · Accra' : 'Admin'} tone="neutral" />
          </View>

          {notice ? (
            <View style={styles.notice}>
              <Ionicons name="checkmark-circle" size={15} color={colors.success} />
              <Text style={styles.noticeText}>{notice}</Text>
              <Pressable onPress={() => setNotice(null)} hitSlop={8}>
                <Ionicons name="close" size={14} color={colors.muted} />
              </Pressable>
            </View>
          ) : null}

          {renderSection()}

          <Text style={styles.disclaimer}>
            Demo console · sample data only. No live payments, payouts or personal data are processed.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function Kpi({ label, value, delta, wide }: { label: string; value: string; delta: string; wide: boolean }) {
  return (
    <View style={[styles.kpiCard, { width: wide ? '23.5%' : '48.5%' }]}>
      <Text style={styles.kpiLabel}>{label}</Text>
      <Text style={styles.kpiValue} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text style={styles.kpiDelta}>{delta}</Text>
    </View>
  );
}

function Card({ children, style }: { children: React.ReactNode; style?: object }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={styles.cardKicker}>{kicker}</Text>
      <Text style={styles.cardTitle}>{title}</Text>
    </View>
  );
}

function QueueLine({
  label,
  value,
  tone,
  onPress,
}: {
  label: string;
  value: number;
  tone: 'gold' | 'burgundy' | 'neutral';
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.queueLine}>
      <Text style={styles.queueLabel}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Badge label={String(value)} tone={tone} />
        <Ionicons name="chevron-forward" size={13} color={colors.mutedLight} />
      </View>
    </Pressable>
  );
}

function EmptyNote({ text }: { text: string }) {
  return (
    <View style={styles.emptyNote}>
      <Ionicons name="checkmark-circle-outline" size={16} color={colors.success} />
      <Text style={styles.emptyNoteText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.ivory },
  sidebar: { backgroundColor: colors.ink },
  sidebarWide: {
    width: 218,
    paddingTop: 22,
    paddingHorizontal: 14,
    paddingBottom: 16,
    justifyContent: 'space-between',
  },
  sidebarNarrow: {
    paddingTop: 12,
    paddingHorizontal: 14,
    paddingBottom: 8,
  },
  sidebarTop: { gap: 3, paddingBottom: 14 },
  consoleLabel: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.68)',
    marginTop: 5,
  },
  navColumn: { gap: 4 },
  navRow: { gap: 6, paddingBottom: 2 },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRadius: 8,
  },
  navItemActive: { backgroundColor: colors.gold },
  navText: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 10,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.72)',
  },
  sidebarFooter: { gap: 3, paddingTop: 14 },
  sidebarFooterText: {
    fontFamily: fonts.body,
    fontSize: 8.5,
    color: 'rgba(247,241,229,0.68)',
  },
  exitLink: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8 },
  exitText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 9.5, color: colors.goldBright },
  mainContent: { padding: 18 },
  mainInner: { width: '100%', maxWidth: 980, alignSelf: 'center' },
  pageHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 16,
  },
  pageKicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.goldDeep,
  },
  pageTitle: { fontFamily: fonts.display, fontSize: 32, lineHeight: 34, color: colors.ink, marginTop: 2 },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderRadius: 10,
    backgroundColor: 'rgba(47,107,79,0.10)',
    marginBottom: 12,
  },
  noticeText: { flex: 1, fontFamily: fonts.body, fontSize: 10, lineHeight: 15, color: colors.success },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  kpiCard: {
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.ivorySoft,
    gap: 3,
  },
  kpiLabel: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  kpiValue: { fontFamily: fonts.display, fontSize: 24, color: colors.ink },
  kpiDelta: { fontFamily: fonts.body, fontSize: 9, color: colors.muted },
  card: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.ivorySoft,
    marginBottom: 12,
  },
  cardKicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.goldDeep,
  },
  cardTitle: { fontFamily: fonts.display, fontSize: 21, color: colors.ink, marginTop: 2 },
  twoCol: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  weekChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 130,
    paddingTop: 4,
  },
  weekCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 4 },
  weekBar: { width: '62%', borderRadius: 3, backgroundColor: colors.gold },
  weekLabel: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 7.5, color: colors.mutedLight },
  queueLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(11,10,9,0.06)',
  },
  queueLabel: { fontFamily: fonts.body, fontSize: 10.5, color: colors.muted },
  shareRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6 },
  shareLabel: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, width: 150 },
  shareTrack: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(11,10,9,0.07)',
    overflow: 'hidden',
  },
  shareFill: { height: 6, borderRadius: 3, backgroundColor: colors.gold },
  shareValue: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 9.5, color: colors.ink, width: 84, textAlign: 'right' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowKicker: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  rowTitle: { fontFamily: fonts.display, fontSize: 19, color: colors.ink, marginTop: 2 },
  rowBody: { fontFamily: fonts.body, fontSize: 10.5, lineHeight: 16, color: colors.muted, marginTop: 2 },
  rowFootnote: { fontFamily: fonts.body, fontSize: 9, color: colors.mutedLight, marginTop: 5 },
  rowActions: { flexDirection: 'row', gap: 8, marginTop: 12 },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: 'rgba(11,10,9,0.06)',
  },
  trendRank: { fontFamily: fonts.display, fontSize: 20, color: colors.goldDeep, width: 22 },
  featureToggle: {
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.18)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  featureToggleOn: { backgroundColor: colors.gold, borderColor: colors.gold },
  featureToggleText: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 7.5,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  emptyNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(47,107,79,0.08)',
  },
  emptyNoteText: { flex: 1, fontFamily: fonts.body, fontSize: 10.5, lineHeight: 16, color: colors.muted },
  disclaimer: {
    fontFamily: fonts.body,
    fontSize: 8.5,
    color: colors.mutedLight,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  nativeFallback: {
    flex: 1,
    backgroundColor: colors.ivory,
    padding: 28,
    justifyContent: 'center',
    gap: 14,
  },
  nativeTitle: { fontFamily: fonts.display, fontSize: 30, color: colors.ink },
  nativeBody: { fontFamily: fonts.body, fontSize: 13, lineHeight: 20, color: colors.muted, marginBottom: 6 },
});
