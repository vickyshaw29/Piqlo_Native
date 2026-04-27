import { StyleSheet } from 'react-native';

export const dropCalendarSheet = StyleSheet.create({
  flex: { flex: 1 },
  topNav: {
    height: 44,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  eyebrow: {
    marginBottom: 8,
  },
  body: {
    marginTop: 6,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginTop: 24,
    marginHorizontal: 20,
  },
  dropRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 24,
    gap: 16,
  },
  thumb: {
    width: 96,
    aspectRatio: 3 / 4,
    overflow: 'hidden',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  rowMeta: {
    flex: 1,
  },
  rowEyebrow: {
    marginBottom: 6,
  },
  rowTitle: {
    marginBottom: 8,
  },
  rowSubtitle: {
    marginBottom: 12,
  },
  rowAction: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
  },
  notifyHit: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
  },
});
