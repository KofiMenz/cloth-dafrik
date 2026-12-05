import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BackHeader, Button, Divider, Field, Screen } from '@/components/ui';
import { formatPrice } from '@/data';
import { useStore } from '@/store';
import { colors, fonts, layout } from '@/theme';

const shippingOptions = [
  { id: 'local', label: 'Local courier', note: 'Ghana · 1–3 working days', fee: 35 },
  { id: 'intl', label: 'International express', note: 'DHL · 5–9 working days · duties at delivery', fee: 420 },
];

const paymentOptions = [
  { id: 'momo', label: 'Mobile Money', note: 'MTN · Telecel · AT', icon: 'phone-portrait-outline' as const },
  { id: 'card', label: 'Card', note: 'Visa · Mastercard', icon: 'card-outline' as const },
  { id: 'bank', label: 'Bank transfer', note: 'Manual confirmation', icon: 'business-outline' as const },
];

export default function CheckoutScreen() {
  const { cart, subtotal, currency, placeOrder } = useStore();
  const [name, setName] = useState('Ama Mensah');
  const [phone, setPhone] = useState('024 000 0000');
  const [city, setCity] = useState('East Legon, Accra');
  const [country, setCountry] = useState('Ghana');
  const [shipping, setShipping] = useState('local');
  const [payment, setPayment] = useState('momo');

  const shippingFee = shippingOptions.find((o) => o.id === shipping)?.fee ?? 0;
  const total = subtotal + shippingFee;
  const itemCount = cart.reduce((n, l) => n + l.qty, 0);
  const valid = name.trim().length > 1 && phone.trim().length > 6 && cart.length > 0;

  if (cart.length === 0) {
    return (
      <Screen>
        <BackHeader title="Checkout" />
        <View style={{ padding: layout.page, gap: 12 }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 26, color: colors.ink }}>
            There is nothing to check out yet.
          </Text>
          <Button label="Explore collections" onPress={() => router.replace('/(tabs)/explore')} />
        </View>
      </Screen>
    );
  }

  const submit = () => {
    const paymentLabel = paymentOptions.find((o) => o.id === payment);
    const id = placeOrder(
      `${paymentLabel?.label ?? 'Payment'} · demo`,
      `${city.trim()}, ${country.trim()}`,
      shippingFee,
    );
    router.replace(`/order/${id}`);
  };

  return (
    <Screen style={{ backgroundColor: colors.ivorySoft }}>
      <BackHeader title="Checkout" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.demoBanner}>
          <Ionicons name="flask-outline" size={14} color={colors.burgundy} />
          <Text style={styles.demoText}>
            Demo checkout — payments are not collected. Mobile money and card routing connect in Phase 2.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery details</Text>
          <View style={{ gap: 16 }}>
            <Field label="Full name" value={name} onChangeText={setName} placeholder="Name on the order" />
            <Field
              label="Phone"
              value={phone}
              onChangeText={setPhone}
              placeholder="Mobile money number"
              keyboardType="phone-pad"
            />
            <Field label="City / area" value={city} onChangeText={setCity} placeholder="City and area" />
            <Field label="Country" value={country} onChangeText={setCountry} placeholder="Delivery country" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery method</Text>
          {shippingOptions.map((option) => (
            <Pressable
              key={option.id}
              onPress={() => setShipping(option.id)}
              style={[styles.option, shipping === option.id && styles.optionActive]}>
              <View style={[styles.radio, shipping === option.id && styles.radioOn]}>
                {shipping === option.id ? <View style={styles.radioDot} /> : null}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.optionTitle}>{option.label}</Text>
                <Text style={styles.optionNote}>{option.note}</Text>
              </View>
              <Text style={styles.optionFee}>{formatPrice(option.fee, currency)}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment</Text>
          {paymentOptions.map((option) => (
            <Pressable
              key={option.id}
              onPress={() => setPayment(option.id)}
              style={[styles.option, payment === option.id && styles.optionActive]}>
              <Ionicons name={option.icon} size={18} color={payment === option.id ? colors.goldDeep : colors.muted} />
              <View style={{ flex: 1 }}>
                <Text style={styles.optionTitle}>{option.label}</Text>
                <Text style={styles.optionNote}>{option.note}</Text>
              </View>
              <View style={[styles.radio, payment === option.id && styles.radioOn]}>
                {payment === option.id ? <View style={styles.radioDot} /> : null}
              </View>
            </Pressable>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order summary</Text>
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </Text>
              <Text style={styles.summaryValue}>{formatPrice(subtotal, currency)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.summaryValue}>{formatPrice(shippingFee, currency)}</Text>
            </View>
            <Divider />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatPrice(total, currency)}</Text>
            </View>
          </View>
          <View style={styles.trustRow}>
            <Ionicons name="shield-checkmark-outline" size={13} color={colors.success} />
            <Text style={styles.trustText}>
              Order protection · verified sellers · dispute resolution
            </Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: layout.page, marginTop: 22 }}>
          <Button label={valid ? `Place order · ${formatPrice(total, currency)}` : 'Add delivery details'} onPress={valid ? submit : undefined} disabled={!valid} />
          <Text style={styles.terms}>
            By placing this demo order you agree to the marketplace terms. Production starts after design
            approval for made-to-order pieces.
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  demoBanner: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginHorizontal: layout.page,
    marginBottom: 4,
    padding: 11,
    borderRadius: 10,
    backgroundColor: 'rgba(92,31,46,0.08)',
  },
  demoText: { flex: 1, fontFamily: fonts.body, fontSize: 9.5, lineHeight: 14, color: colors.burgundy },
  section: { paddingHorizontal: layout.page, marginTop: 24 },
  sectionTitle: { fontFamily: fonts.display, fontSize: 23, color: colors.ink, marginBottom: 12 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.12)',
    backgroundColor: colors.ivory,
    marginBottom: 8,
  },
  optionActive: { borderColor: colors.gold, backgroundColor: 'rgba(198,161,90,0.08)' },
  optionTitle: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 12.5, color: colors.ink },
  optionNote: { fontFamily: fonts.body, fontSize: 9.5, color: colors.muted, marginTop: 1 },
  optionFee: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 11.5, color: colors.ink },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: 'rgba(11,10,9,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: { borderColor: colors.gold },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.goldDeep },
  summary: {
    padding: 15,
    borderRadius: 14,
    backgroundColor: colors.ivory,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 9,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryLabel: { fontFamily: fonts.body, fontSize: 11.5, color: colors.muted },
  summaryValue: { fontFamily: fonts.medium, fontWeight: '500', fontSize: 11.5, color: colors.ink },
  totalLabel: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 13.5, color: colors.ink },
  totalValue: { fontFamily: fonts.semibold, fontWeight: '600', fontSize: 16, color: colors.ink },
  trustRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  trustText: { fontFamily: fonts.body, fontSize: 9.5, color: colors.muted },
  terms: {
    fontFamily: fonts.body,
    fontSize: 9,
    lineHeight: 14,
    color: colors.mutedLight,
    textAlign: 'center',
    marginTop: 10,
  },
});
