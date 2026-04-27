import { StyleSheet } from 'react-native';

export const stepperSheet = StyleSheet.create({
  wrap: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  track: {
    height: 2,
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
