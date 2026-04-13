import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated, 
  Dimensions, 
  Platform 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Bot, X } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUIStore } from '../../hooks/useUIStore';
import { COLORS } from '../../constants/colors';
import { SPACING, SHADOWS, BORDER_RADIUS } from '../../constants/spacing';

const { width } = Dimensions.get('window');

export const ChatFAB = () => {
  const navigation = useNavigation<any>();
  const showChatFab = useUIStore((s) => s.showChatFab);

  const [visible, setVisible] = useState(true);
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(20))[0];

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
      
      // Auto-hide bubble after 8 seconds
      const timer = setTimeout(() => {
        handleDismiss();
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  const handleDismiss = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 10,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => setVisible(false));
  };

  if (!showChatFab) {
    return null;
  }

  return (
    <View style={styles.container}>
      {visible && (
        <Animated.View 
          style={[
            styles.bubbleContainer, 
            { 
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <LinearGradient
            colors={['#E0E7FF', '#F0F9FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.bubble}
          >
            <View style={styles.bubbleHeader}>
              <View style={styles.botIconSmall}>
                <Bot color={COLORS.white} size={14} />
              </View>
              <Text style={styles.bubbleTitle}>UniAI</Text>
              <TouchableOpacity onPress={handleDismiss} style={styles.closeButton}>
                <X color={COLORS.textMuted} size={14} />
              </TouchableOpacity>
            </View>
            <Text style={styles.bubbleText}>
              Chào bạn! Tôi có thể giúp gì cho hồ sơ đại học của bạn hôm nay?
            </Text>
          </LinearGradient>
          <View style={styles.bubbleArrow} />
        </Animated.View>
      )}

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('Chat')}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[COLORS.primary, '#4F46E5']}
          style={styles.fabGradient}
        >
          <Bot color={COLORS.white} size={28} />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 100 : 80,
    right: SPACING.lg,
    alignItems: 'flex-end',
    zIndex: 9999,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    ...SHADOWS.lg,
  },
  fabGradient: {
    flex: 1,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bubbleContainer: {
    marginBottom: SPACING.md,
    alignItems: 'flex-end',
    width: width * 0.7,
  },
  bubble: {
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.xl,
    borderBottomRightRadius: 4,
    ...SHADOWS.md,
    width: '100%',
  },
  bubbleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  botIconSmall: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.xs,
  },
  bubbleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    flex: 1,
  },
  bubbleText: {
    fontSize: 13,
    color: COLORS.textPrimary,
    lineHeight: 18,
  },
  bubbleArrow: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#F0F9FF',
    marginRight: 20,
    marginTop: -1,
  },
  closeButton: {
    padding: 2,
  }
});
