import Constants from 'expo-constants';

import { Card, Screen, Spacing, Text } from '@apptools/ui';

export default function AboutScreen() {
  return (
    <Screen style={{ gap: Spacing.md }}>
      <Card>
        <Text variant="subtitle">{Constants.expoConfig?.name}</Text>
        <Text color="textSecondary">Version {Constants.expoConfig?.version}</Text>
      </Card>
    </Screen>
  );
}
