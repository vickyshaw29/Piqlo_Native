import { StyleSheet } from 'react-native';

export const brandCircleSheet = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    width: 88,
  },
  circle: {
    width: 64,
    height: 64,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    overflow: 'hidden',
  },
  initials: {
    letterSpacing: 1,
  },
  label: {
    textAlign: 'center',
  },
});
