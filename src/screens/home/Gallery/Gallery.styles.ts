import { StyleSheet } from 'react-native';

import { palette } from '@/theme/palette';

export const gallerySheet = StyleSheet.create({
  flex: { flex: 1, backgroundColor: palette.trueBlack },
  topNav: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 44,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  navSlot: {
    minWidth: 56,
  },
  navSlotEnd: {
    minWidth: 56,
    alignItems: 'flex-end',
  },
  thumbStrip: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'center',
  },
  thumb: {
    width: 38,
    height: 50,
    borderWidth: 1,
    overflow: 'hidden',
  },
  thumbInactive: {
    borderColor: 'rgba(255,255,255,0.3)',
  },
  thumbActive: {
    borderColor: palette.white,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
});
