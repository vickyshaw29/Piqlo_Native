import { StyleSheet } from 'react-native';

export const completeSheet = StyleSheet.create({
  flex: { flex: 1 },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  checkWrap: {
    marginBottom: 32,
  },
  title: {
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: 280,
  },
  bottomBlock: {
    paddingHorizontal: 20,
    paddingTop: 12,
    alignItems: 'center',
  },
  tertiary: {
    marginTop: 16,
  },
});
