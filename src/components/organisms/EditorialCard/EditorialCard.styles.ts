import { StyleSheet } from 'react-native';

export const editorialCardSheet = StyleSheet.create({
  wrap: {
    width: '100%',
    aspectRatio: 4 / 5,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  content: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 24,
  },
  title: {
    marginTop: 4,
  },
  body: {
    marginTop: 8,
  },
  link: {
    marginTop: 16,
  },
});
