import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { BagButton, Wordmark } from '@/components/ui';
import { designerById, productById, runwayPosts } from '@/data';
import { colors, fonts, layout } from '@/theme';

export default function RunwayScreen() {
  const { width } = useWindowDimensions();
  const pageWidth = Math.min(width, layout.maxWidth);
  const [featured, ...rest] = runwayPosts;
  const featuredDesigner = designerById(featured.designerId);

  return (
    <View style={{ flex: 1, backgroundColor: colors.ink }}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ alignItems: 'center', paddingBottom: 30 }}>
        <View style={{ width: pageWidth }}>
          <View style={styles.header}>
            <Wordmark light />
            <BagButton light />
          </View>

          <View style={styles.intro}>
            <Text style={styles.kicker}>The runway</Text>
            <Text style={styles.title}>Collections,{'\n'}in motion.</Text>
            <Text style={styles.subtitle}>
              Shows, studio films and behind-the-scenes edits from African ateliers. Every look is
              shoppable today — video playback arrives in Phase 3.
            </Text>
          </View>

          <View style={styles.featured}>
            <Image source={featured.image} style={StyleSheet.absoluteFill} contentFit="cover" />
            <LinearGradient
              colors={['rgba(11,10,9,0.10)', 'rgba(11,10,9,0.30)', 'rgba(11,10,9,0.94)']}
              locations={[0, 0.5, 1]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.featuredTop}>
              <View style={styles.livePill}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>This week</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Shop the featured look"
                onPress={() => router.push(`/product/${featured.looks[0]}`)}
                style={styles.playCircle}>
                <Ionicons name="play" size={16} color={colors.ink} style={{ marginLeft: 2 }} />
              </Pressable>
            </View>
            <View style={styles.featuredContent}>
              <Text style={styles.featuredMeta}>
                {featuredDesigner.brand} · {featured.views} views
              </Text>
              <Text style={styles.featuredTitle}>{featured.title}</Text>
              <Text style={styles.featuredNote}>{featured.note}</Text>
              <Text style={styles.shopLabel}>Shop the look</Text>
              <View style={styles.lookRow}>
                {featured.looks.map((productId) => (
                  <LookChip key={productId} productId={productId} />
                ))}
              </View>
            </View>
          </View>

          <View style={styles.dividerRow}>
            <Text style={styles.dividerLabel}>More from the runways</Text>
            <View style={styles.dividerLine} />
          </View>

          {rest.map((post) => {
            const designer = designerById(post.designerId);
            return (
              <View key={post.id} style={styles.post}>
                <Pressable
                  style={styles.postImageWrap}
                  onPress={() => router.push(`/product/${post.looks[0]}`)}>
                  <Image source={post.image} style={StyleSheet.absoluteFill} contentFit="cover" />
                  <LinearGradient
                    colors={['transparent', 'rgba(11,10,9,0.78)']}
                    style={StyleSheet.absoluteFill}
                  />
                  <View style={styles.postPlay}>
                    <Ionicons name="play" size={11} color={colors.ink} />
                  </View>
                  <Text style={styles.postViews}>{post.views} views</Text>
                </Pressable>
                <View style={styles.postBody}>
                  <Text style={styles.postDesigner}>
                    {designer.brand} · {designer.country}
                  </Text>
                  <Text style={styles.postTitle}>{post.title}</Text>
                  <Text style={styles.postNote}>{post.note}</Text>
                  <View style={styles.lookRow}>
                    {post.looks.map((productId) => (
                      <LookChip key={productId} productId={productId} />
                    ))}
                  </View>
                </View>
              </View>
            );
          })}

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Cloth is memory. These films are an invitation — to watch, then to wear.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function LookChip({ productId }: { productId: string }) {
  const product = productById(productId);
  if (!product) return null;
  return (
    <Pressable onPress={() => router.push(`/product/${product.id}`)} style={styles.lookChip}>
      <Image source={product.images[0]} style={styles.lookImage} contentFit="cover" />
      <View style={{ flex: 1 }}>
        <Text style={styles.lookName} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.lookCategory}>{product.category}</Text>
      </View>
      <Ionicons name="arrow-forward" size={12} color={colors.goldBright} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.page,
    paddingTop: 6,
    paddingBottom: 10,
  },
  intro: { paddingHorizontal: layout.page, paddingTop: 14, paddingBottom: 20 },
  kicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 2.6,
    textTransform: 'uppercase',
    color: colors.goldBright,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 42,
    color: colors.ivory,
    marginTop: 8,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 19,
    color: 'rgba(247,241,229,0.66)',
    marginTop: 10,
    maxWidth: 520,
  },
  featured: {
    marginHorizontal: layout.page,
    height: 470,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: colors.inkSoft,
    justifyContent: 'flex-end',
  },
  featuredTop: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(11,10,9,0.6)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  liveDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.gold },
  liveText: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.ivory,
  },
  playCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredContent: { padding: 18 },
  featuredMeta: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 9.5,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.goldBright,
  },
  featuredTitle: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 32,
    color: colors.ivory,
    marginTop: 5,
  },
  featuredNote: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 18,
    color: 'rgba(247,241,229,0.72)',
    marginTop: 6,
    maxWidth: 460,
  },
  shopLabel: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8.5,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.62)',
    marginTop: 16,
    marginBottom: 8,
  },
  lookRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  lookChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(247,241,229,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(247,241,229,0.16)',
    borderRadius: 10,
    padding: 6,
    paddingRight: 10,
    minWidth: 150,
    flex: 1,
    maxWidth: 240,
  },
  lookImage: { width: 34, height: 42, borderRadius: 6 },
  lookName: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10.5, color: colors.ivory },
  lookCategory: {
    fontFamily: fonts.body,
    fontSize: 8.5,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.62)',
    marginTop: 1,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: layout.page,
    marginTop: 30,
    marginBottom: 6,
  },
  dividerLabel: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.62)',
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: 'rgba(247,241,229,0.14)' },
  post: {
    marginHorizontal: layout.page,
    marginTop: 22,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(247,241,229,0.10)',
  },
  postImageWrap: {
    height: 190,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: colors.inkSoft,
    justifyContent: 'flex-end',
  },
  postPlay: {
    position: 'absolute',
    top: 12,
    left: 12,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(247,241,229,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  postViews: {
    position: 'absolute',
    right: 12,
    bottom: 10,
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8.5,
    letterSpacing: 0.8,
    color: 'rgba(247,241,229,0.8)',
  },
  postBody: { paddingTop: 12 },
  postDesigner: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8.5,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: colors.goldBright,
  },
  postTitle: { fontFamily: fonts.display, fontSize: 25, color: colors.ivory, marginTop: 3 },
  postNote: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 18,
    color: 'rgba(247,241,229,0.62)',
    marginTop: 4,
    marginBottom: 12,
  },
  footer: {
    paddingHorizontal: layout.page,
    paddingTop: 26,
    alignItems: 'center',
  },
  footerText: {
    fontFamily: fonts.displayItalic,
    fontStyle: 'italic',
    fontSize: 15,
    lineHeight: 23,
    color: 'rgba(247,241,229,0.62)',
    textAlign: 'center',
    maxWidth: 420,
  },
});
