import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';
import { Sparkles } from 'lucide-react-native';

interface ChatBubbleProps {
  text: string;
  sender: 'ai' | 'user';
  timestamp: string;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ text, sender, timestamp }) => {
  const isAI = sender === 'ai';

  if (isAI) {
    return (
      <View style={styles.aiWrapper}>
        {/* Avatar + Name row */}
        <View style={styles.aiHeaderRow}>
          <View style={styles.aiAvatar}>
            <Sparkles color={COLORS.white} size={14} />
          </View>
          <Text style={styles.aiName}>UniBot</Text>
        </View>
        {/* Message card */}
        <View style={styles.aiBubble}>
          <Text style={styles.aiText}>{text}</Text>
        </View>
        <Text style={styles.aiTimestamp}>{timestamp}</Text>
      </View>
    );
  }

  return (
    <View style={styles.userWrapper}>
      <View style={styles.userBubble}>
        <Text style={styles.userText}>{text}</Text>
      </View>
      <Text style={styles.userTimestamp}>{timestamp}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  // ── AI bubble ──
  aiWrapper: {
    marginBottom: SPACING.lg,
    maxWidth: '90%',
    alignSelf: 'flex-start',
  },
  aiHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  aiName: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  aiBubble: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    borderTopLeftRadius: 4,
    padding: SPACING.lg,
    ...SHADOWS.sm,
  },
  aiText: {
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.textPrimary,
  },
  aiTimestamp: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
    marginLeft: 4,
  },

  // ── User bubble ──
  userWrapper: {
    marginBottom: SPACING.lg,
    maxWidth: '80%',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  userBubble: {
    backgroundColor: '#C7D7F7',
    borderRadius: BORDER_RADIUS.xl,
    borderBottomRightRadius: 4,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  userText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#1E3A6E',
    fontWeight: '500',
  },
  userTimestamp: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
    marginRight: 4,
  },
});
