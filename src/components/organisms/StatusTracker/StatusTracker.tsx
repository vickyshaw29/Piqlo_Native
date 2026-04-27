import React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { buildDot, buildSegment, trackerSheet } from './StatusTracker.styles';

export interface StatusStage {
  id: string;
  label: string;
}

export interface StatusTrackerProps {
  stages: StatusStage[];
  currentIndex: number;
}

export const StatusTracker = ({ stages, currentIndex }: StatusTrackerProps) => {
  const theme = useTheme();

  return (
    <View>
      <View style={trackerSheet.segmentRow}>
        {stages.map((stage, i) => (
          <React.Fragment key={stage.id}>
            <View style={buildDot(theme, i < currentIndex, i === currentIndex)} />
            {i < stages.length - 1 ? <View style={buildSegment(theme, i < currentIndex)} /> : null}
          </React.Fragment>
        ))}
      </View>
      <View style={[trackerSheet.row, { marginTop: theme.spacing['3'] }]}>
        {stages.map((stage, i) => (
          <View key={stage.id} style={trackerSheet.stage}>
            <Text
              variant="labelS"
              color={i <= currentIndex ? 'ink' : 'inkFaint'}
              align="center"
            >
              {stage.label.toUpperCase()}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
