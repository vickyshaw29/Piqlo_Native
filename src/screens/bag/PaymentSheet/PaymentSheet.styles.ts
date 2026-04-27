import { StyleSheet } from 'react-native';

import { spacing } from '@/theme/spacing';

export const paymentSheet = StyleSheet.create({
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
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing['4'],
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  methodMeta: {
    flex: 1,
  },
  methodSub: {
    marginTop: spacing['1'],
  },
  selector: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing['2'],
    paddingVertical: spacing['4'],
  },
  ctaBar: {
    paddingHorizontal: spacing['5'],
    paddingTop: spacing['3'],
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  reassureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing['2'],
    paddingHorizontal: spacing['5'],
    paddingTop: spacing['3'],
    paddingBottom: spacing['1'],
  },
  continueBar: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
