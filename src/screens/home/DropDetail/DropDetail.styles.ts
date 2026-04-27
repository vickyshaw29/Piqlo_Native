import { StyleSheet } from 'react-native';

export const dropDetailSheet = StyleSheet.create({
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
    paddingBottom: 120,
  },
  heroWrap: {
    width: '100%',
    aspectRatio: 4 / 5,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    left: 20,
    bottom: 24,
    right: 20,
  },
  meta: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
  },
  title: {
    marginBottom: 12,
  },
  body: {
    marginTop: 16,
  },
  piecesEyebrow: {
    paddingHorizontal: 20,
    marginTop: 32,
    marginBottom: 14,
  },
  piecesGrid: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    gap: 4,
  },
  pieceCell: {
    flex: 1,
    aspectRatio: 3 / 4,
    overflow: 'hidden',
  },
  pieceImage: {
    width: '100%',
    height: '100%',
  },
  ctaBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
