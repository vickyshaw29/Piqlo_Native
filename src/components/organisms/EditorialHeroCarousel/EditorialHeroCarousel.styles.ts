import { StyleSheet } from 'react-native';

export const heroCarouselSheet = StyleSheet.create({
  wrap: {
    paddingTop: 20,
  },
  scroll: {
    paddingHorizontal: 20,
  },
  separator: {
    width: 12,
  },
  slide: {
    flexDirection: 'column',
  },
  eyebrow: {
    marginBottom: 10,
  },
  photoBox: {
    width: '100%',
    aspectRatio: 4 / 5,
    overflow: 'hidden',
    position: 'relative',
  },
  photo: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  title: {
    marginTop: 14,
  },
  link: {
    marginTop: 4,
  },
  pagerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
    gap: 6,
  },
  pagerDot: {
    width: 4,
    height: 4,
    borderRadius: 999,
  },
});
