import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text as RNText,
  View,
  type PressableProps,
  type StyleProp,
  type TextProps as RNTextProps,
  type ViewProps,
  type ViewStyle,
} from 'react-native';

import { Radius, Spacing, type ThemeColorName } from './theme';
import { useTheme } from './use-theme';

export type TextProps = RNTextProps & {
  variant?: 'body' | 'title' | 'subtitle' | 'caption';
  color?: ThemeColorName;
};

export function Text({ variant = 'body', color = 'text', style, ...rest }: TextProps) {
  const theme = useTheme();
  return <RNText style={[{ color: theme[color] }, textStyles[variant], style]} {...rest} />;
}

const textStyles = StyleSheet.create({
  body: { fontSize: 16, lineHeight: 24 },
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
  subtitle: { fontSize: 20, lineHeight: 28, fontWeight: '600' },
  caption: { fontSize: 13, lineHeight: 18 },
});

/** Full-screen themed container. Pair with SafeAreaView from react-native-safe-area-context in the app. */
export function Screen({ style, ...rest }: ViewProps) {
  const theme = useTheme();
  return (
    <View
      style={[{ flex: 1, backgroundColor: theme.background, padding: Spacing.md }, style]}
      {...rest}
    />
  );
}

export function Card({ style, ...rest }: ViewProps) {
  const theme = useTheme();
  return (
    <View
      style={[
        { backgroundColor: theme.surface, borderRadius: Radius.md, padding: Spacing.md, gap: Spacing.sm },
        style,
      ]}
      {...rest}
    />
  );
}

export type ButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  title: string;
  variant?: 'primary' | 'secondary' | 'danger';
  style?: StyleProp<ViewStyle>;
  icon?: ReactNode;
};

export function Button({ title, variant = 'primary', style, icon, disabled, ...rest }: ButtonProps) {
  const theme = useTheme();
  const bg =
    variant === 'primary' ? theme.primary : variant === 'danger' ? theme.danger : theme.surface;
  const fg = variant === 'secondary' ? theme.text : theme.onPrimary;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: bg, opacity: disabled ? 0.5 : pressed ? 0.8 : 1 },
        style,
      ]}
      {...rest}>
      {icon}
      <RNText style={[styles.buttonLabel, { color: fg }]}>{title}</RNText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  buttonLabel: { fontSize: 16, fontWeight: '600' },
});
