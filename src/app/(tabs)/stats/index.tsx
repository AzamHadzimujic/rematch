import { Text } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export default function StatsScreen() {
  const theme = useTheme();
  return <Text style={{ color: theme.text }}>Stats</Text>;
}