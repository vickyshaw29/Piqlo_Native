import { StyleSheet } from 'react-native';

export const STICKY_DUAL_BAR_HEIGHT = 56;

export const stickyDualBarSheet = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    height: STICKY_DUAL_BAR_HEIGHT,
  },
  half: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    alignSelf: 'stretch',
    opacity: 0.4,
  },
});
