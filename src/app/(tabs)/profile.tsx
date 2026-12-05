import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Badge, Button, Divider, Screen, TopBar } from '@/components/ui';
import { currencies, type CurrencyCode } from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

const menu = [
  {
    title: 'Orders & tracking',
    caption: 'Milestones, deliveries and returns',
    icon: 'cube-outline' as const,
    href: '/orders',
  },
  {
    title: 'Measurements',
    caption: 'Saved body profile for custom pieces',
    icon: 'body-outline' as const,
    href: '/measurements',
  },
  {
    title: 'Custom requests',
    caption: 'Commissions and quotations',
    icon: 'cut-outline' as const,
    href: '/orders',
  },
];

export default function ProfileScreen() {
  const {
    user,
    signIn,
    signOut,
    currency,
    setCurrency,
    orders,
    wishlist,
    followed,
    requests,
  } = useStore();

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 34 }}>
        <TopBar />

        <View style={styles.headerBlock}>
          <Text style={styles.kicker}>Your account</Text>
          <Text style={styles.title}>Profile</Text>
        </View>

        <View style={styles.identityCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user ? 'AM' : 'C'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{user ? user.name : 'Guest shopper'}</Text>
            <Text style={styles.place}>{user ? user.city : 'Accra, Ghana · browsing as guest'}</Text>
            <View style={{ flexDirection: 'row', gap: 6, marginTop: 7 }}>
              <Badge label={user ? 'Customer account' : 'Guest'} tone={user ? 'green' : 'neutral'} />
              <Badge label="Cedi pricing" tone="gold" />
            </View>
          </View>
          {user ? (
            <Pressable onPress={signOut} hitSlop={8}>
              <Text style={styles.signOut}>Sign out</Text>
            </Pressable>
          ) : (
            <Button
              label="Sign in"
              variant="dark"
              onPress={signIn}
              style={{ paddingVertical: 9, paddingHorizontal: 15 }}
            />
          )}
        </View>

        <View style={styles.statsRow}>
          {[
            { value: orders.length, label: 'Orders' },
            { value: wishlist.length, label: 'Saved' },
            { value: followed.length, label: 'Ateliers' },
            { value: requests.length, label: 'Requests' },
          ].map((stat, i) => (
            <React.Fragment key={stat.label}>
              {i > 0 ? <View style={styles.statDivider} /> : null}
              <View style={styles.stat}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            </React.Fragment>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Account</Text>
          <View style={styles.menuCard}>
            {menu.map((item, index) => (
              <React.Fragment key={item.title}>
                {index > 0 ? <Divider /> : null}
                <Pressable
                  onPress={() => router.push(item.href as never)}
                  style={({ pressed }) => [styles.menuRow, pressed && { opacity: 0.7 }]}>
                  <View style={styles.menuIcon}>
                    <Ionicons name={item.icon} size={17} color={colors.goldDeep} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.menuTitle}>{item.title}</Text>
                    <Text style={styles.menuCaption}>{item.caption}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={15} color={colors.mutedLight} />
                </Pressable>
              </React.Fragment>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Display currency</Text>
          <View style={styles.currencyRow}>
            {(Object.keys(currencies) as CurrencyCode[]).map((code) => (
              <Pressable
                key={code}
                onPress={() => setCurrency(code)}
                style={[styles.currencyChip, currency === code && styles.currencyChipActive]}>
                <Text style={[styles.currencySymbol, currency === code && { color: colors.ivory }]}>
                  {currencies[code].label}
                </Text>
                <Text style={[styles.currencyCode, currency === code && { color: 'rgba(247,241,229,0.7)' }]}>
                  {code}
                </Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.currencyNote}>
            Prices display in your chosen currency. Settlement is in Ghana cedi until Phase 2 payment
            routing goes live.
          </Text>
        </View>

        <View style={styles.designerCard}>
          <View style={styles.designerIcon}>
            <Ionicons name="storefront-outline" size={19} color={colors.goldBright} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.designerKicker}>For designers, brands, tailors & retailers</Text>
            <Text style={styles.designerTitle}>Open your atelier</Text>
            <Text style={styles.designerBody}>
              Publish collections, receive custom commissions and take part in AFRIK TRENDING.
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/designer-dashboard')}
            style={styles.designerArrow}>
            <Ionicons name="arrow-forward" size={16} color={colors.ink} />
          </Pressable>
        </View>

        {Platform.OS === 'web' ? (
          <Pressable onPress={() => router.push('/admin')} style={styles.adminCard}>
            <Ionicons name="grid-outline" size={16} color={colors.goldDeep} />
            <View style={{ flex: 1 }}>
              <Text style={styles.adminTitle}>Platform administration</Text>
              <Text style={styles.adminCaption}>Designer verification, moderation, AFRIK TRENDING</Text>
            </View>
            <Badge label="Web console" tone="neutral" />
          </Pressable>
        ) : null}

        <View style={styles.about}>
          <Text style={styles.aboutWord}>CLOTHIN D&apos;AFRIKA</Text>
          <Text style={styles.aboutText}>
            Pan-African fashion marketplace · Demo build, Phase 1{' '}
            {Platform.OS === 'web' ? '· web' : '· mobile'}
          </Text>
          <Text style={styles.aboutText}>MindsEYE Cr8tive Ltd · Accra, Ghana</Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerBlock: { paddingHorizontal: layout.page, paddingTop: 4, paddingBottom: 16 },
  kicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 2.4,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  title: { fontFamily: fonts.display, fontSize: 36, color: colors.ink, marginTop: 3 },
  identityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginHorizontal: layout.page,
    padding: 15,
    borderRadius: 16,
    backgroundColor: colors.ivorySoft,
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.08)',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.display, fontSize: 20, color: colors.ivory },
  name: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },
  place: { fontFamily: fonts.body, fontSize: 10.5, color: colors.muted, marginTop: 1 },
  signOut: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10.5, color: colors.muted, textDecorationLine: 'underline' },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginHorizontal: layout.page,
    marginTop: 14,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
  },
  stat: { alignItems: 'center', gap: 2 },
  statValue: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 16, color: colors.ink },
  statLabel: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  statDivider: { width: 1, height: 22, backgroundColor: colors.line },
  section: { marginTop: 26, paddingHorizontal: layout.page },
  sectionLabel: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: colors.muted,
    marginBottom: 10,
  },
  menuCard: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    backgroundColor: colors.ivorySoft,
    paddingHorizontal: 12,
  },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13 },
  menuIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(198,161,90,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTitle: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 13, color: colors.ink },
  menuCaption: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, marginTop: 1 },
  currencyRow: { flexDirection: 'row', gap: 8 },
  currencyChip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.14)',
    gap: 1,
  },
  currencyChipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  currencySymbol: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 13, color: colors.ink },
  currencyCode: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 7.5,
    letterSpacing: 1,
    color: colors.muted,
  },
  currencyNote: {
    fontFamily: fonts.body,
    fontSize: 9.5,
    lineHeight: 15,
    color: colors.mutedLight,
    marginTop: 8,
  },
  designerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: layout.page,
    marginTop: 26,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.ink,
  },
  designerIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: 'rgba(198,161,90,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  designerKicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 7,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.goldBright,
  },
  designerTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.ivory, marginTop: 1 },
  designerBody: { fontFamily: fonts.body, fontSize: 9.5, lineHeight: 14, color: 'rgba(247,241,229,0.62)', marginTop: 2 },
  designerArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adminCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginHorizontal: layout.page,
    marginTop: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.ivorySoft,
  },
  adminTitle: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 12, color: colors.ink },
  adminCaption: { fontFamily: fonts.body, fontSize: 9.5, color: colors.muted, marginTop: 1 },
  about: { alignItems: 'center', marginTop: 30, gap: 3 },
  aboutWord: { fontFamily: fonts.display, fontSize: 13, letterSpacing: 2.4, color: colors.ink },
  aboutText: { fontFamily: fonts.body, fontSize: 9, color: colors.mutedLight },
});
