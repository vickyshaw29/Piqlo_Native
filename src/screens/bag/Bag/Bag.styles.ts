import { StyleSheet } from 'react-native';

export const bagSheet = StyleSheet.create({
  flex: { flex: 1 },
  topNav: {
    height: 44,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  side: { minWidth: 64 },
  rightSide: { minWidth: 64, alignItems: 'flex-end' },
  scrollContent: {
    paddingBottom: 140,
  },
  freeshipWrap: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  freeshipBody: {
    marginBottom: 10,
  },
  trackWrap: {
    height: 4,
    overflow: 'hidden',
  },
  trackFill: {
    height: '100%',
  },
  itemDivider: {
    height: StyleSheet.hairlineWidth,
    marginHorizontal: 20,
  },
  promoWrap: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 8,
  },
  summaryWrap: {
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    marginTop: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    marginTop: 8,
  },
  ctaBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 14,
  },
  emptyBody: {
    textAlign: 'center',
    marginBottom: 30,
  },
  emptyCtas: {
    flexDirection: 'row',
    gap: 8,
    alignSelf: 'stretch',
  },
  emptyCtaCol: {
    flex: 1,
  },
});
