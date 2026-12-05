import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/product-card';
import { Badge, Button, Screen, SectionHeader, Stars } from '@/components/ui';
import { designerById, products } from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

export default function DesignerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const designer = designerById(id ?? '');
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { followed, toggleFollow } = useStore();
  const pageWidth = Math.min(width, 760);
  const collection = products.filter((p) => p.designerId === designer.id);
  const isFollowing = followed.includes(designer.id);
  const cardWidth = (pageWidth - layout.page * 2 - 12) / 2;

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ alignItems: 'center', paddingBottom: 30 }}>
        <View style={{ width: pageWidth }}>
          <View style={styles.cover}>
            <Image source={designer.image} style={StyleSheet.absoluteFill} contentFit="cover" />
            <LinearGradient
              colors={['rgba(11,10,9,0.45)', 'rgba(11,10,9,0.15)', 'rgba(11,10,9,0.85)']}
              locations={[0, 0.4, 1]}
              style={StyleSheet.absoluteFill}
            />
            <View style={[styles.coverHeader, { top: insets.top + 4 }]}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Go back"
                onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/explore'))}
                style={styles.coverCircle}>
                <Ionicons name="chevron-back" size={22} color={colors.ink} />
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel="Share store" style={styles.coverCircle}>
                <Ionicons name="share-outline" size={18} color={colors.ink} />
              </Pressable>
            </View>
            <View style={styles.coverContent}>
              <Badge label="Verified atelier" tone="gold" />
              <Text style={styles.coverTitle}>{designer.brand}</Text>
              <Text style={styles.coverMeta}>
                {designer.city}, {designer.country} · Since {designer.since}
              </Text>
            </View>
          </View>

          <View style={styles.body}>
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{designer.products}</Text>
                <Text style={styles.statLabel}>Pieces</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>{designer.rating.toFixed(1)}</Text>
                <Text style={styles.statLabel}>Rating</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>{designer.followers.toLocaleString('en-US')}</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <Button
                label={isFollowing ? 'Following' : 'Follow'}
                variant={isFollowing ? 'outline' : 'dark'}
                onPress={() => toggleFollow(designer.id)}
                style={{ paddingVertical: 9, paddingHorizontal: 16, marginLeft: 'auto' }}
              />
            </View>

            <View style={styles.about}>
              <Text style={styles.aboutKicker}>The atelier</Text>
              <Text style={styles.aboutTitle}>{designer.specialty}</Text>
              <Text style={styles.aboutStory}>{designer.story}</Text>
              <View style={styles.aboutMetaRow}>
                <View style={styles.aboutMeta}>
                  <Ionicons name="location-outline" size={13} color={colors.goldDeep} />
                  <Text style={styles.aboutMetaText}>
                    {designer.city}, {designer.country}
                  </Text>
                </View>
                <View style={styles.aboutMeta}>
                  <Ionicons name="ribbon-outline" size={13} color={colors.goldDeep} />
                  <Text style={styles.aboutMetaText}>Designer since {designer.since}</Text>
                </View>
              </View>
            </View>

            <SectionHeader kicker={`${collection.length} pieces`} title="The collection" />
            <View style={styles.grid}>
              {collection.map((product) => (
                <ProductCard key={product.id} product={product} width={cardWidth} />
              ))}
            </View>

            <View style={styles.reviewsBlock}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={styles.reviewsTitle}>Atelier reviews</Text>
                <Stars rating={designer.rating} count={designer.reviews} />
              </View>
              <Text style={styles.reviewsBody}>
                {designer.reviews} verified reviews across the store. Custom commissions rated on fit,
                finishing and delivery time.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  cover: { height: 380, backgroundColor: colors.ink, justifyContent: 'flex-end' },
  coverHeader: {
    position: 'absolute',
    left: 14,
    right: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  coverCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(247,241,229,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverContent: { padding: layout.page, gap: 5 },
  coverTitle: { fontFamily: fonts.display, fontSize: 34, lineHeight: 36, color: colors.ivory },
  coverMeta: { fontFamily: fonts.body, fontSize: 11.5, color: 'rgba(247,241,229,0.8)' },
  body: { paddingHorizontal: layout.page, paddingTop: 16 },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  stat: { gap: 1 },
  statValue: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 14, color: colors.ink },
  statLabel: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  statDivider: { width: 1, height: 24, backgroundColor: colors.line },
  about: {
    marginTop: 20,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.ivorySoft,
    borderWidth: 1,
    borderColor: 'rgba(198,161,90,0.25)',
  },
  aboutKicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8.5,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: colors.goldDeep,
  },
  aboutTitle: { fontFamily: fonts.display, fontSize: 21, color: colors.ink, marginTop: 4 },
  aboutStory: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 19,
    color: colors.muted,
    marginTop: 7,
  },
  aboutMetaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 12 },
  aboutMeta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  aboutMetaText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10, color: colors.ink },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  reviewsBlock: {
    marginTop: 18,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    gap: 8,
  },
  reviewsTitle: { fontFamily: fonts.display, fontSize: 24, color: colors.ink },
  reviewsBody: { fontFamily: fonts.body, fontSize: 11.5, lineHeight: 18, color: colors.muted },
});
