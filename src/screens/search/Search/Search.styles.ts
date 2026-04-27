import { StyleSheet } from 'react-native';

export const searchSheet = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  flexInput: { flex: 1 },
  section: { marginTop: 24 },
  trendingRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  brandRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginTop: 16 },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
});
