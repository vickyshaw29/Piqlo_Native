import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const trackerSheet = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  stage: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
  },
  segmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  labelWrap: {
    marginTop: 8,
    alignItems: 'center',
  },
});

export const buildDot = (theme: Theme, complete: boolean, current: boolean): ViewStyle => ({
  width: current ? 14 : 10,
  height: current ? 14 : 10,
  borderRadius: current ? 7 : 5,
  backgroundColor: complete || current ? theme.colors.ink : theme.colors.line,
});

export const buildSegment = (theme: Theme, complete: boolean): ViewStyle => ({
  flex: 1,
  height: StyleSheet.hairlineWidth,
  backgroundColor: complete ? theme.colors.ink : theme.colors.line,
});
