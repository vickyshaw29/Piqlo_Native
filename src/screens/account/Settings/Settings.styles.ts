import { StyleSheet } from 'react-native';

export const settingsSheet = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 60 },
  hero: { paddingTop: 16, paddingBottom: 24 },
  heroTitle: { marginTop: 12 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
