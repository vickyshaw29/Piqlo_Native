import { StyleSheet } from 'react-native';

export const reviewsSheet = StyleSheet.create({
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
  productMeta: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  productHeading: {
    marginTop: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 14,
    marginTop: 12,
    paddingHorizontal: 20,
  },
  ratingNumber: {
    minWidth: 60,
  },
  ratingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  segmentedWrap: {
    flexDirection: 'row',
    marginTop: 22,
    marginHorizontal: 20,
    height: 36,
    borderWidth: 1,
  },
  segmentItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentDivider: {
    width: 1,
  },
  reviewWrap: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
    marginBottom: 8,
  },
  title: {
    marginBottom: 8,
  },
  body: {
    marginBottom: 8,
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
});
