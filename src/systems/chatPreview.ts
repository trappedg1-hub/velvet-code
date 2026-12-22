import { translate, type Locale } from '../i18n';

export interface SampleChatMessage {
  id: string;
  user: string;
  badge: 'mod' | 'sub' | 'vip' | 'none';
  color: string;
  i18nKey: string;
  requiresFootContent?: boolean;
}

const SAMPLE_MESSAGES: SampleChatMessage[] = [
  {
    id: 'm1',
    user: 'WholesomeTea',
    badge: 'sub',
    color: '#7ef9ff',
    i18nKey: 'chat.line1',
  },
  {
    id: 'm2',
    user: 'CozyNoodle_99',
    badge: 'none',
    color: '#ff9de6',
    i18nKey: 'chat.line2',
  },
  {
    id: 'm3',
    user: 'ModBot_Nest',
    badge: 'mod',
    color: '#6dff9c',
    i18nKey: 'chat.line3',
  },
  {
    id: 'm4',
    user: 'PixelGremlin',
    badge: 'none',
    color: '#ffd166',
    i18nKey: 'chat.line4',
  },
  {
    id: 'm5',
    user: 'SirArchibaldToe',
    badge: 'vip',
    color: '#d0a2ff',
    i18nKey: 'chat.lineFoot1',
    requiresFootContent: true,
  },
  {
    id: 'm6',
    user: 'SirArchibaldToe',
    badge: 'vip',
    color: '#d0a2ff',
    i18nKey: 'chat.lineFoot2',
    requiresFootContent: true,
  },
];

export function getVisibleChatMessages(
  locale: Locale,
  footContentEnabled: boolean
): Array<{ user: string; badge: string; color: string; text: string }> {
  return SAMPLE_MESSAGES.filter((m) => !m.requiresFootContent || footContentEnabled).map((m) => ({
    user: m.user,
    badge: m.badge,
    color: m.color,
    text: translate(locale, m.i18nKey),
  }));
}
