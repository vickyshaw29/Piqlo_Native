import { StyleSheet } from 'react-native';

export const shopRootSheet = StyleSheet.create({
  flex: { flex: 1 },
  topNav: {
    height: 44,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  side: {
    minWidth: 64,
  },
  rightSide: {
    minWidth: 64,
    alignItems: 'flex-end',
  },
  scroll: {
    paddingHorizontal: 20,
  },
  row: {
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  count: {
    minWidth: 32,
    textAlign: 'right',
  },
  caretWrap: {
    width: 14,
    alignItems: 'flex-end',
  },
  salePromo: {
    marginRight: 8,
  },
  atelierBadge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderWidth: 1,
  },
});
