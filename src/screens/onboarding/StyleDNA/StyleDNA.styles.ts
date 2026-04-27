import { StyleSheet } from 'react-native';

export const styleDNASheet = StyleSheet.create({
  flex: { flex: 1 },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 12,
  },
  card: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    position: 'absolute',
    left: 16,
    top: 16,
  },
  bottomBlock: {
    paddingHorizontal: 20,
    paddingTop: 12,
    alignItems: 'center',
  },
});
