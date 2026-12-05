import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useStore } from '@/store';
import { colors, fonts, kickerStyle, layout } from '@/theme';

export function Screen({
  children,
  dark = false,
  style,
}: {
  children: ReactNode;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.screen, dark && { backgroundColor: colors.ink }, style]}>
      {children}
    </SafeAreaView>
  );
}

export function Wordmark({ light = false, size = 15 }: { light?: boolean; size?: number }) {
  return (
    <View>
      <Text
        style={{
          fontFamily: fonts.display,
          fontSize: size,
          letterSpacing: size * 0.18,
          color: light ? colors.ivory : colors.ink,
        }}>
        CLOTHIN
      </Text>
      <Text
        style={{
          fontFamily: fonts.semibold, fontWeight: '600',
          fontSize: size * 0.58,
          letterSpacing: size * 0.3,
          color: light ? colors.goldBright : colors.goldDeep,
          marginTop: 1,
        }}>
        D&apos;AFRIKA
      </Text>
    </View>
  );
}

export function BagButton({ light = false }: { light?: boolean }) {
  const { cartCount } = useStore();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Open bag"
      onPress={() => router.push('/cart')}
      style={styles.bagButton}>
      <Ionicons name="bag-outline" size={22} color={light ? colors.ivory : colors.ink} />
      {cartCount > 0 ? (
        <View style={styles.bagBadge}>
          <Text style={styles.bagBadgeText}>{cartCount}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

export function TopBar({ light = false }: { light?: boolean }) {
  return (
    <View style={styles.topBar}>
      <Wordmark light={light} />
      <View style={styles.topBarRight}>
        <View style={styles.location}>
          <Ionicons name="location-outline" size={13} color={light ? colors.goldBright : colors.goldDeep} />
          <Text style={[styles.locationText, light && { color: colors.ivoryDeep }]}>
            Accra, GH
          </Text>
        </View>
        <BagButton light={light} />
      </View>
    </View>
  );
}

export function BackHeader({
  title,
  right,
  light = false,
}: {
  title?: string;
  right?: ReactNode;
  light?: boolean;
}) {
  return (
    <View style={styles.backHeader}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/home'))}
        style={styles.iconButton}>
        <Ionicons name="chevron-back" size={22} color={light ? colors.ivory : colors.ink} />
      </Pressable>
      {title ? (
        <Text
          numberOfLines={1}
          style={{
            flex: 1,
            textAlign: 'center',
            fontFamily: fonts.medium, fontWeight: '500',
            fontSize: 12,
            letterSpacing: 1.6,
            textTransform: 'uppercase',
            color: light ? colors.ivory : colors.ink,
          }}>
          {title}
        </Text>
      ) : (
        <View style={{ flex: 1 }} />
      )}
      <View style={styles.backRight}>{right}</View>
    </View>
  );
}

export function SectionHeader({
  kicker,
  title,
  action,
  onAction,
  light = false,
}: {
  kicker?: string;
  title: string;
  action?: string;
  onAction?: () => void;
  light?: boolean;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={{ flex: 1 }}>
        {kicker ? (
          <Text style={[kickerStyle(), { color: light ? colors.goldBright : colors.muted }]}>
            {kicker}
          </Text>
        ) : null}
        <Text style={[styles.sectionTitle, light && { color: colors.ivory }]}>{title}</Text>
      </View>
      {action ? (
        <Pressable onPress={onAction} accessibilityRole="button" style={styles.sectionAction}>
          <Text style={[styles.sectionActionText, light && { color: colors.goldBright }]}>{action}</Text>
          <Ionicons name="arrow-forward" size={13} color={light ? colors.goldBright : colors.goldDeep} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function Button({
  label,
  onPress,
  variant = 'gold',
  disabled = false,
  icon,
  style,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'gold' | 'outline' | 'dark' | 'ghost';
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
}) {
  const palette = {
    gold: { bg: colors.gold, fg: colors.ink, border: colors.gold },
    outline: { bg: 'transparent', fg: colors.ink, border: 'rgba(11,10,9,0.28)' },
    dark: { bg: colors.ink, fg: colors.ivory, border: colors.ink },
    ghost: { bg: 'rgba(247,241,229,0.10)', fg: colors.ivory, border: 'rgba(247,241,229,0.32)' },
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: palette.bg, borderColor: palette.border },
        pressed && { opacity: 0.82 },
        disabled && { opacity: 0.45 },
        style,
      ]}>
      <Text
        style={{
          fontFamily: fonts.semibold, fontWeight: '600',
          fontSize: 11.5,
          letterSpacing: 1.6,
          textTransform: 'uppercase',
          color: palette.fg,
        }}>
        {label}
      </Text>
      {icon ? <Ionicons name={icon} size={15} color={palette.fg} /> : null}
    </Pressable>
  );
}

export function Badge({
  label,
  tone = 'neutral',
}: {
  label: string;
  tone?: 'gold' | 'green' | 'burgundy' | 'neutral' | 'dark';
}) {
  const palette = {
    gold: { bg: 'rgba(198,161,90,0.16)', fg: colors.goldDeep },
    green: { bg: 'rgba(47,107,79,0.12)', fg: colors.success },
    burgundy: { bg: 'rgba(92,31,46,0.10)', fg: colors.burgundy },
    neutral: { bg: 'rgba(11,10,9,0.06)', fg: colors.muted },
    dark: { bg: 'rgba(11,10,9,0.86)', fg: colors.ivory },
  }[tone];

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text
        style={{
          fontFamily: fonts.semibold, fontWeight: '600',
          fontSize: 8.5,
          letterSpacing: 1.1,
          textTransform: 'uppercase',
          color: palette.fg,
        }}>
        {label}
      </Text>
    </View>
  );
}

export function Stars({ rating, count, light = false }: { rating: number; count?: number; light?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= Math.round(rating) ? 'star' : 'star-outline'}
          size={10}
          color={light ? colors.goldBright : colors.goldDeep}
        />
      ))}
      <Text
        style={{
          fontFamily: fonts.medium, fontWeight: '500',
          fontSize: 10.5,
          color: light ? colors.ivoryDeep : colors.muted,
          marginLeft: 2,
        }}>
        {rating.toFixed(1)}
        {count != null ? ` (${count})` : ''}
      </Text>
    </View>
  );
}

export function Chip({
  label,
  active,
  onPress,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active && { backgroundColor: colors.ink, borderColor: colors.ink },
        pressed && { opacity: 0.8 },
      ]}>
      <Text
        style={{
          fontFamily: fonts.medium, fontWeight: '500',
          fontSize: 11.5,
          letterSpacing: 0.4,
          color: active ? colors.ivory : colors.ink,
        }}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Field({
  label,
  style,
  ...props
}: TextInputProps & { label: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ gap: 6 }, style]}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.mutedLight}
        {...props}
        style={styles.input}
      />
    </View>
  );
}

export function Divider() {
  return <View style={{ height: 1, backgroundColor: colors.line }} />;
}

export function EmptyState({
  icon,
  title,
  body,
  action,
  onAction,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  body: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}>
        <Ionicons name={icon} size={26} color={colors.goldDeep} />
      </View>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
      {action ? <Button label={action} onPress={onAction} style={{ marginTop: 8 }} /> : null}
    </View>
  );
}

export function PageTitle({
  kicker,
  title,
  subtitle,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={{ paddingHorizontal: layout.page, paddingTop: 8, paddingBottom: 18 }}>
      {kicker ? <Text style={kickerStyle()}>{kicker}</Text> : null}
      <Text style={styles.pageTitle}>{title}</Text>
      {subtitle ? <Text style={styles.pageSubtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.ivory },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.page,
    paddingTop: 6,
    paddingBottom: 14,
  },
  topBarRight: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  location: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 10.5, letterSpacing: 0.8, color: colors.muted },
  bagButton: { padding: 4, position: 'relative' },
  bagBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    paddingHorizontal: 3,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagBadgeText: { fontFamily: fonts.bold, fontWeight: '700', fontSize: 8.5, color: colors.ink },
  backHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  iconButton: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  backRight: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: layout.page,
    marginTop: 30,
    marginBottom: 14,
    gap: 10,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 31,
    color: colors.ink,
    marginTop: 3,
  },
  sectionAction: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingBottom: 4 },
  sectionActionText: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 11, letterSpacing: 0.6, color: colors.goldDeep },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 22,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  chip: {
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.16)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: 'transparent',
  },
  fieldLabel: {
    fontFamily: fonts.semibold, fontWeight: '600',
    fontSize: 9.5,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  input: {
    fontFamily: fonts.body,
    fontSize: 14.5,
    color: colors.ink,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(11,10,9,0.18)',
    paddingVertical: 9,
  },
  empty: {
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 56,
    gap: 8,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(198,161,90,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  emptyTitle: { fontFamily: fonts.display, fontSize: 25, color: colors.ink, textAlign: 'center' },
  emptyBody: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: 10,
  },
  pageTitle: {
    fontFamily: fonts.display,
    fontSize: 36,
    lineHeight: 38,
    color: colors.ink,
    marginTop: 4,
  },
  pageSubtitle: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20,
    color: colors.muted,
    marginTop: 6,
    maxWidth: 520,
  },
});
