import { StyleSheet } from 'react-native';

export const wishlistSheet = StyleSheet.create({
  flex: { flex: 1 },
  topNav: {
    height: 44,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  topNavCenter: {
    height: 44,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  navSlot: {
    minWidth: 56,
  },
  navSlotEnd: {
    minWidth: 56,
    alignItems: 'flex-end',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  cell: {
    width: '49.6%',
  },
  emptyWrap: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 14,
  },
  emptyBody: {
    textAlign: 'center',
    marginBottom: 30,
  },
  emptyCta: {
    alignSelf: 'stretch',
    height: 56,
  },
  emptyCtaInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
