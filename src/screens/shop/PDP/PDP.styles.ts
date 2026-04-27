import { StyleSheet } from 'react-native';

export const pdpSheet = StyleSheet.create({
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
    paddingBottom: 120,
  },
  heroWrap: {
    width: '100%',
    aspectRatio: 3 / 4,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  thumbsRow: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    gap: 4,
  },
  thumb: {
    width: 56,
    height: 56,
    overflow: 'hidden',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  meta: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  designer: {
    marginBottom: 6,
  },
  title: {
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
    marginBottom: 6,
  },
  saleNote: {
    marginTop: 4,
  },
  fitHint: {
    marginHorizontal: 20,
    marginTop: 16,
    paddingVertical: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  fitHintBar: {
    width: 2,
    height: 28,
  },
  fitHintLabel: {
    marginRight: 4,
  },
  saleBadge: {
    position: 'absolute',
    top: 16,
    left: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 5,
  },
  optionRow: {
    paddingHorizontal: 20,
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  swatchRow: {
    flexDirection: 'row',
    gap: 10,
  },
  swatch: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  swatchSelected: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 1,
  },
  sizeGrid: {
    paddingHorizontal: 20,
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sizeChip: {
    minWidth: 56,
    paddingVertical: 12,
    alignItems: 'center',
  },
  sizeChipDisabled: {
    opacity: 0.4,
  },
  accordionWrap: {
    marginTop: 24,
  },
  accordionHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  accordionBody: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  stickyCta: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  ctaPrimary: {
    flex: 1,
  },
  heartHit: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
});
