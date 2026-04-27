import { StyleSheet } from 'react-native';

export const sizeGuideSheet = StyleSheet.create({
  grabber: {
    height: 5,
    width: 40,
    borderRadius: 2.5,
    alignSelf: 'center',
    marginTop: 12,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  segmented: {
    flexDirection: 'row',
    height: 36,
    marginHorizontal: 20,
    marginTop: 20,
    borderWidth: 1,
  },
  segmentItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  measurementsLabel: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 8,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  cellSize: {
    width: 60,
  },
  cell: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  recommendation: {
    paddingHorizontal: 20,
    paddingTop: 22,
  },
});
