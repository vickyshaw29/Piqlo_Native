import { StyleSheet } from 'react-native';

export const orderDetailSheet = StyleSheet.create({
  hero: { paddingTop: 8, paddingBottom: 16 },
  heroTitle: { marginTop: 12, marginBottom: 6 },
  trackerWrap: { marginVertical: 24 },
  itemRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    gap: 12,
    alignItems: 'center',
  },
  itemThumb: { width: 56, aspectRatio: 1 },
  itemMeta: { flex: 1 },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  ctaWrap: { marginTop: 24, gap: 12 },
});
