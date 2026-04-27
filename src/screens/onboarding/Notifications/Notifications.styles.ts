import { StyleSheet } from 'react-native';

export const notificationsSheet = StyleSheet.create({
  flex: { flex: 1 },
  photoWrap: {
    flex: 0.55,
    width: '100%',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  copy: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 16,
  },
  title: {
    marginBottom: 12,
  },
  subtitle: {
    maxWidth: 320,
  },
  bottomBlock: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 12,
  },
  ctaHalf: { flex: 1 },
});
