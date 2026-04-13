import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';
import { useAuthStore } from '../auth/authStore';
import {
  User,
  Bell,
  Lock,
  Sparkles,
  HelpCircle,
  LogOut,
  ChevronRight,
  History,
  ShieldCheck
} from 'lucide-react-native';

export const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const renderGuestHeader = () => (
    <View style={styles.guestHeader}>
      <View style={styles.logoContainer}>
        <Sparkles color={COLORS.primary} size={24} />
        <Text style={styles.logoText}>UniBot</Text>
      </View>
    </View>
  );
  const renderGuest = () => (
    <View style={styles.guestContainer}>
      <View style={styles.guestIcon}>
        <User color={COLORS.textMuted} size={40} />
      </View>
      <Text style={styles.guestTitle}>Khám phá thêm tính năng</Text>
      <Text style={styles.guestSubtitle}> Đăng nhập để lưu lịch sử tư vấn và nhận gợi ý cá nhân hóa.</Text>
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.loginButtonText}>Đăng nhập / Đăng ký</Text>
      </TouchableOpacity>
    </View>
  );

  const renderMenuItem = (
    icon: React.ReactNode,
    label: string,
    onPress?: () => void,
    showChevron = true,
    isDanger = false
  ) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuIconBox}>
        {icon}
      </View>
      <Text style={[styles.menuLabel, isDanger && { color: COLORS.risk }]}>{label}</Text>
      {showChevron && <ChevronRight color={COLORS.textMuted} size={18} />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {renderGuestHeader()}
        {isAuthenticated ? (
          <View style={styles.profileHeader}>
            <View style={styles.avatarLarge}>
              <Text style={styles.avatarInitial}>A</Text>
            </View>
            <Text style={styles.userName}>{user?.name}</Text>
            <View style={styles.userBadge}>
              <ShieldCheck color={COLORS.white} size={12} />
              <Text style={styles.userBadgeText}>Sinh viên</Text>
            </View>
          </View>
        ) : renderGuest()}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tài khoản</Text>
          <View style={styles.menuCard}>
            {renderMenuItem(<History size={20} color={COLORS.primary} />, 'Lịch sử tư vấn')}
            {renderMenuItem(<Bell size={20} color={COLORS.primary} />, 'Thông báo')}
            {renderMenuItem(<Lock size={20} color={COLORS.primary} />, 'Bảo mật')}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hỗ trợ</Text>
          <View style={styles.menuCard}>
            {renderMenuItem(<HelpCircle size={20} color={COLORS.textSecondary} />, 'Trung tâm trợ giúp')}
            {renderMenuItem(<User size={20} color={COLORS.textSecondary} />, 'Về UniBot AI')}
          </View>
        </View>

        {isAuthenticated && (
          <View style={styles.section}>
            <TouchableOpacity style={styles.logoutButton} onPress={logout}>
              <LogOut color={COLORS.risk} size={20} />
              <Text style={styles.logoutText}>Đăng xuất</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={styles.versionText}>Phiên bản 1.0.0 (Demo UI)</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  guestHeader: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
  },

  profileHeader: {
    alignItems: 'center',
    padding: SPACING.xxxl,
    backgroundColor: COLORS.white,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
    ...SHADOWS.md,
  },
  avatarInitial: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.white,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  userBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  userBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.white,
    marginLeft: 4,
  },
  guestContainer: {
    padding: SPACING.xxxl,
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  guestIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  guestTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  guestSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    paddingHorizontal: SPACING.xl,
  },
  loginButton: {
    marginTop: SPACING.xl,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  loginButtonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 15,
  },
  section: {
    marginTop: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    marginLeft: 4,
  },
  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  menuIconBox: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.xxl,
  },
  logoutText: {
    marginLeft: SPACING.sm,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.risk,
  },
  versionText: {
    textAlign: 'center',
    marginVertical: SPACING.xl,
    fontSize: 12,
    color: COLORS.textMuted,
  },
});
