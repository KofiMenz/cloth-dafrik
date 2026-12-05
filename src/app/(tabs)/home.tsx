import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Badge, Button, Screen, SectionHeader, Stars, TopBar } from '@/components/ui';
import {
  IMG,
  countries,
  designerById,
  designers,
  formatPrice,
  productById,
  runwayPosts,
  trending,
} from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

export default function HomeScreen() {
  const { currency, followed, toggleFollow } = useStore();
  const [voted, setVoted] = useState<string[]>([]);
  const designerOfMonth = designers[0];

  const openCountry = (country: string) => {
    router.push({ pathname: '/(tabs)/explore', params: { country } });
  };

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 8 }}>
        <TopBar />

        <View style={styles.heroWrap}>
          <Image source={IMG.hero} style={StyleSheet.absoluteFill} contentFit="cover" transition={300} loading="eager" />
          <LinearGradient
            colors={['rgba(11,10,9,0.08)', 'rgba(11,10,9,0.20)', 'rgba(11,10,9,0.92)']}
            locations={[0, 0.45, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroContent}>
            <Text style={styles.heroKicker}>The continental edit · SS/26</Text>
            <Text style={styles.heroTitle}>
              Africa,{'\n'}
              <Text style={styles.heroItalic}>dressed</Text> differently.
            </Text>
            <Text style={styles.heroBody}>
              Discover Africa. Wear Africa. Celebrate Africa.
            </Text>
            <View style={styles.heroActions}>
              <Button
                label="Explore collections"
                icon="arrow-forward"
                onPress={() => router.push('/(tabs)/explore')}
              />
              <Pressable style={styles.heroLink} onPress={() => router.push('/(tabs)/runway')}>
                <View style={styles.playDot}>
                  <Ionicons name="play" size={9} color={colors.ivory} />
                </View>
                <Text style={styles.heroLinkText}>Watch the runway</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.trustStrip}>
          {[
            { icon: 'shield-checkmark-outline' as const, label: 'Verified designers' },
            { icon: 'cut-outline' as const, label: 'Made to measure' },
            { icon: 'airplane-outline' as const, label: 'Ships worldwide' },
          ].map((item) => (
            <View key={item.label} style={styles.trustItem}>
              <Ionicons name={item.icon} size={14} color={colors.goldDeep} />
              <Text style={styles.trustText}>{item.label}</Text>
            </View>
          ))}
        </View>

        <SectionHeader
          kicker="Afrik trending"
          title="Voted by the continent"
          action="See all"
          onAction={() => router.push('/(tabs)/explore')}
        />

        <View style={styles.trendingList}>
          {trending.map((entry) => {
            const product = productById(entry.productId);
            if (!product) return null;
            const designer = designerById(product.designerId);
            const hasVoted = voted.includes(entry.productId);
            return (
              <View key={entry.productId} style={styles.trendRow}>
                <Pressable
                  onPress={() => router.push(`/product/${product.id}`)}
                  style={({ pressed }) => [styles.trendMain, pressed && { opacity: 0.9 }]}>
                  <Text style={styles.rank}>{entry.rank}</Text>
                  <Image source={product.images[0]} style={styles.trendImage} contentFit="cover" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.trendLabel}>{entry.label}</Text>
                    <Text style={styles.trendName} numberOfLines={1}>
                      {product.name}
                    </Text>
                    <Text style={styles.trendBrand} numberOfLines={1}>
                      {designer.brand} · {product.country}
                    </Text>
                    <Text style={styles.trendPrice}>{formatPrice(product.price, currency)}</Text>
                  </View>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Vote for this design"
                  onPress={() =>
                    setVoted((current) =>
                      current.includes(entry.productId)
                        ? current.filter((id) => id !== entry.productId)
                        : [...current, entry.productId],
                    )
                  }
                  style={[styles.vote, hasVoted && styles.voteActive]}>
                  <Ionicons
                    name={hasVoted ? 'arrow-up-circle' : 'arrow-up-circle-outline'}
                    size={17}
                    color={hasVoted ? colors.ink : colors.goldDeep}
                  />
                  <Text style={[styles.voteText, hasVoted && { color: colors.ink }]}>
                    {(entry.votes + (hasVoted ? 1 : 0)).toLocaleString('en-US')}
                  </Text>
                </Pressable>
              </View>
            );
          })}
        </View>

        <SectionHeader
          kicker="Shop by origin"
          title="Eight countries, one wardrobe"
          action="All"
          onAction={() => router.push('/(tabs)/explore')}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.countryRow}>
          {countries.map((country) => (
            <Pressable
              key={country.name}
              onPress={() => openCountry(country.name)}
              style={({ pressed }) => [
                styles.countryCard,
                { backgroundColor: country.tone },
                pressed && { opacity: 0.9 },
              ]}>
              <Text style={styles.countryName}>{country.name}</Text>
              <Text style={styles.countryFabric}>{country.fabric}</Text>
              <Ionicons
                name="arrow-forward"
                size={14}
                color="rgba(247,241,229,0.7)"
                style={{ marginTop: 'auto' }}
              />
            </Pressable>
          ))}
        </ScrollView>

        <SectionHeader kicker="The edits" title="Collections" />
        <View style={styles.editGrid}>
          <Pressable
            style={styles.editCard}
            onPress={() => router.push({ pathname: '/(tabs)/explore', params: { category: 'Women' } })}>
            <Image source={IMG.women} style={StyleSheet.absoluteFill} contentFit="cover" />
            <LinearGradient colors={['transparent', 'rgba(11,10,9,0.86)']} style={StyleSheet.absoluteFill} />
            <View style={styles.editLabel}>
              <Text style={styles.editKicker}>01 — The leading edit</Text>
              <Text style={styles.editTitle}>Women</Text>
              <Text style={styles.editMeta}>Ankara · Bazin · Kente</Text>
            </View>
          </Pressable>
          <Pressable
            style={[styles.editCard, { marginTop: 30 }]}
            onPress={() => router.push({ pathname: '/(tabs)/explore', params: { category: 'Men' } })}>
            <Image source={IMG.men} style={StyleSheet.absoluteFill} contentFit="cover" />
            <LinearGradient colors={['transparent', 'rgba(11,10,9,0.86)']} style={StyleSheet.absoluteFill} />
            <View style={styles.editLabel}>
              <Text style={styles.editKicker}>02 — Ceremony</Text>
              <Text style={styles.editTitle}>Men</Text>
              <Text style={styles.editMeta}>Agbada · Kaftan</Text>
            </View>
          </Pressable>
        </View>
        <Pressable
          style={styles.wideEdit}
          onPress={() => router.push({ pathname: '/(tabs)/explore', params: { category: 'Accessories' } })}>
          <Image source={IMG.accessories} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient
            colors={['rgba(11,10,9,0.05)', 'rgba(11,10,9,0.80)']}
            start={{ x: 0, y: 0.2 }}
            end={{ x: 0.9, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={[styles.editLabel, { maxWidth: 220 }]}>
            <Text style={styles.editKicker}>03 — Handmade</Text>
            <Text style={styles.editTitle}>Accessories</Text>
            <Text style={styles.editMeta}>Bags · Jewellery · Sandals</Text>
          </View>
        </Pressable>

        <SectionHeader kicker="Designer of the month" title="Nkyinkyim Atelier" />
        <View style={styles.designerCard}>
          <Image source={designerOfMonth.image} style={styles.designerImage} contentFit="cover" />
          <View style={{ flex: 1 }}>
            <Badge label="Verified atelier" tone="gold" />
            <Text style={styles.designerName}>{designerOfMonth.name}</Text>
            <Text style={styles.designerMeta}>
              {designerOfMonth.city}, {designerOfMonth.country} · Since {designerOfMonth.since}
            </Text>
            <Stars rating={designerOfMonth.rating} count={designerOfMonth.reviews} />
            <Text style={styles.designerStory} numberOfLines={3}>
              {designerOfMonth.story}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
              <Button
                label={followed.includes(designerOfMonth.id) ? 'Following' : 'Follow atelier'}
                variant={followed.includes(designerOfMonth.id) ? 'outline' : 'gold'}
                onPress={() => toggleFollow(designerOfMonth.id)}
                style={{ paddingVertical: 10, paddingHorizontal: 16 }}
              />
              <Pressable
                onPress={() => router.push(`/designer/${designerOfMonth.id}`)}
                style={styles.storeLink}>
                <Text style={styles.storeLinkText}>Visit store</Text>
                <Ionicons name="arrow-forward" size={12} color={colors.ink} />
              </Pressable>
            </View>
          </View>
        </View>

        <SectionHeader
          kicker="The runway"
          title="New this week"
          action="Watch"
          onAction={() => router.push('/(tabs)/runway')}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: layout.page, gap: 14 }}>
          {runwayPosts.slice(0, 3).map((post) => (
            <Pressable
              key={post.id}
              style={styles.runwayCard}
              onPress={() => router.push('/(tabs)/runway')}>
              <View style={styles.runwayImageWrap}>
                <Image source={post.image} style={StyleSheet.absoluteFill} contentFit="cover" />
                <LinearGradient colors={['transparent', 'rgba(11,10,9,0.65)']} style={StyleSheet.absoluteFill} />
                <View style={styles.playBadge}>
                  <Ionicons name="play" size={11} color={colors.ink} />
                </View>
                <Text style={styles.runwayViews}>{post.views} views</Text>
              </View>
              <Text style={styles.runwayTitle} numberOfLines={1}>
                {post.title}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerWord}>CLOTHIN D&apos;AFRIKA</Text>
          <Text style={styles.footerLine}>Discover Africa. Wear Africa. Celebrate Africa.</Text>
          <View style={styles.footerMetaRow}>
            <Text style={styles.footerMeta}>MindsEYE Cr8tive Ltd · Accra</Text>
            <Text style={styles.footerMeta}>For the continent & the diaspora</Text>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heroWrap: {
    marginHorizontal: layout.page,
    height: 480,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: colors.ink,
  },
  heroContent: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 22,
  },
  heroKicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 2.6,
    textTransform: 'uppercase',
    color: colors.goldBright,
    marginBottom: 10,
  },
  heroTitle: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 41,
    letterSpacing: -0.4,
    color: colors.ivory,
  },
  heroItalic: { fontFamily: fonts.displayItalic, fontStyle: 'italic', color: colors.goldBright },
  heroBody: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 19,
    color: 'rgba(247,241,229,0.82)',
    marginTop: 10,
  },
  heroActions: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 20, flexWrap: 'wrap' },
  heroLink: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  playDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(247,241,229,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroLinkText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 11.5, color: colors.ivory },
  trustStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: layout.page,
    marginTop: 18,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.line,
  },
  trustItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  trustText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 9.5, letterSpacing: 0.4, color: colors.muted },
  trendingList: { paddingHorizontal: layout.page, gap: 14 },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  trendMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rank: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.goldDeep,
    width: 24,
    textAlign: 'center',
  },
  trendImage: { width: 62, height: 78, borderRadius: 10, backgroundColor: colors.ivoryDeep },
  trendLabel: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8,
    letterSpacing: 1.3,
    textTransform: 'uppercase',
    color: colors.goldDeep,
  },
  trendName: { fontFamily: fonts.display, fontSize: 18, color: colors.ink, marginTop: 1 },
  trendBrand: { fontFamily: fonts.body, fontSize: 10.5, color: colors.muted, marginTop: 1 },
  trendPrice: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 11.5, color: colors.ink, marginTop: 3 },
  vote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(198,161,90,0.45)',
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  voteActive: { backgroundColor: colors.gold, borderColor: colors.gold },
  voteText: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 9.5, color: colors.goldDeep },
  countryRow: { paddingHorizontal: layout.page, gap: 10 },
  countryCard: {
    width: 150,
    height: 108,
    borderRadius: 14,
    padding: 13,
  },
  countryName: { fontFamily: fonts.display, fontSize: 21, lineHeight: 23, color: colors.ivory },
  countryFabric: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8.5,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.66)',
    marginTop: 2,
  },
  editGrid: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: layout.page,
  },
  editCard: {
    flex: 1,
    height: 250,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.ivoryDeep,
    justifyContent: 'flex-end',
  },
  editLabel: { padding: 15 },
  editKicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 7.5,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.goldBright,
  },
  editTitle: { fontFamily: fonts.display, fontSize: 26, color: colors.ivory, marginTop: 2 },
  editMeta: { fontFamily: fonts.body, fontSize: 10, color: 'rgba(247,241,229,0.72)', marginTop: 1 },
  wideEdit: {
    marginHorizontal: layout.page,
    marginTop: 12,
    height: 190,
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    backgroundColor: colors.ivoryDeep,
  },
  designerCard: {
    flexDirection: 'row',
    gap: 16,
    marginHorizontal: layout.page,
    backgroundColor: colors.ivorySoft,
    borderWidth: 1,
    borderColor: 'rgba(198,161,90,0.28)',
    borderRadius: 18,
    padding: 14,
  },
  designerImage: { width: 104, height: 150, borderRadius: 12, backgroundColor: colors.ivoryDeep },
  designerName: { fontFamily: fonts.display, fontSize: 21, color: colors.ink, marginTop: 6 },
  designerMeta: { fontFamily: fonts.body, fontSize: 10.5, color: colors.muted, marginBottom: 5 },
  designerStory: { fontFamily: fonts.body, fontSize: 10.5, lineHeight: 16, color: colors.muted, marginTop: 6 },
  storeLink: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 4 },
  storeLinkText: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 10.5,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.ink,
  },
  runwayCard: { width: 230 },
  runwayImageWrap: {
    height: 142,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: colors.ink,
    justifyContent: 'flex-end',
  },
  playBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(247,241,229,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  runwayViews: {
    position: 'absolute',
    right: 10,
    bottom: 9,
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8.5,
    letterSpacing: 0.6,
    color: 'rgba(247,241,229,0.82)',
  },
  runwayTitle: { fontFamily: fonts.display, fontSize: 17, color: colors.ink, marginTop: 7 },
  footer: {
    marginTop: 40,
    backgroundColor: colors.ink,
    paddingVertical: 34,
    paddingHorizontal: layout.page,
    alignItems: 'center',
    gap: 6,
    marginHorizontal: -0,
  },
  footerWord: {
    fontFamily: fonts.display,
    fontSize: 17,
    letterSpacing: 3,
    color: colors.ivory,
  },
  footerLine: {
    fontFamily: fonts.displayItalic,
    fontStyle: 'italic',
    fontSize: 14,
    color: colors.goldBright,
    textAlign: 'center',
  },
  footerMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(247,241,229,0.14)',
  },
  footerMeta: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8.5,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.68)',
  },
});
