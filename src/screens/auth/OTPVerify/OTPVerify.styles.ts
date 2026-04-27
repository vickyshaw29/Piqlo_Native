import { StyleSheet } from 'react-native';

export const otpSheet = StyleSheet.create({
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
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: 4,
  },
  metaSep: {
    marginHorizontal: 6,
  },
  digitsRow: {
    marginTop: 36,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  digitBox: {
    width: 44,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  digitInput: {
    width: '100%',
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '500',
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  resendRow: {
    marginTop: 28,
    alignItems: 'flex-start',
  },
  bottomBlock: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
});
