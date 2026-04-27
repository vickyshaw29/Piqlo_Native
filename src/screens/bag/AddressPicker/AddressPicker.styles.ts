import { StyleSheet } from 'react-native';

import { spacing } from '@/theme/spacing';

export const addressPickerSheet = StyleSheet.create({
  flex: { flex: 1 },
  grabber: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: 2,
    marginTop: spacing['2'],
    marginBottom: spacing['1'],
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing['5'],
    paddingTop: spacing['3'],
    paddingBottom: spacing['4'],
  },
  body: {
    paddingHorizontal: spacing['5'],
    paddingBottom: spacing['12'],
  },
  cardWrap: {
    marginBottom: spacing['3'],
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing['2'],
    paddingVertical: spacing['4'],
    borderTopWidth: StyleSheet.hairlineWidth,
    marginTop: spacing['2'],
  },
  ctaBar: {
    paddingHorizontal: spacing['5'],
    paddingTop: spacing['3'],
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  useBar: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
