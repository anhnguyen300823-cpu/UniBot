import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';
import { ChevronLeft, ShieldCheck, Mail, ArrowRight, Clock } from 'lucide-react-native';
import { useUIStore } from '../../hooks/useUIStore';

const OTP_LENGTH = 6;
const RESEND_TIMER = 59;

export const OTPVerificationScreen: React.FC<{ navigation: any; route: any }> = ({ navigation, route }) => {
  const email: string = route?.params?.email ?? 'your@email.com';

  const pushHideChatFab = useUIStore((s) => s.pushHideChatFab);
  const popHideChatFab = useUIStore((s) => s.popHideChatFab);
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(RESEND_TIMER);
  const [canResend, setCanResend] = useState(false);

  const inputRefs = useRef<Array<TextInput | null>>(Array(OTP_LENGTH).fill(null));
  const shakeAnim = useRef(new Animated.Value(0)).current;

  // Hide FAB on auth screens
  useFocusEffect(
    useCallback(() => {
      pushHideChatFab();
      return () => popHideChatFab();
    }, [])
  );

  // Countdown 
  useEffect(() => {
    if (timer <= 0) { setCanResend(true); return; }
    const id = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);

  const handleChangeText = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const handleVerify = async () => {
    if (otp.join('').length < OTP_LENGTH) { shake(); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    navigation.navigate('Login');
  };

  const handleResend = () => {
    if (!canResend) return;
    setOtp(Array(OTP_LENGTH).fill(''));
    setTimer(RESEND_TIMER);
    setCanResend(false);
    inputRefs.current[0]?.focus();
  };

  const isComplete = otp.every(d => d !== '');

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {/* Back button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft color="#4B5563" size={26} />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {/* Shield icon with badge */}
          <View style={styles.iconWrapper}>
            <View style={styles.iconCircle}>
              <ShieldCheck color="#3F51B5" size={36} strokeWidth={1.8} />
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>⚡</Text>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>Xác thực tài khoản</Text>
          <Text style={styles.subtitle}>
            Vui lòng nhập mã OTP 6 chữ số đã được gửi{'\n'}đến email của bạn.
          </Text>

          {/* OTP Card */}
          <View style={styles.card}>
            {/* OTP input row */}
            <Animated.View style={[styles.otpRow, { transform: [{ translateX: shakeAnim }] }]}>
              {otp.map((digit, i) => (
                <TextInput
                  key={i}
                  ref={ref => { inputRefs.current[i] = ref; }}
                  style={[
                    styles.otpBox,
                    digit !== '' && styles.otpBoxFilled,
                  ]}
                  value={digit}
                  onChangeText={text => handleChangeText(text, i)}
                  onKeyPress={e => handleKeyPress(e, i)}
                  keyboardType="number-pad"
                  maxLength={1}
                  selectTextOnFocus
                />
              ))}
            </Animated.View>

            {/* Timer */}
            <View style={styles.timerRow}>
              <Clock size={15} color="#6B7280" style={{ marginRight: 4 }} />
              <Text style={styles.timerLabel}>Gửi lại mã sau </Text>
              <Text style={styles.timerValue}>{formatTime(timer)}</Text>
            </View>

            {/* Resend */}
            <TouchableOpacity onPress={handleResend} disabled={!canResend} style={styles.resendRow}>
              <Text style={[styles.resendText, canResend && styles.resendTextActive]}>
                Không nhận được mã? <Text style={styles.resendLink}>Gửi lại</Text>
              </Text>
            </TouchableOpacity>

            {/* Confirm button */}
            <TouchableOpacity
              style={[styles.confirmBtn, !isComplete && styles.confirmBtnDisabled]}
              onPress={handleVerify}
              disabled={!isComplete || loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <Text style={styles.confirmBtnText}>Đang xác nhận...</Text>
              ) : (
                <>
                  <Text style={styles.confirmBtnText}>Xác nhận</Text>
                  <ArrowRight color="#fff" size={20} style={{ marginLeft: 8 }} />
                </>
              )}
            </TouchableOpacity>
          </View>

          {/* Info tips */}
          <View style={styles.tipsSection}>
            <View style={styles.tipRow}>
              <View style={styles.tipIconBox}>
                <Mail color="#3F51B5" size={20} />
              </View>
              <View style={styles.tipText}>
                <Text style={styles.tipTitle}>Kiểm tra Hộp thư đến</Text>
                <Text style={styles.tipDesc}>Chúng tôi đã gửi mã đến địa chỉ email đăng ký của bạn.</Text>
              </View>
            </View>

            <View style={styles.tipRow}>
              <View style={[styles.tipIconBox, { backgroundColor: '#FFF7ED' }]}>
                <Mail color="#F97316" size={20} />
              </View>
              <View style={styles.tipText}>
                <Text style={styles.tipTitle}>Hòm thư rác?</Text>
                <Text style={styles.tipDesc}>Nếu không thấy email, hãy kiểm tra mục Spam hoặc thư Quảng cáo.</Text>
              </View>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Cần hỗ trợ? </Text>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Liên hệ tư vấn viên UniAI</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2FF',
  },
  backButton: {
    padding: SPACING.lg,
  },
  scroll: {
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxxl * 2,
  },

  // Icon
  iconWrapper: {
    marginTop: SPACING.md,
    marginBottom: SPACING.xl,
    position: 'relative',
    alignItems: 'center',
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8EAFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#3F51B5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 12,
  },

  // Title
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#3F51B5',
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: SPACING.xl,
  },

  // Card
  card: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: SPACING.xl,
    alignItems: 'center',
    ...SHADOWS.md,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    marginBottom: SPACING.xl,
  },

  // OTP boxes
  otpRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: SPACING.lg,
  },
  otpBox: {
    width: 46,
    height: 56,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  otpBoxFilled: {
    borderColor: '#3F51B5',
    backgroundColor: '#EEF2FF',
    color: '#3F51B5',
  },

  // Timer
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  timerLabel: {
    fontSize: 13,
    color: '#6B7280',
  },
  timerValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3F51B5',
  },

  // Resend
  resendRow: {
    marginBottom: SPACING.lg,
  },
  resendText: {
    fontSize: 13,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  resendTextActive: {
    color: '#6B7280',
  },
  resendLink: {
    color: '#3F51B5',
    fontWeight: '700',
  },

  // Confirm button
  confirmBtn: {
    width: '100%',
    backgroundColor: '#3F51B5',
    borderRadius: 30,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.md,
    elevation: 6,
    shadowColor: '#3F51B5',
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  confirmBtnDisabled: {
    backgroundColor: '#A5B4FC',
    elevation: 0,
    shadowOpacity: 0,
  },
  confirmBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  // Tips
  tipsSection: {
    width: '100%',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  tipIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  tipText: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  tipDesc: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 20,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  footerLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3F51B5',
  },
});
