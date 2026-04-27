import { StyleSheet } from 'react-native';

export const phoneSheet = StyleSheet.create({
  flex: { flex: 1 },
  topNav: {
    height: 48,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  eyebrow: {
    marginBottom: 12,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    marginTop: 4,
  },
  fieldRow: {
    marginTop: 32,
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  prefix: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 20,
    fontWeight: '400',
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  legal: {
    marginTop: 24,
  },
  bottomBlock: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  errorRow: {
    marginTop: 12,
  },
});
