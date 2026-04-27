import { StyleSheet } from 'react-native';

export const offerBannerSheet = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  body: {
    flex: 1,
    marginRight: 12,
  },
  closeHit: {
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
});
