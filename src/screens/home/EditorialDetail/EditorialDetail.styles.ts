import { StyleSheet } from 'react-native';

export const editorialDetailSheet = StyleSheet.create({
  flex: { flex: 1 },
  topNav: {
    height: 44,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  scrollContent: {
    paddingBottom: 48,
  },
  meta: {
    paddingHorizontal: 20,
    paddingTop: 32,
  },
  eyebrow: {
    marginBottom: 12,
  },
  title: {
    marginBottom: 16,
  },
  byline: {
    marginBottom: 24,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 4 / 5,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  paragraph: {
    marginBottom: 18,
  },
});
