import { StyleSheet } from 'react-native';

export const checkoutSheet = StyleSheet.create({
  section: { marginTop: 24 },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  itemRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    gap: 12,
    alignItems: 'center',
  },
  itemThumb: { width: 56, aspectRatio: 1 },
  itemMeta: { flex: 1 },
});
