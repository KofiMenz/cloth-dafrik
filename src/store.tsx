import React, { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import {
  type CurrencyCode,
  type Product,
  productById,
} from './data';

export type CartLine = {
  key: string;
  productId: string;
  size: string;
  colour: string;
  qty: number;
};

export type Order = {
  id: string;
  productId: string;
  title: string;
  total: number;
  placed: string;
  status: number;
  custom: boolean;
  payment: string;
  deliveryTo: string;
};

export type Measurements = {
  unit: 'cm' | 'in';
  bust: string;
  waist: string;
  hips: string;
  height: string;
  shoulder: string;
  sleeve: string;
  neck: string;
  inseam: string;
};

export type CustomRequest = {
  id: string;
  productId: string;
  designerId: string;
  occasion: string;
  fabric: string;
  budget: string;
  note: string;
};

type Store = {
  entered: boolean;
  enter: (role: 'customer' | 'designer') => void;
  role: 'customer' | 'designer';
  user: { name: string; city: string } | null;
  signIn: () => void;
  signOut: () => void;
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  cart: CartLine[];
  addToCart: (product: Product, size: string, colour: string) => void;
  removeLine: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  cartCount: number;
  subtotal: number;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  followed: string[];
  toggleFollow: (id: string) => void;
  orders: Order[];
  placeOrder: (payment: string, deliveryTo: string, shipping: number) => string;
  measurements: Measurements;
  saveMeasurements: (m: Measurements) => void;
  requests: CustomRequest[];
  addRequest: (r: Omit<CustomRequest, 'id'>) => string;
  lastOrderId: string | null;
};

const seedOrders: Order[] = [
  {
    id: 'CDA-4821',
    productId: 'adepa-bridal',
    title: 'Adepa Kente Bridal Gown',
    total: 3440,
    placed: '12 Nov 2026',
    status: 2,
    custom: true,
    payment: 'Mobile Money · MTN',
    deliveryTo: 'East Legon, Accra',
  },
  {
    id: 'CDA-4677',
    productId: 'royal-agbada',
    title: 'Royal Heritage Agbada',
    total: 1285,
    placed: '28 Oct 2026',
    status: 5,
    custom: false,
    payment: 'Card · Visa',
    deliveryTo: 'East Legon, Accra',
  },
];

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [entered, setEntered] = useState(false);
  const [role, setRole] = useState<'customer' | 'designer'>('customer');
  const [user, setUser] = useState<{ name: string; city: string } | null>(null);
  const [currency, setCurrency] = useState<CurrencyCode>('GHS');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['habesha-kemis']);
  const [followed, setFollowed] = useState<string[]>(['nkyinkyim']);
  const [orders, setOrders] = useState<Order[]>(seedOrders);
  const [measurements, setMeasurements] = useState<Measurements>({
    unit: 'cm',
    bust: '91',
    waist: '74',
    hips: '99',
    height: '165',
    shoulder: '38',
    sleeve: '58',
    neck: '36',
    inseam: '76',
  });
  const [requests, setRequests] = useState<CustomRequest[]>([]);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);

  const cartCount = cart.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = cart.reduce((sum, line) => {
    const product = productById(line.productId);
    return sum + (product ? product.price * line.qty : 0);
  }, 0);

  const value = useMemo<Store>(
    () => ({
      entered,
      enter: (r) => {
        setRole(r);
        setEntered(true);
      },
      role,
      user,
      signIn: () => setUser({ name: 'Ama Mensah', city: 'Accra, Ghana' }),
      signOut: () => setUser(null),
      currency,
      setCurrency,
      cart,
      addToCart: (product, size, colour) => {
        const key = `${product.id}-${size}-${colour}`;
        setCart((current) => {
          const existing = current.find((l) => l.key === key);
          if (existing) {
            return current.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
          }
          return [...current, { key, productId: product.id, size, colour, qty: 1 }];
        });
      },
      removeLine: (key) => setCart((current) => current.filter((l) => l.key !== key)),
      setQty: (key, qty) =>
        setCart((current) =>
          current
            .map((l) => (l.key === key ? { ...l, qty: Math.max(1, qty) } : l))
            .filter((l) => l.qty > 0),
        ),
      cartCount,
      subtotal,
      wishlist,
      toggleWishlist: (id) =>
        setWishlist((current) =>
          current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
        ),
      followed,
      toggleFollow: (id) =>
        setFollowed((current) =>
          current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
        ),
      orders,
      placeOrder: (payment, deliveryTo, shipping) => {
        const id = `CDA-${Math.floor(5000 + Math.random() * 4000)}`;
        const first = cart[0] ? productById(cart[0].productId) : undefined;
        const extra = cart.length > 1 ? ` + ${cart.length - 1} more` : '';
        const order: Order = {
          id,
          productId: first?.id ?? 'royal-agbada',
          title: `${first?.name ?? 'Marketplace order'}${extra}`,
          total: subtotal + shipping,
          placed: '16 Nov 2026',
          status: 1,
          custom: cart.some((l) => productById(l.productId)?.availability === 'Custom-made'),
          payment,
          deliveryTo,
        };
        setOrders((current) => [order, ...current]);
        setLastOrderId(id);
        setCart([]);
        return id;
      },
      measurements,
      saveMeasurements: setMeasurements,
      requests,
      addRequest: (r) => {
        const id = `REQ-${Math.floor(1000 + Math.random() * 9000)}`;
        setRequests((current) => [{ ...r, id }, ...current]);
        return id;
      },
      lastOrderId,
    }),
    [entered, role, user, currency, cart, wishlist, followed, orders, measurements, requests, cartCount, subtotal, lastOrderId],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside StoreProvider');
  return store;
}
