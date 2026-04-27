import { StyleSheet } from 'react-native';

export const homeTopNavSheet = StyleSheet.create({
  wrap: {
    height: 44,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  side: {
    minWidth: 64,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightSide: {
    minWidth: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  wordmark: {
    fontSize: 13,
    letterSpacing: 3,
    fontWeight: '500',
  },
  caret: {
    marginLeft: 6,
    marginTop: 1,
  },
});
