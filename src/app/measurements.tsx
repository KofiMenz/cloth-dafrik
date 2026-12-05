import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BackHeader, Button, Field, Screen } from '@/components/ui';
import { useStore, type Measurements } from '@/store';
import { colors, fonts, layout } from '@/theme';

const fields: { key: keyof Omit<Measurements, 'unit'>; label: string; hint: string }[] = [
  { key: 'bust', label: 'Bust', hint: 'Around the fullest point' },
  { key: 'waist', label: 'Waist', hint: 'At the natural waist' },
  { key: 'hips', label: 'Hips', hint: 'Around the fullest point' },
  { key: 'height', label: 'Height', hint: 'Without shoes' },
  { key: 'shoulder', label: 'Shoulder', hint: 'Shoulder to shoulder' },
  { key: 'sleeve', label: 'Sleeve', hint: 'Shoulder to wrist' },
  { key: 'neck', label: 'Neck', hint: 'Around the base' },
  { key: 'inseam', label: 'Inseam', hint: 'Inside leg' },
];

export default function MeasurementsScreen() {
  const { measurements, saveMeasurements } = useStore();
  const [draft, setDraft] = useState<Measurements>(measurements);
  const [saved, setSaved] = useState(false);

  const update = (key: keyof Measurements, value: string) => {
    setSaved(false);
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const save = () => {
    saveMeasurements(draft);
    setSaved(true);
  };

  return (
    <Screen style={{ backgroundColor: colors.ivorySoft }}>
      <BackHeader title="Measurements" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.intro}>
          <Text style={styles.kicker}>Smart size profile</Text>
          <Text style={styles.title}>Cut once,{'\n'}cut right.</Text>
          <Text style={styles.body}>
            Save your body profile once and attach it to any custom commission. Only the atelier you
            order from sees these numbers.
          </Text>
        </View>

        <View style={styles.unitRow}>
          <Text style={styles.unitLabel}>Unit</Text>
          <View style={styles.unitSwitch}>
            {(['cm', 'in'] as const).map((unit) => (
              <Pressable
                key={unit}
                onPress={() => update('unit', unit)}
                style={[styles.unitButton, draft.unit === unit && styles.unitButtonActive]}>
                <Text style={[styles.unitText, draft.unit === unit && { color: colors.ivory }]}>
                  {unit === 'cm' ? 'Centimetres' : 'Inches'}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.grid}>
          {fields.map((field) => (
            <View key={field.key} style={styles.gridItem}>
              <Field
                label={field.label}
                value={draft[field.key]}
                onChangeText={(value) => update(field.key, value)}
                keyboardType="decimal-pad"
                placeholder="0"
              />
              <Text style={styles.hint}>{field.hint}</Text>
            </View>
          ))}
        </View>

        <View style={styles.privacy}>
          <Ionicons name="lock-closed-outline" size={14} color={colors.goldDeep} />
          <Text style={styles.privacyText}>
            Stored on your account. Shared only with the atelier for an active commission, and never
            shown publicly.
          </Text>
        </View>

        <View style={{ paddingHorizontal: layout.page, marginTop: 20, gap: 10 }}>
          <Button label={saved ? 'Measurements saved' : 'Save my measurements'} icon={saved ? 'checkmark' : 'save-outline'} onPress={save} />
          {saved ? (
            <Text style={styles.savedNote}>
              You can now attach this profile to custom requests and made-to-order pieces.
            </Text>
          ) : null}
          <Button
            label="See custom pieces"
            variant="outline"
            onPress={() => router.push('/(tabs)/explore')}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { paddingHorizontal: layout.page, paddingTop: 6, paddingBottom: 18 },
  kicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  title: { fontFamily: fonts.display, fontSize: 36, lineHeight: 37, color: colors.ink, marginTop: 4 },
  body: { fontFamily: fonts.body, fontSize: 12, lineHeight: 19, color: colors.muted, marginTop: 8, maxWidth: 440 },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.page,
    marginBottom: 16,
  },
  unitLabel: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  unitSwitch: {
    flexDirection: 'row',
    backgroundColor: 'rgba(11,10,9,0.05)',
    borderRadius: 999,
    padding: 3,
  },
  unitButton: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 999 },
  unitButtonActive: { backgroundColor: colors.ink },
  unitText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10.5, color: colors.muted },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: layout.page,
    columnGap: 16,
  },
  gridItem: { width: '47%', marginBottom: 18 },
  hint: { fontFamily: fonts.body, fontSize: 8.5, color: colors.mutedLight, marginTop: 4 },
  privacy: {
    flexDirection: 'row',
    gap: 9,
    marginHorizontal: layout.page,
    padding: 13,
    borderRadius: 12,
    backgroundColor: 'rgba(198,161,90,0.10)',
  },
  privacyText: { flex: 1, fontFamily: fonts.body, fontSize: 9.5, lineHeight: 14, color: colors.muted },
  savedNote: {
    fontFamily: fonts.body,
    fontSize: 10,
    lineHeight: 15,
    color: colors.success,
    textAlign: 'center',
  },
});
