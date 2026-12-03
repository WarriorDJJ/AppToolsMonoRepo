import { Link } from 'expo-router';
import { useState } from 'react';

import { Button, Card, Screen, Spacing, Text } from '@apptools/ui';

export default function HomeScreen() {
  const [count, setCount] = useState(0);

  return (
    <Screen style={{ gap: Spacing.md }}>
      <Text variant="title">__DISPLAY_NAME__</Text>
      <Text color="textSecondary">
        Edit src/app/index.tsx to get started. Shared components come from @apptools/ui.
      </Text>

      <Card>
        <Text variant="subtitle">Counter: {count}</Text>
        <Button title="Increment" onPress={() => setCount((c) => c + 1)} />
      </Card>

      <Link href="/about" asChild>
        <Button title="About" variant="secondary" />
      </Link>
    </Screen>
  );
}
