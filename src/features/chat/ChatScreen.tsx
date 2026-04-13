import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';
import { ChatBubble } from './ChatBubble';
import { CHAT_HISTORY } from '../../mock/data';
import { useAuthStore } from '../auth/authStore';
import { AuthRequiredModal, AuthModalReason } from '../../components/modals/AuthRequiredModal';
import { Send, Sparkles, ChevronLeft, Star, Plus, FileText, ImageIcon, Camera } from 'lucide-react-native';
import { useUIStore } from '../../hooks/useUIStore';

// ─────────────────────────────────────────────────────
// ChatScreen
// ─────────────────────────────────────────────────────
export const ChatScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { isAuthenticated, turnsLeft, decrementTurns } = useAuthStore();
  const setShowChatFab = useUIStore((s) => s.setShowChatFab);

  const [messages, setMessages]     = useState(CHAT_HISTORY);
  const [inputText, setInputText]   = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalReason, setAuthModalReason] = useState<AuthModalReason>('limit');
  const [isThinking, setIsThinking] = useState(false);
  const [attachOpen, setAttachOpen] = useState(false);

  const flatListRef = useRef<FlatList>(null);

  // Animated height for the attachment tray
  const attachHeight = useRef(new Animated.Value(0)).current;
  const TRAY_HEIGHT = 108; // icon (52) + label (~14) + gap + padding

  // Dot animations for "thinking" indicator
  const dots = [
    useRef(new Animated.Value(0.3)).current,
    useRef(new Animated.Value(0.3)).current,
    useRef(new Animated.Value(0.3)).current,
  ];

  // ── Lifecycle ──────────────────────────────────────
  useEffect(() => {
    setShowChatFab(false);
    return () => setShowChatFab(true);
  }, []);

  // Thinking dot animation
  useEffect(() => {
    if (!isThinking) return;
    const loops = dots.map((dot, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 200),
          Animated.timing(dot, { toValue: 1, duration: 400, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0.3, duration: 400, useNativeDriver: true }),
        ])
      )
    );
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [isThinking]);

  // ── Attachment tray toggle ─────────────────────────
  const toggleAttach = () => {
    const open = !attachOpen;
    setAttachOpen(open);
    Animated.timing(attachHeight, {
      toValue: open ? TRAY_HEIGHT : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };

  const closeAttach = () => {
    if (!attachOpen) return;
    setAttachOpen(false);
    Animated.timing(attachHeight, {
      toValue: 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };

  const handleAttachOption = (option: string) => {
    closeAttach();
    if (!isAuthenticated) {
      setAuthModalReason('file');
      setShowAuthModal(true);
      return;
    }
    console.log('Attachment:', option); // wire up expo-document-picker / expo-image-picker later
  };

  // ── Send message ───────────────────────────────────
  const handleSend = () => {
    if (!inputText.trim()) return;
    if (!isAuthenticated && turnsLeft <= 0) {
      setAuthModalReason('limit');
      setShowAuthModal(true);
      return;
    }

    const userMsg = {
      id: Date.now().toString(),
      text: inputText.trim(),
      sender: 'user' as const,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    decrementTurns();
    setIsThinking(true);

    setTimeout(() => {
      setIsThinking(false);
      const aiMsg = {
        id: (Date.now() + 1).toString(),
        text: 'Tôi đã ghi nhận câu hỏi của bạn. Để đưa ra lời khuyên tốt nhất, bạn có thể cung cấp thêm về sở thích hoặc khu vực muốn học không?',
        sender: 'ai' as const,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1800);
  };

  // ── Render helpers ─────────────────────────────────
  const renderThinking = () => {
    if (!isThinking) return null;
    return (
      <View style={styles.thinkingRow}>
        {dots.map((dot, i) => (
          <Animated.View key={i} style={[styles.dot, { opacity: dot }]} />
        ))}
        <Text style={styles.thinkingText}>UNI THINKING...</Text>
      </View>
    );
  };

  // ── JSX ───────────────────────────────────────────
  return (
    /**
     * SafeAreaView with edges=['top','bottom']:
     *   - 'top'    → pushes header below notch/status-bar
     *   - 'bottom' → ensures the input bar clears the home indicator
     */
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* ── Header ────────────────────────────────── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft color={COLORS.primary} size={24} />
        </TouchableOpacity>
        <View style={styles.headerBrand}>
          <Sparkles color={COLORS.primary} size={20} />
          <Text style={styles.headerTitle}>UniBot</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      {/**
       * KeyboardAvoidingView wraps everything BELOW the header.
       * - iOS  → behavior="padding": adds bottom padding equal to keyboard height
       * - Android → behavior="height": shrinks the view height
       * This keeps the message list + input bar always ABOVE the keyboard.
       */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        {/* ── Turns badge ─────────────────────────── */}
        {!isAuthenticated && (
          <View style={styles.turnsBadgeWrap}>
            <View style={styles.turnsBadge}>
              <Star color={COLORS.white} size={13} fill={COLORS.white} />
              <Text style={styles.turnsBadgeText}>Số lượt còn lại: {turnsLeft}</Text>
            </View>
          </View>
        )}

        {/* ── Message list + dismiss overlay ── */}
        <View style={{ flex: 1, position: 'relative' }}>
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ChatBubble
                text={item.text}
                sender={item.sender as 'ai' | 'user'}
                timestamp={item.timestamp}
              />
            )}
            contentContainerStyle={styles.listContent}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
            keyboardShouldPersistTaps="handled"
            ListFooterComponent={renderThinking}
          />
          {/* Tapping anywhere on the message list closes the tray */}
          {attachOpen && (
            <TouchableOpacity
              style={StyleSheet.absoluteFillObject}
              activeOpacity={1}
              onPress={closeAttach}
            />
          )}
        </View>

        {/**
         * Attachment tray — INLINE in the scroll flow.
         * Uses Animated.View with height animation so it physically
         * pushes the input bar DOWN (no overlapping), and the
         * KeyboardAvoidingView ensures everything stays above the keyboard.
         */}
        <Animated.View style={[styles.attachTray, { height: attachHeight }]}>
          <View style={styles.attachTrayInner}>
            {[
              { label: 'Tệp',    icon: <FileText  color="#fff" size={22} />, color: '#6366F1' },
              { label: 'Ảnh',    icon: <ImageIcon color="#fff" size={22} />, color: '#0EA5E9' },
              { label: 'Camera', icon: <Camera    color="#fff" size={22} />, color: '#10B981' },
            ].map((item) => (
              <TouchableOpacity
                key={item.label}
                style={styles.attachItem}
                onPress={() => handleAttachOption(item.label)}
              >
                <View style={[styles.attachIconBox, { backgroundColor: item.color }]}>
                  {item.icon}
                </View>
                <Text style={styles.attachLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* ── Input bar ───────────────────────────── */}
        <View style={styles.inputBar}>
          {/* + button: rotates to × when open */}
          <TouchableOpacity
            style={[styles.attachBtn, attachOpen && styles.attachBtnActive]}
            onPress={toggleAttach}
            activeOpacity={0.8}
          >
            <Animated.Text style={{
              color: attachOpen ? COLORS.white : COLORS.primary,
              fontSize: 26,
              lineHeight: 30,
              fontWeight: '300',
              transform: [{
                rotate: attachHeight.interpolate({
                  inputRange: [0, TRAY_HEIGHT],
                  outputRange: ['0deg', '45deg'],
                  extrapolate: 'clamp',
                }),
              }],
            }}>+</Animated.Text>
          </TouchableOpacity>

          {/* Text input pill */}
          <View style={styles.inputPill}>
            <TextInput
              style={styles.input}
              placeholder="Hỏi AI về chọn trường, chọn ngành..."
              placeholderTextColor={COLORS.textMuted}
              value={inputText}
              onChangeText={setInputText}
              multiline={true}
              // Auto-close attachment tray when keyboard appears or user taps to type
              onFocus={closeAttach}
              onTouchStart={closeAttach}
            />
            <TouchableOpacity
              style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]}
              onPress={handleSend}
              disabled={!inputText.trim()}
              activeOpacity={0.8}
            >
              <Send color={COLORS.white} size={18} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>

      <AuthRequiredModal
        visible={showAuthModal}
        reason={authModalReason}
        onClose={() => setShowAuthModal(false)}
        onLogin={() => { setShowAuthModal(false); navigation.navigate('Login'); }}
      />
    </SafeAreaView>
  );
};

// ─────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F2F8',
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: '#F0F2F8',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  headerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },

  // ── Turns badge ──
  turnsBadgeWrap: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  turnsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 6,
    borderRadius: 20,
  },
  turnsBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.white,
  },

  // ── Messages ──
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
    flexGrow: 1,
  },

  // ── Thinking dots ──
  thinkingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  thinkingText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 1,
    marginLeft: 4,
  },

  // ── Attachment tray (inline) ──
  attachTray: {
    alignSelf: 'flex-start',        // ← shrink to content width
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.xl,
    marginBottom: SPACING.xs,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  attachTrayInner: {
    flexDirection: 'row',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  attachItem: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  attachIconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attachLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  // ── Input bar ──
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: '#F0F2F8',
    gap: SPACING.sm,
  },
  attachBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  attachBtnActive: {
    backgroundColor: COLORS.primary,
  },
  inputPill: {
    flex: 1,                    // ← takes remaining width, no clipping
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 28,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    ...SHADOWS.sm,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
    paddingVertical: SPACING.sm,
    maxHeight: 120,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.sm,
    flexShrink: 0,
  },
  sendBtnDisabled: {
    backgroundColor: '#C7D7F7',
  },
});
