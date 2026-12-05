import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';

import { ProductCard } from '@/components/product-card';
import { Badge, Button, Chip, EmptyState, PageTitle, Screen } from '@/components/ui';
import { categories, countries, products, type Availability } from '@/data';
import { colors, fonts, layout } from '@/theme';

const availabilities: Availability[] = ['Ready-made', 'Made-to-order', 'Custom-made', 'Pre-order'];
const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Made to measure'];
const priceOptions = [
  { label: 'Any price', value: null },
  { label: 'Under GH₵ 500', value: 500 },
  { label: 'Under GH₵ 1,000', value: 1000 },
  { label: 'Under GH₵ 2,500', value: 2500 },
];

export default function ExploreScreen() {
  const params = useLocalSearchParams<{ country?: string; category?: string }>();
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, layout.maxWidth);

  const [query, setQuery] = useState('');
  const [country, setCountry] = useState<string>(params.country ?? 'All');
  const [category, setCategory] = useState<string>(params.category ?? 'All');
  const [showFilters, setShowFilters] = useState(false);
  const [availability, setAvailability] = useState<Availability[]>([]);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  React.useEffect(() => {
    if (params.country) setCountry(params.country);
    if (params.category) setCategory(params.category);
  }, [params.country, params.category]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      if (country !== 'All' && product.country !== country) return false;
      if (category !== 'All' && product.category !== category) return false;
      if (availability.length > 0 && !availability.includes(product.availability)) return false;
      if (maxPrice != null && product.price > maxPrice) return false;
      if (size && !product.sizes.includes(size)) return false;
      if (verifiedOnly && !product.verified) return false;
      if (q) {
        const haystack = `${product.name} ${product.country} ${product.fabric} ${product.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [query, country, category, availability, maxPrice, size, verifiedOnly]);

  const activeFilterCount =
    availability.length + (maxPrice != null ? 1 : 0) + (size ? 1 : 0) + (verifiedOnly ? 1 : 0);

  const clearFilters = () => {
    setAvailability([]);
    setMaxPrice(null);
    setSize(null);
    setVerifiedOnly(false);
  };

  const cardWidth = (contentWidth - layout.page * 2 - 12) / 2;

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ alignItems: 'center', paddingBottom: 24 }}>
        <View style={{ width: contentWidth }}>
          <PageTitle
            kicker="Discover Africa"
            title="Explore"
            subtitle="Every country, every atelier, every cloth. Filter by origin, category or how the piece is made."
          />

          <View style={styles.searchWrap}>
            <View style={styles.searchBar}>
              <Ionicons name="search-outline" size={17} color={colors.muted} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search cloth, atelier, country"
                placeholderTextColor={colors.mutedLight}
                style={styles.searchInput}
              />
              {query ? (
                <Pressable onPress={() => setQuery('')} hitSlop={8}>
                  <Ionicons name="close-circle" size={16} color={colors.muted} />
                </Pressable>
              ) : null}
            </View>
            <Pressable
              onPress={() => setShowFilters(true)}
              style={({ pressed }) => [styles.filterButton, pressed && { opacity: 0.8 }]}>
              <Ionicons name="options-outline" size={17} color={colors.ivory} />
              {activeFilterCount > 0 ? (
                <View style={styles.filterCount}>
                  <Text style={styles.filterCountText}>{activeFilterCount}</Text>
                </View>
              ) : null}
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}>
            <Chip label="All countries" active={country === 'All'} onPress={() => setCountry('All')} />
            {countries.map((c) => (
              <Chip key={c.name} label={c.name} active={country === c.name} onPress={() => setCountry(c.name)} />
            ))}
          </ScrollView>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}>
            <Chip label="All" active={category === 'All'} onPress={() => setCategory('All')} />
            {categories.map((c) => (
              <Chip key={c} label={c} active={category === c} onPress={() => setCategory(c)} />
            ))}
          </ScrollView>

          <View style={styles.resultRow}>
            <Text style={styles.resultCount}>
              {results.length} {results.length === 1 ? 'piece' : 'pieces'}
              {country !== 'All' ? ` · ${country}` : ''}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <Ionicons name="shield-checkmark-outline" size={12} color={colors.goldDeep} />
              <Text style={styles.verifiedNote}>Verified sellers only available</Text>
            </View>
          </View>

          {results.length === 0 ? (
            <EmptyState
              icon="search-outline"
              title="Nothing on this rail yet"
              body="Try another country or clear the filters. New ateliers join every week."
              action="Clear filters"
              onAction={() => {
                setQuery('');
                setCountry('All');
                setCategory('All');
                clearFilters();
              }}
            />
          ) : (
            <View style={styles.grid}>
              {results.map((product) => (
                <ProductCard key={product.id} product={product} width={cardWidth} />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <Modal visible={showFilters} transparent animationType="slide" onRequestClose={() => setShowFilters(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setShowFilters(false)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Refine</Text>
              <Pressable onPress={() => setShowFilters(false)} hitSlop={8}>
                <Ionicons name="close" size={20} color={colors.ink} />
              </Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 12 }}>
              <Text style={styles.filterLabel}>How it is made</Text>
              <View style={styles.wrapRow}>
                {availabilities.map((option) => (
                  <Chip
                    key={option}
                    label={option}
                    active={availability.includes(option)}
                    onPress={() =>
                      setAvailability((current) =>
                        current.includes(option)
                          ? current.filter((x) => x !== option)
                          : [...current, option],
                      )
                    }
                  />
                ))}
              </View>

              <Text style={styles.filterLabel}>Price</Text>
              <View style={styles.wrapRow}>
                {priceOptions.map((option) => (
                  <Chip
                    key={option.label}
                    label={option.label}
                    active={maxPrice === option.value}
                    onPress={() => setMaxPrice(option.value)}
                  />
                ))}
              </View>

              <Text style={styles.filterLabel}>Available size</Text>
              <View style={styles.wrapRow}>
                {sizeOptions.map((option) => (
                  <Chip key={option} label={option} active={size === option} onPress={() => setSize(option)} />
                ))}
              </View>

              <Pressable style={styles.toggleRow} onPress={() => setVerifiedOnly((v) => !v)}>
                <View>
                  <Text style={styles.toggleTitle}>Verified designers only</Text>
                  <Text style={styles.toggleBody}>Identity checked by CLOTHIN D&apos;AFRIKA</Text>
                </View>
                <View style={[styles.switchTrack, verifiedOnly && styles.switchTrackOn]}>
                  <View style={[styles.switchThumb, verifiedOnly && { alignSelf: 'flex-end' }]} />
                </View>
              </Pressable>

              <View style={styles.sheetActions}>
                <Button label="Clear" variant="outline" onPress={clearFilters} style={{ flex: 1 }} />
                <Button label={`Show ${results.length}`} onPress={() => setShowFilters(false)} style={{ flex: 1.4 }} />
              </View>
              <View style={{ alignItems: 'center', marginTop: 12 }}>
                <Badge label="Delivery destination available at checkout" tone="neutral" />
              </View>
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  searchWrap: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: layout.page,
    marginBottom: 14,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: colors.ivorySoft,
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.10)',
    borderRadius: 999,
    paddingHorizontal: 16,
    height: 46,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13.5,
    color: colors.ink,
  },
  filterButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterCount: {
    position: 'absolute',
    top: 3,
    right: 3,
    minWidth: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  filterCountText: { fontFamily: fonts.bold, fontWeight: '700', fontSize: 8, color: colors.ink },
  chipRow: { paddingHorizontal: layout.page, gap: 8, paddingBottom: 10 },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.page,
    paddingTop: 10,
    paddingBottom: 14,
  },
  resultCount: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9.5,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  verifiedNote: { fontFamily: fonts.body, fontSize: 9, color: colors.mutedLight },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: layout.page,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(11,10,9,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.ivorySoft,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: layout.page,
    paddingTop: 10,
    paddingBottom: 20,
    maxHeight: '86%',
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  sheetHandle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(11,10,9,0.18)',
    alignSelf: 'center',
    marginBottom: 10,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  sheetTitle: { fontFamily: fonts.display, fontSize: 28, color: colors.ink },
  filterLabel: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9.5,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.muted,
    marginTop: 18,
    marginBottom: 10,
  },
  wrapRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    marginTop: 22,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  toggleTitle: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 13, color: colors.ink },
  toggleBody: { fontFamily: fonts.body, fontSize: 10.5, color: colors.muted, marginTop: 2 },
  switchTrack: {
    width: 42,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(11,10,9,0.16)',
    padding: 2,
    justifyContent: 'center',
  },
  switchTrackOn: { backgroundColor: colors.gold },
  switchThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.white },
  sheetActions: { flexDirection: 'row', gap: 10, marginTop: 24 },
});
