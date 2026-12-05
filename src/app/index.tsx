import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Wordmark } from '@/components/ui';
import { IMG } from '@/data';
import { useStore } from '@/store';
import { colors, fonts } from '@/theme';

export default function WelcomeScreen() {
  const { enter } = useStore();

  const enterMarketplace = (role: 'customer' | 'designer') => {
    enter(role);
    router.replace(role === 'designer' ? '/designer-dashboard' : '/(tabs)/home');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <Image source={IMG.hero} style={StyleSheet.absoluteFill} contentFit="cover" loading="eager" />
      <LinearGradient
        colors={['rgba(11,10,9,0.55)', 'rgba(11,10,9,0.15)', 'rgba(11,10,9,0.94)']}
        locations={[0, 0.38, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
        <View style={styles.topRow}>
          <Wordmark light />
          <Text style={styles.est}>EST. 2026 · ACCRA</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.kicker}>The home of African fashion</Text>
          <Text style={styles.title}>
            Africa,{'\n'}
            <Text style={styles.titleItalic}>dressed</Text> differently.
          </Text>
          <Text style={styles.body}>
            Discover Africa. Wear Africa. Celebrate Africa. A marketplace for the continent&apos;s
            designers, tailors and textile houses — and for the diaspora that wears them.
          </Text>

          <View style={{ gap: 10, marginTop: 26 }}>
            <Button label="Enter the marketplace" icon="arrow-forward" onPress={() => enterMarketplace('customer')} />
            <Button
              label="Browse as a guest"
              variant="ghost"
              onPress={() => enterMarketplace('customer')}
            />
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => enterMarketplace('designer')}
            style={styles.designerLink}>
            <Ionicons name="storefront-outline" size={13} color={colors.goldBright} />
            <Text style={styles.designerLinkText}>Designers & brands — open your store</Text>
          </Pressable>

          <View style={styles.footerRow}>
            <View style={styles.footerItem}>
              <Text style={styles.footerValue}>8</Text>
              <Text style={styles.footerLabel}>Countries</Text>
            </View>
            <View style={styles.footerDivider} />
            <View style={styles.footerItem}>
              <Text style={styles.footerValue}>4</Text>
              <Text style={styles.footerLabel}>Account types</Text>
            </View>
            <View style={styles.footerDivider} />
            <View style={styles.footerItem}>
              <Text style={styles.footerValue}>1</Text>
              <Text style={styles.footerLabel}>Continent</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.ink },
  safe: { flex: 1, paddingHorizontal: 24, justifyContent: 'space-between' },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingTop: 6,
  },
  est: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 8.5,
    letterSpacing: 2.2,
    color: 'rgba(247,241,229,0.72)',
    marginTop: 4,
  },
  content: { paddingBottom: 10 },
  kicker: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9.5,
    letterSpacing: 3,
    textTransform: 'uppercase',
    color: colors.goldBright,
    marginBottom: 12,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 45,
    lineHeight: 45,
    letterSpacing: -0.5,
    color: colors.ivory,
  },
  titleItalic: { fontFamily: fonts.displayItalic, fontStyle: 'italic', color: colors.goldBright },
  body: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 21,
    color: 'rgba(247,241,229,0.82)',
    marginTop: 14,
    maxWidth: 460,
  },
  designerLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 18,
    paddingVertical: 4,
  },
  designerLinkText: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 11.5,
    letterSpacing: 0.4,
    color: colors.ivoryDeep,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 26,
    marginTop: 30,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(247,241,229,0.14)',
  },
  footerItem: { alignItems: 'center', gap: 2 },
  footerValue: { fontFamily: fonts.display, fontSize: 22, color: colors.ivory },
  footerLabel: {
    fontFamily: fonts.medium, fontWeight: '500',
    fontSize: 8.5,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: 'rgba(247,241,229,0.62)',
  },
  footerDivider: { width: 1, height: 24, backgroundColor: 'rgba(247,241,229,0.14)' },
});
