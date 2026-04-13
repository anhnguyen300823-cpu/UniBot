import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS } from '../../constants/spacing';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Mail, ChevronLeft, ShieldCheck, Send } from 'lucide-react-native';
import { useUIStore } from '../../hooks/useUIStore';

export const ForgotPasswordScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const pushHideChatFab = useUIStore((s) => s.pushHideChatFab);
  const popHideChatFab = useUIStore((s) => s.popHideChatFab);

  useFocusEffect(
    useCallback(() => {
      pushHideChatFab();
      return () => popHideChatFab();
    }, [])
  );

  const handleReset = async () => {
    setLoading(true);
    // Simulate API sending OTP
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    navigation.navigate('OTPVerification', { email });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft color={COLORS.textPrimary} size={28} />
        </TouchableOpacity>

        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.logoBox}>
              <ShieldCheck color={COLORS.primary} size={40} />
            </View>
            <Text style={styles.title}>Quên mật khẩu?</Text>
            <Text style={styles.subtitle}>Nhập email của bạn và chúng tôi sẽ gửi một dãy số OTP để đặt lại mật khẩu</Text>
          </View>

          <View style={styles.form}>
            <Input
              label="Email"
              placeholder="name@example.com"
              icon={<Mail color={COLORS.textMuted} size={20} />}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Button
              onPress={handleReset}
              title={loading ? "Đang gửi..." : "Gửi yêu cầu"}
              loading={loading}
              disabled={!email.trim()}
              style={styles.resetBtn}
              icon={<Send size={18} color={COLORS.white} />}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  backButton: {
    padding: SPACING.lg,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
    justifyContent: 'center',
    marginTop: -80, // slightly up
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xxxl,
  },
  logoBox: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
    lineHeight: 22,
    paddingHorizontal: SPACING.lg,
  },
  form: {
    width: '100%',
  },
  resetBtn: {
    width: '100%',
    height: 56,
    marginTop: SPACING.md,
    borderRadius: BORDER_RADIUS.xl,
  },
});
