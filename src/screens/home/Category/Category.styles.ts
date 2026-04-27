import { StyleSheet } from 'react-native';

export const categorySheet = StyleSheet.create({
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 12,
    gap: 8,
  },
  cell: { flex: 1 },
  gridSeparator: { height: 4 },
});
