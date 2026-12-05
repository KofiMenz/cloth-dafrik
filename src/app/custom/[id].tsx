import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { BackHeader, Badge, Button, Divider, Field, Screen } from '@/components/ui';
import { designerById, productById } from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

const occasions = ['Wedding', 'Ceremony', 'Everyday', 'Occasion', 'Corporate'];
const fabrics = ['Ankara', 'Kente', 'Adire', 'Bazin', 'Bogolan', 'Habesha cotton', 'Linen'];
const budgets = ['GH₵ 300 – 600', 'GH₵ 600 – 1,200', 'GH₵ 1,200 – 2,500', 'GH₵ 2,500+'];

export default function CustomRequestScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = productById(id ?? '');
  const designer = product ? designerById(product.designerId) : undefined;
  const { addRequest, measurements } = useStore();
  const [occasion, setOccasion] = useState('Wedding');
  const [fabric, setFabric] = useState(product?.fabric ?? 'Ankara');
  const [budget, setBudget] = useState(budgets[1]);
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [sent, setSent] = useState<string | null>(null);

  if (!product || !designer) {
    return (
      <Screen>
        <BackHeader title="Custom request" />
        <View style={{ padding: layout.page, gap: 14 }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 26, color: colors.ink }}>
            This piece is no longer available for commissions.
          </Text>
          <Button label="Explore collections" onPress={() => router.replace('/(tabs)/explore')} />
        </View>
      </Screen>
    );
  }

  const submit = () => {
    const requestId = addRequest({
      productId: product.id,
      designerId: designer.id,
      occasion,
      fabric,
      budget,
      note: note.trim() || 'Measurement-based commission from the storefront piece.',
    });
    setSent(requestId);
  };

  if (sent) {
    return (
      <Screen style={{ backgroundColor: colors.ivorySoft }}>
        <BackHeader title="Custom request" />
        <View style={styles.successWrap}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark" size={26} color={colors.ivory} />
          </View>
          <Text style={styles.successKicker}>Request {sent}</Text>
          <Text style={styles.successTitle}>Sent to {designer.brand}.</Text>
          <Text style={styles.successBody}>
            {designer.name.split(' ')[0]} typically replies within 48 hours with a quotation and a
            production estimate. Your saved measurements travel with the request.
          </Text>
          <View style={styles.successCard}>
            <View style={styles.successRow}>
              <Text style={styles.successRowLabel}>Piece</Text>
              <Text style={styles.successRowValue}>{product.name}</Text>
            </View>
            <Divider />
            <View style={styles.successRow}>
              <Text style={styles.successRowLabel}>Occasion</Text>
              <Text style={styles.successRowValue}>{occasion}</Text>
            </View>
            <Divider />
            <View style={styles.successRow}>
              <Text style={styles.successRowLabel}>Fabric</Text>
              <Text style={styles.successRowValue}>{fabric}</Text>
            </View>
            <Divider />
            <View style={styles.successRow}>
              <Text style={styles.successRowLabel}>Budget</Text>
              <Text style={styles.successRowValue}>{budget}</Text>
            </View>
            <Divider />
            <View style={styles.successRow}>
              <Text style={styles.successRowLabel}>Measurements</Text>
              <Text style={styles.successRowValue}>
                {measurements.bust}-{measurements.waist}-{measurements.hips} {measurements.unit}
              </Text>
            </View>
          </View>
          <View style={{ gap: 10, width: '100%', marginTop: 22 }}>
            <Button label="View my requests" onPress={() => router.replace('/orders')} />
            <Button
              label="Continue exploring"
              variant="outline"
              onPress={() => router.replace('/(tabs)/explore')}
            />
          </View>
        </View>
      </Screen>
    );
  }

  return (
    <Screen style={{ backgroundColor: colors.ivorySoft }}>
      <BackHeader title="Custom request" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.head}>
          <Image source={product.images[0]} style={styles.headImage} contentFit="cover" />
          <View style={{ flex: 1 }}>
            <Badge label={product.availability} tone="gold" />
            <Text style={styles.headTitle}>{product.name}</Text>
            <Text style={styles.headMeta}>
              {designer.brand} · {designer.city}, {designer.country}
            </Text>
            <Text style={styles.headNote}>
              Base piece {product.production.toLowerCase()} · {product.material.toLowerCase()}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>The occasion</Text>
          <View style={styles.wrapRow}>
            {occasions.map((option) => (
              <Chip key={option} label={option} active={occasion === option} onPress={() => setOccasion(option)} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fabric preference</Text>
          <View style={styles.wrapRow}>
            {fabrics.map((option) => (
              <Chip key={option} label={option} active={fabric === option} onPress={() => setFabric(option)} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Budget range</Text>
          <View style={styles.wrapRow}>
            {budgets.map((option) => (
              <Chip key={option} label={option} active={budget === option} onPress={() => setBudget(option)} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Field
            label="Needed by (optional)"
            value={date}
            onChangeText={setDate}
            placeholder="DD MMM YYYY · e.g. 20 Dec 2026"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Design notes</Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Silhouette, sleeve, length, colour notes, inspiration references..."
            placeholderTextColor={colors.mutedLight}
            multiline
            style={styles.noteInput}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Inspiration photos</Text>
          <View style={styles.uploadBox}>
            <Ionicons name="images-outline" size={22} color={colors.goldDeep} />
            <Text style={styles.uploadTitle}>Upload reference images</Text>
            <Text style={styles.uploadBody}>
              Photo uploads connect in Phase 2. For now, describe the reference in your notes.
            </Text>
          </View>
        </View>

        <View style={styles.measureCard}>
          <Ionicons name="body-outline" size={17} color={colors.goldDeep} />
          <View style={{ flex: 1 }}>
            <Text style={styles.measureTitle}>Measurements attached</Text>
            <Text style={styles.measureBody}>
              {measurements.bust} · {measurements.waist} · {measurements.hips} {measurements.unit} (bust ·
              waist · hips)
            </Text>
          </View>
          <Pressable onPress={() => router.push('/measurements')}>
            <Text style={styles.measureEdit}>Edit</Text>
          </Pressable>
        </View>

        <View style={styles.process}>
          <Text style={styles.processTitle}>How a commission works</Text>
          {[
            'You send measurements, fabric and inspiration.',
            'The atelier replies with a quotation and timeline.',
            'You approve the design before production starts.',
            'Milestones update until delivery.',
          ].map((step, index) => (
            <View key={step} style={styles.processRow}>
              <Text style={styles.processNumber}>{index + 1}</Text>
              <Text style={styles.processText}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={{ paddingHorizontal: layout.page, marginTop: 22 }}>
          <Button label={`Send request to ${designer.brand}`} icon="paper-plane-outline" onPress={submit} />
          <Text style={styles.terms}>
            Sending a request is free. A commission exists only when you accept the atelier&apos;s
            quotation.
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active && { backgroundColor: colors.ink, borderColor: colors.ink }]}>
      <Text style={[styles.chipText, active && { color: colors.ivory }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  head: {
    flexDirection: 'row',
    gap: 13,
    paddingHorizontal: layout.page,
    paddingTop: 6,
    paddingBottom: 18,
  },
  headImage: { width: 88, height: 112, borderRadius: 10 },
  headTitle: { fontFamily: fonts.display, fontSize: 23, color: colors.ink, marginTop: 5 },
  headMeta: { fontFamily: fonts.body, fontSize: 10.5, color: colors.muted, marginTop: 2 },
  headNote: { fontFamily: fonts.body, fontSize: 9.5, color: colors.mutedLight, marginTop: 5 },
  section: { paddingHorizontal: layout.page, marginBottom: 20 },
  sectionTitle: { fontFamily: fonts.display, fontSize: 21, color: colors.ink, marginBottom: 10 },
  label: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9.5,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: colors.muted,
    marginBottom: 8,
  },
  wrapRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.16)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 11.5, color: colors.ink },
  noteInput: {
    minHeight: 96,
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.16)',
    borderRadius: 10,
    padding: 12,
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 19,
    color: colors.ink,
    textAlignVertical: 'top',
    backgroundColor: colors.ivory,
  },
  uploadBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(198,161,90,0.55)',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    gap: 5,
  },
  uploadTitle: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 12, color: colors.ink },
  uploadBody: { fontFamily: fonts.body, fontSize: 9.5, lineHeight: 14, color: colors.muted, textAlign: 'center' },
  measureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginHorizontal: layout.page,
    marginBottom: 20,
    padding: 13,
    borderRadius: 12,
    backgroundColor: 'rgba(198,161,90,0.10)',
  },
  measureTitle: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 11.5, color: colors.ink },
  measureBody: { fontFamily: fonts.body, fontSize: 9.5, color: colors.muted, marginTop: 1 },
  measureEdit: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10, color: colors.goldDeep, textDecorationLine: 'underline' },
  process: {
    marginHorizontal: layout.page,
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 10,
  },
  processTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.ink, marginBottom: 2 },
  processRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  processNumber: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 10,
    color: colors.goldDeep,
    width: 16,
  },
  processText: { flex: 1, fontFamily: fonts.body, fontSize: 10.5, lineHeight: 16, color: colors.muted },
  terms: {
    fontFamily: fonts.body,
    fontSize: 9,
    lineHeight: 14,
    color: colors.mutedLight,
    textAlign: 'center',
    marginTop: 10,
  },
  successWrap: {
    alignItems: 'center',
    paddingHorizontal: layout.page,
    paddingTop: 30,
  },
  successIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  successKicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.goldDeep,
  },
  successTitle: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 32,
    color: colors.ink,
    textAlign: 'center',
    marginTop: 6,
  },
  successBody: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 19,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 420,
  },
  successCard: {
    width: '100%',
    marginTop: 20,
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.ivory,
    gap: 9,
  },
  successRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  successRowLabel: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 9,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  successRowValue: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 11, color: colors.ink, maxWidth: '62%', textAlign: 'right' },
});
