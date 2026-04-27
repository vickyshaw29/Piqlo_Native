import { StyleSheet } from 'react-native';

export const bodyTypeSheet = StyleSheet.create({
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
  segRow: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: 32,
  },
  segItem: {
    paddingBottom: 12,
    marginRight: 24,
  },
  segUnderline: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -StyleSheet.hairlineWidth,
    height: 2,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  option: {
    flex: 1,
    aspectRatio: 0.78,
    borderWidth: 1,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionFigure: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLabel: {
    marginTop: 12,
  },
  bottomBlock: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
});
