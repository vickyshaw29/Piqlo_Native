import { StyleSheet } from 'react-native';

export const dropTileSheet = StyleSheet.create({
  wrap: {
    width: '100%',
    aspectRatio: 16 / 11,
    overflow: 'hidden',
    position: 'relative',
  },
  fallback: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topRow: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    marginRight: 6,
  },
  liveRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomRow: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
  },
  countdown: {
    marginTop: 4,
  },
});
