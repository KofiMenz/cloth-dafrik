import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { ProductCard } from '@/components/product-card';
import { Badge, Button, EmptyState, PageTitle, Screen, SectionHeader } from '@/components/ui';
import { designers, productById } from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

export default function WishlistScreen() {
  const { wishlist, followed, user } = useStore();
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, layout.maxWidth);
  const cardWidth = (contentWidth - layout.page * 2 - 12) / 2;

  const saved = wishlist.map((id) => productById(id)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const followedDesigners = designers.filter((d) => followed.includes(d.id));

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ alignItems: 'center', paddingBottom: 30 }}>
        <View style={{ width: contentWidth }}>
          <PageTitle
            kicker="Saved for later"
            title="Wishlist"
            subtitle={`${saved.length} ${saved.length === 1 ? 'piece' : 'pieces'} kept close.`}
          />

          {saved.length === 0 ? (
            <EmptyState
              icon="heart-outline"
              title="A rail waiting for you"
              body="Save the pieces you love and they will wait here. Start with the work of a verified atelier."
              action="Explore the marketplace"
              onAction={() => router.push('/(tabs)/explore')}
            />
          ) : (
            <View style={styles.grid}>
              {saved.map((product) => (
                <ProductCard key={product.id} product={product} width={cardWidth} />
              ))}
            </View>
          )}

          {!user ? (
            <View style={styles.signInCard}>
              <View style={{ flex: 1 }}>
                <Badge label="Account" tone="gold" />
                <Text style={styles.signInTitle}>Keep your wishlist on every device.</Text>
                <Text style={styles.signInBody}>
                  Create a customer account to sync saved pieces, measurements and order tracking.
                </Text>
              </View>
              <Button
                label="Sign in"
                variant="dark"
                onPress={() => router.push('/(tabs)/profile')}
                style={{ paddingVertical: 10, paddingHorizontal: 16 }}
              />
            </View>
          ) : null}

          <SectionHeader kicker="Ateliers you follow" title="Following" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
            {followedDesigners.map((designer) => (
              <Pressable
                key={designer.id}
                onPress={() => router.push(`/designer/${designer.id}`)}
                style={styles.followCard}>
                <Image source={designer.image} style={styles.followImage} contentFit="cover" />
                <Text style={styles.followBrand} numberOfLines={1}>
                  {designer.brand}
                </Text>
                <Text style={styles.followCountry}>{designer.country}</Text>
              </Pressable>
            ))}
            {followedDesigners.length === 0 ? (
              <Text style={styles.noFollows}>
                Follow an atelier from its storefront and it will appear here.
              </Text>
            ) : null}
          </ScrollView>

          <View style={styles.note}>
            <Text style={styles.noteText}>
              {saved.length > 0
                ? `${saved.length} saved ${saved.length === 1 ? 'piece' : 'pieces'} ready when you are. Checkout supports mobile money, cards and bank transfer.`
                : 'Checkout supports mobile money, cards and bank transfer across supported countries.'}
            </Text>
            <Button
              label="View your bag"
              variant="outline"
              onPress={() => router.push('/cart')}
              style={{ marginTop: 12, alignSelf: 'flex-start' }}
            />
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: layout.page,
  },
  signInCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginHorizontal: layout.page,
    marginTop: 40,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.ivorySoft,
    borderWidth: 1,
    borderColor: 'rgba(198,161,90,0.3)',
  },
  signInTitle: { fontFamily: fonts.display, fontSize: 19, color: colors.ink, marginTop: 5 },
  signInBody: { fontFamily: fonts.body, fontSize: 10.5, lineHeight: 16, color: colors.muted, marginTop: 3 },
  followCard: { width: 120 },
  followImage: { width: 120, height: 130, borderRadius: 12, backgroundColor: colors.ivoryDeep },
  followBrand: { fontFamily: fonts.display, fontSize: 16, color: colors.ink, marginTop: 6 },
  followCountry: { fontFamily: fonts.body, fontSize: 9.5, color: colors.muted },
  noFollows: { fontFamily: fonts.body, fontSize: 11.5, lineHeight: 18, color: colors.muted, maxWidth: 320 },
  note: {
    marginHorizontal: layout.page,
    marginTop: 30,
    padding: 16,
    borderRadius: 14,
    backgroundColor: 'rgba(198,161,90,0.10)',
  },
  noteText: { fontFamily: fonts.body, fontSize: 11.5, lineHeight: 18, color: 'rgba(11,10,9,0.72)' },
});
