import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge, Button, Divider, Screen, Stars } from '@/components/ui';
import {
  designerById,
  formatPrice,
  productById,
  reviewsSeed,
} from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = productById(id ?? '');
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { currency, wishlist, toggleWishlist, addToCart, cart, followed, toggleFollow } = useStore();
  const [size, setSize] = useState(product?.sizes[0] ?? '');
  const [colour, setColour] = useState(product?.colours[0] ?? '');
  const [index, setIndex] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <Screen>
        <View style={{ padding: 24 }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 28, color: colors.ink }}>
            This piece is no longer on the rail.
          </Text>
          <Button label="Back to explore" onPress={() => router.replace('/(tabs)/explore')} style={{ marginTop: 16 }} />
        </View>
      </Screen>
    );
  }

  const designer = designerById(product.designerId);
  const saved = wishlist.includes(product.id);
  const inCart = cart.some((line) => line.productId === product.id);
  const pageWidth = Math.min(width, 760);

  const onMomentumEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
    setIndex(next);
  };

  return (
    <Screen style={{ backgroundColor: colors.ivorySoft }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ alignItems: 'center', paddingBottom: 130 }}>
        <View style={{ width: pageWidth }}>
          <View style={{ height: pageWidth / 0.78 }}>
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={onMomentumEnd}>
              {product.images.map((image, i) => (
                <Image
                  key={i}
                  source={image}
                  style={{ width: pageWidth, height: pageWidth / 0.78 }}
                  contentFit="cover"
                  transition={250}
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              ))}
            </ScrollView>
            <LinearGradient
              colors={['rgba(11,10,9,0.28)', 'transparent']}
              style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 120 }}
              pointerEvents="none"
            />
            <View style={[styles.overlayHeader, { top: insets.top + 4 }]}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Go back"
                onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/home'))}
                style={styles.overlayCircle}>
                <Ionicons name="chevron-back" size={22} color={colors.ink} />
              </Pressable>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Save to wishlist"
                  onPress={() => toggleWishlist(product.id)}
                  style={styles.overlayCircle}>
                  <Ionicons
                    name={saved ? 'heart' : 'heart-outline'}
                    size={19}
                    color={saved ? colors.burgundy : colors.ink}
                  />
                </Pressable>
              </View>
            </View>
            <View style={styles.dots}>
              {product.images.map((_, i) => (
                <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
              ))}
            </View>
          </View>

          <View style={{ paddingHorizontal: layout.page, paddingTop: 20 }}>
            <View style={styles.badgeRow}>
              <Badge label={product.availability} tone="gold" />
              {product.verified ? <Badge label="Verified designer" tone="green" /> : null}
              <Badge label={product.fabric} tone="neutral" />
            </View>

            <Pressable
              onPress={() => router.push(`/designer/${designer.id}`)}
              style={{ marginTop: 14 }}>
              <Text style={styles.brand}>{designer.brand} · {product.country}</Text>
            </Pressable>
            <Text style={styles.title}>{product.name}</Text>
            <View style={styles.ratingRow}>
              <Stars rating={product.rating} count={product.reviews} />
              <Text style={styles.reviewLink}>Read reviews</Text>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.price}>{formatPrice(product.price, currency)}</Text>
              <Text style={styles.priceNote}>
                {product.availability === 'Ready-made' ? 'Ready to ship' : `Made in ${product.production.toLowerCase()}`}
              </Text>
            </View>

            <Text style={styles.description}>{product.description}</Text>

            <Divider />

            <View style={styles.optionHeader}>
              <Text style={styles.optionLabel}>Choose size</Text>
              <Pressable onPress={() => router.push('/measurements')} style={{ flexDirection: 'row', gap: 4, alignItems: 'center' }}>
                <Ionicons name="body-outline" size={12} color={colors.goldDeep} />
                <Text style={styles.optionLink}>Saved measurements</Text>
              </Pressable>
            </View>
            <View style={styles.wrapRow}>
              {product.sizes.map((option) => (
                <Pressable
                  key={option}
                  onPress={() => setSize(option)}
                  style={[styles.sizeChip, size === option && styles.sizeChipActive]}>
                  <Text style={[styles.sizeText, size === option && { color: colors.ivory }]}>
                    {option}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.optionLabel, { marginTop: 22 }]}>Colour</Text>
            <View style={styles.wrapRow}>
              {product.colours.map((option) => (
                <Pressable
                  key={option}
                  onPress={() => setColour(option)}
                  style={[styles.colourChip, colour === option && { borderColor: colors.ink }]}>
                  <View
                    style={[
                      styles.colourSwatch,
                      {
                        backgroundColor:
                          option.toLowerCase().includes('gold') || option.toLowerCase().includes('amber')
                            ? '#C6A15A'
                            : option.toLowerCase().includes('indigo') || option.toLowerCase().includes('cobalt')
                              ? '#2F3E6B'
                              : option.toLowerCase().includes('ivory')
                                ? '#EDE2CE'
                                : option.toLowerCase().includes('burgundy')
                                  ? '#5C1F2E'
                                  : option.toLowerCase().includes('forest') || option.toLowerCase().includes('green')
                                    ? '#1E3A2B'
                                    : option.toLowerCase().includes('rust') || option.toLowerCase().includes('clay')
                                      ? '#A65E3F'
                                      : '#55402C',
                      },
                    ]}
                  />
                  <Text style={styles.colourText}>{option}</Text>
                </Pressable>
              ))}
            </View>

            {product.customisable ? (
              <View style={styles.customCard}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                  <Ionicons name="cut-outline" size={15} color={colors.goldBright} />
                  <Text style={styles.customKicker}>Make it yours</Text>
                </View>
                <Text style={styles.customTitle}>A piece cut to your measurements.</Text>
                <Text style={styles.customBody}>
                  Send your measurements, fabric preference and inspiration. {designer.name.split(' ')[0]} replies
                  with a quotation and production estimate.
                </Text>
                <Button
                  label="Request a custom piece"
                  variant="ghost"
                  onPress={() => router.push(`/custom/${product.id}`)}
                  style={{ marginTop: 14, alignSelf: 'flex-start' }}
                />
              </View>
            ) : null}

            <View style={styles.specCard}>
              {[
                { icon: 'shirt-outline' as const, label: 'Material', value: product.material },
                { icon: 'time-outline' as const, label: 'Production', value: product.production },
                { icon: 'airplane-outline' as const, label: 'Delivery', value: product.delivery },
                { icon: 'shield-checkmark-outline' as const, label: 'Protection', value: 'Order protected · 7-day returns' },
              ].map((row) => (
                <View key={row.label} style={styles.specRow}>
                  <Ionicons name={row.icon} size={15} color={colors.goldDeep} />
                  <Text style={styles.specLabel}>{row.label}</Text>
                  <Text style={styles.specValue}>{row.value}</Text>
                </View>
              ))}
            </View>

            <View style={styles.designerCard}>
              <Image source={designer.image} style={styles.designerImage} contentFit="cover" />
              <View style={{ flex: 1 }}>
                <Text style={styles.designerKicker}>
                  {designer.city}, {designer.country}
                </Text>
                <Text style={styles.designerBrand}>{designer.brand}</Text>
                <Text style={styles.designerName}>by {designer.name}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 }}>
                  <Pressable
                    onPress={() => toggleFollow(designer.id)}
                    style={[styles.followButton, followed.includes(designer.id) && { backgroundColor: colors.ink }]}>
                    <Text
                      style={[
                        styles.followText,
                        followed.includes(designer.id) && { color: colors.ivory },
                      ]}>
                      {followed.includes(designer.id) ? 'Following' : 'Follow'}
                    </Text>
                  </Pressable>
                  <Pressable onPress={() => router.push(`/designer/${designer.id}`)}>
                    <Text style={styles.visitLink}>Visit store</Text>
                  </Pressable>
                </View>
              </View>
            </View>

            <View style={styles.reviewHeader}>
              <Text style={styles.reviewTitle}>Reviews</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name="star" size={13} color={colors.goldDeep} />
                <Text style={styles.reviewScore}>
                  {product.rating.toFixed(1)} · {product.reviews} verified
                </Text>
              </View>
            </View>
            {reviewsSeed.slice(0, 3).map((review) => (
              <View key={review.name} style={styles.reviewItem}>
                <View style={styles.reviewTop}>
                  <Text style={styles.reviewName}>{review.name}</Text>
                  <Text style={styles.reviewMeta}>{review.city} · {review.date}</Text>
                </View>
                <Stars rating={review.rating} />
                <Text style={styles.reviewText}>{review.text}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bagBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.bagPrice}>{formatPrice(product.price, currency)}</Text>
          <Text style={styles.bagMeta}>
            {size ? `Size ${size}` : 'Select size'} · {colour}
          </Text>
        </View>
        {inCart && added ? (
          <Button label="View bag" variant="dark" onPress={() => router.push('/cart')} style={{ flex: 1 }} />
        ) : (
          <Button
            label="Add to bag"
            icon="bag-add-outline"
            onPress={() => {
              addToCart(product, size, colour);
              setAdded(true);
            }}
            style={{ flex: 1 }}
          />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  overlayHeader: {
    position: 'absolute',
    left: 14,
    right: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  overlayCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(247,241,229,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: {
    position: 'absolute',
    bottom: 14,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  dot: { width: 5, height: 5, borderRadius: 3, backgroundColor: 'rgba(247,241,229,0.55)' },
  dotActive: { width: 18, backgroundColor: colors.ivory },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  brand: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9.5,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.goldDeep,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 34,
    color: colors.ink,
    marginTop: 5,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  reviewLink: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 10,
    letterSpacing: 0.4,
    color: colors.muted,
    textDecorationLine: 'underline',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
    marginTop: 14,
    marginBottom: 12,
  },
  price: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 22, color: colors.ink },
  priceNote: { fontFamily: fonts.body, fontSize: 10.5, color: colors.muted },
  description: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 21,
    color: 'rgba(11,10,9,0.72)',
    marginBottom: 20,
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 10,
  },
  optionLabel: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9.5,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  optionLink: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10, color: colors.goldDeep },
  wrapRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sizeChip: {
    minWidth: 46,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.18)',
    alignItems: 'center',
  },
  sizeChipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  sizeText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 11.5, color: colors.ink },
  colourChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.14)',
  },
  colourSwatch: { width: 13, height: 13, borderRadius: 7, borderWidth: 1, borderColor: 'rgba(11,10,9,0.12)' },
  colourText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 11, color: colors.ink },
  customCard: {
    marginTop: 24,
    backgroundColor: colors.ink,
    borderRadius: 18,
    padding: 18,
  },
  customKicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8.5,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: colors.goldBright,
  },
  customTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 26,
    color: colors.ivory,
    marginTop: 8,
  },
  customBody: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 17.5,
    color: 'rgba(247,241,229,0.72)',
    marginTop: 6,
  },
  specCard: {
    marginTop: 22,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    paddingHorizontal: 14,
    backgroundColor: colors.ivory,
  },
  specRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(11,10,9,0.06)',
  },
  specLabel: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 10,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.muted,
    width: 78,
  },
  specValue: { flex: 1, fontFamily: fonts.body, fontSize: 11.5, color: colors.ink },
  designerCard: {
    flexDirection: 'row',
    gap: 13,
    marginTop: 22,
    padding: 13,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(198,161,90,0.35)',
    backgroundColor: colors.ivorySoft,
  },
  designerImage: { width: 74, height: 92, borderRadius: 10 },
  designerKicker: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8.5,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  designerBrand: { fontFamily: fonts.display, fontSize: 19, color: colors.ink, marginTop: 2 },
  designerName: { fontFamily: fonts.body, fontSize: 10.5, color: colors.muted },
  followButton: {
    borderWidth: 1,
    borderColor: colors.ink,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: colors.ink,
  },
  followText: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.ivory,
  },
  visitLink: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 10.5,
    color: colors.goldDeep,
    textDecorationLine: 'underline',
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 12,
  },
  reviewTitle: { fontFamily: fonts.display, fontSize: 26, color: colors.ink },
  reviewScore: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10.5, color: colors.muted },
  reviewItem: {
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    gap: 5,
  },
  reviewTop: { flexDirection: 'row', justifyContent: 'space-between' },
  reviewName: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 12.5, color: colors.ink },
  reviewMeta: { fontFamily: fonts.body, fontSize: 9.5, color: colors.muted },
  reviewText: { fontFamily: fonts.body, fontSize: 11.5, lineHeight: 17.5, color: colors.muted },
  bagBar: {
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
  bagPrice: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 17, color: colors.ink },
  bagMeta: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, marginTop: 1 },
});
