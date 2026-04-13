import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { COLORS } from '../../constants/colors';
import { SPACING, SHADOWS } from '../../constants/spacing';
import { Lock } from 'lucide-react-native';

export type AuthModalReason = 'limit' | 'file';

interface AuthRequiredModalProps {
  visible: boolean;
  reason?: AuthModalReason;
  onClose: () => void;
  onLogin: () => void;
  onRegister?: () => void;
}

export const AuthRequiredModal: React.FC<AuthRequiredModalProps> = ({ 
  visible,
  reason = 'limit',
  onClose, 
  onLogin,
  onRegister
}) => {
  const isLimit = reason === 'limit';
  const fileSubtitle = 'Để dùng chức năng up tệp và ảnh hãy đăng nhập nhận tư vấn cá nhân hóa không giới hạn từ hệ thống AI thông minh của chúng tôi.';

  return (
    <Modal visible={!!visible} transparent={true} animationType="fade">
      <BlurView intensity={35} tint="dark" style={styles.overlay}>
        {/* Invisible touchable overlay to close when taping outside */}
        <TouchableOpacity style={styles.closeZone} onPress={onClose} activeOpacity={1} />
        
        <View style={styles.modalBody}>
          <View style={styles.iconCircle}>
            <Lock color="#3F51B5" size={28} />
          </View>
          
          <Text style={styles.title}>
            Tiếp tục với AI 🎓
          </Text>
          
          <Text style={styles.subtitle}>
            {isLimit ? (
              <>
                Bạn đã dùng hết <Text style={{ color: '#3F51B5', fontWeight: 'bold' }}>5 lượt chat miễn phí</Text>:{'\n'}
                Đăng nhập để nhận tư vấn cá nhân{'\n'}hóa không giới hạn từ hệ thống AI{'\n'}thông minh của chúng tôi.
              </>
            ) : (
              fileSubtitle
            )}
          </Text>

          <TouchableOpacity style={styles.primaryButton} onPress={onLogin}>
            <Text style={styles.primaryButtonText}>Đăng nhập</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={onRegister || onLogin}>
            <Text style={styles.secondaryButtonText}>Đăng ký tài khoản mới</Text>
          </TouchableOpacity>

          <Text style={styles.footerText}>
            HOÀN TOÀN MIỄN PHÍ CHO SINH VIÊN
          </Text>
        </View>
      </BlurView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.15)', // Lightened to allow BlurView to shine
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  closeZone: {
    ...StyleSheet.absoluteFillObject,
  },
  modalBody: {
    backgroundColor: COLORS.white,
    borderRadius: 32,
    padding: SPACING.xl,
    paddingVertical: SPACING.xxxl,
    alignItems: 'center',
    width: '100%',
    ...SHADOWS.lg,
    elevation: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E1B4B', // Very dark blue/indigo title
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: SPACING.xxl * 1.2,
    paddingHorizontal: SPACING.xs,
  },
  primaryButton: {
    width: '100%',
    backgroundColor: '#3F51B5', // deep indigo 
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: SPACING.md,
    ...SHADOWS.md,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    width: '100%',
    backgroundColor: '#E5E7EB',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  secondaryButtonText: {
    color: '#4B5563', // gray / muted indigo
    fontSize: 16,
    fontWeight: '700',
  },
  footerText: {
    fontSize: 11,
    color: '#9CA3AF',
    letterSpacing: 0.5,
    fontWeight: '600',
  },
});
