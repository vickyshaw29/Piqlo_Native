import { StyleSheet } from 'react-native';

export const sizesSheet = StyleSheet.create({
  flex: { flex: 1 },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 28,
    maxWidth: 320,
  },
  group: {
    marginBottom: 28,
  },
  groupLabel: {
    marginBottom: 12,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    minWidth: 56,
    alignItems: 'center',
  },
  bottomBlock: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
});
