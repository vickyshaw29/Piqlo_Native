import type { LinkingOptions } from '@react-navigation/native';

import type { RootStackParamList } from '@/types/navigation';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['piqlo://', 'https://piqlo.in', 'https://www.piqlo.in'],
  config: {
    screens: {
      Auth: {
        screens: {
          Welcome: 'auth/welcome',
          PhoneEntry: 'auth/phone',
          OTPVerify: 'auth/otp',
        },
      },
      Onboarding: {
        screens: {
          OnboardingHero: 'onboarding',
          StyleDNA: 'onboarding/style',
          BodyType: 'onboarding/body',
          Sizes: 'onboarding/sizes',
          Notifications: 'onboarding/notifications',
          OnboardingComplete: 'onboarding/complete',
        },
      },
      Main: {
        screens: {
          HomeTab: {
            screens: {
              Home: '',
              Category: 'category/:category',
              ProductDetail: 'product/:productId',
              Gallery: 'gallery',
              SizeGuide: 'size-guide',
            },
          },
          ShopTab: {
            screens: {
              ShopRoot: 'shop',
              Search: 'search',
              SearchResults: 'search/:query',
              PLP: 'shop/:category',
              PDP: 'shop/product/:productId',
            },
          },
          WishlistTab: {
            screens: {
              Wishlist: 'wishlist',
            },
          },
          ProfileTab: {
            screens: {
              Account: 'account',
              Orders: 'orders',
              OrderDetail: 'orders/:orderId',
              Addresses: 'addresses',
              AddressEdit: 'addresses/edit',
              Settings: 'settings',
            },
          },
        },
      },
      BagFlow: {
        screens: {
          Bag: 'bag',
          Checkout: 'checkout',
          OrderConfirmation: 'order/:orderId/confirmation',
        },
      },
    },
  },
};
