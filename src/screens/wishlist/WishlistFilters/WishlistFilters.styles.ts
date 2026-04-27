import { StyleSheet } from 'react-native';

import { spacing } from '@/theme/spacing';

export const wishlistFiltersSheet = StyleSheet.create({
  flex: { flex: 1 },
  body: {
    paddingHorizontal: spacing['5'],
    paddingTop: spacing['2'],
    paddingBottom: spacing['12'],
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing['5'],
    paddingTop: spacing['3'],
    paddingBottom: spacing['4'],
  },
  grabber: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: 2,
    marginTop: spacing['2'],
    marginBottom: spacing['1'],
  },
  section: {
    paddingTop: spacing['5'],
  },
  sectionLabel: {
    marginBottom: spacing['3'],
  },
  segmentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing['2'],
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing['3'],
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginTop: spacing['5'],
    marginBottom: spacing['1'],
  },
  ctaBar: {
    paddingHorizontal: spacing['5'],
    paddingTop: spacing['3'],
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  ctaCol: {
    flex: 1,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing['3'],
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  radio: {
    width: 14,
    height: 14,
    borderWidth: 1,
  },
  applyBar: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
