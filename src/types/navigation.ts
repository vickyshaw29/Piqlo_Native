import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  PhoneEntry: undefined;
  OTPVerify: { phone: string };
};

export type OnboardingStackParamList = {
  OnboardingHero: undefined;
  StyleDNA: undefined;
  BodyType: undefined;
  Sizes: undefined;
  Notifications: undefined;
  OnboardingComplete: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  Category: { category: string };
  ProductDetail: { productId: string };
  Gallery: { images: { id: string; uri: string }[]; initialIndex?: number };
  SizeGuide: { productId?: string };
  DropCalendar: undefined;
  DropDetail: { dropId: string };
  EditorialDetail: { issueId: string };
  Reviews: { productId: string };
};

export type SearchStackParamList = {
  ShopRoot: undefined;
  Search: undefined;
  SearchResults: { query: string };
  PLP: { category: string; filter?: string };
  PDP: { productId: string };
  SizeGuide: { productId?: string };
  Reviews: { productId: string };
  Gallery: { images: { id: string; uri: string }[]; initialIndex?: number };
};

export type BagStackParamList = {
  Bag: undefined;
  Checkout: undefined;
  AddressPicker: undefined;
  AddressEdit: { addressId?: string };
  PaymentSheet: undefined;
  PaymentLoading: undefined;
  OrderConfirmation: { orderId: string };
};

export type WishlistStackParamList = {
  Wishlist: undefined;
  WishlistFilters: undefined;
};

export type AccountStackParamList = {
  Account: undefined;
  Orders: undefined;
  OrderDetail: { orderId: string };
  Addresses: undefined;
  AddressEdit: { addressId?: string };
  PaymentMethods: undefined;
  AtelierTier: undefined;
  SizeProfile: undefined;
  StyleDNAEdit: undefined;
  Settings: undefined;
  Support: undefined;
};

export type MainTabsParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  WishlistTab: NavigatorScreenParams<WishlistStackParamList>;
  ShopTab: NavigatorScreenParams<SearchStackParamList>;
  ProfileTab: NavigatorScreenParams<AccountStackParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Onboarding: NavigatorScreenParams<OnboardingStackParamList>;
  Main: NavigatorScreenParams<MainTabsParamList>;
  BagFlow: NavigatorScreenParams<BagStackParamList>;
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
