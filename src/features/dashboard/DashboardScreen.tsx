import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../auth/authStore';
import {
  Scan,
  MessageSquare,
  History,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  ArrowRight
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'react-native';
import { NEWS_DATA } from '../../mock/data';

const { width } = Dimensions.get('window');

export const DashboardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { isAuthenticated, user } = useAuthStore();

  const renderGuestHeader = () => (
    <View style={styles.guestHeader}>
      <View style={styles.logoContainer}>
        <Sparkles color={COLORS.primary} size={24} />
        <Text style={styles.logoText}>UniBot</Text>
      </View>
      <TouchableOpacity
        style={styles.registerButton}
        onPress={() => navigation.navigate('Register')}
      >
        <Text style={styles.registerButtonText}>Đăng ký</Text>
      </TouchableOpacity>
    </View>
  );

  const renderGuestHero = () => (
    <View style={styles.heroContainer}>
      <View style={styles.heroBadge}>
        <ShieldCheck color={COLORS.primary} size={14} />
        <Text style={styles.heroBadgeText}>TƯ VẤN MIỄN PHÍ</Text>
      </View>

      <Text style={styles.heroTitle}>
        Kiến tạo tương lai{'\n'}
        <Text style={styles.heroTitleHighlight}>với trí tuệ AI</Text>
      </Text>

      <Text style={styles.heroDescription}>
        Người bạn đồng hành thông minh giúp bạn chinh phục mọi cánh cổng đại học mơ ước. Tư vấn chuyên sâu, lộ trình cá nhân hóa, tối ưu hồ sơ.
      </Text>

      <TouchableOpacity
        style={styles.heroCta}
        onPress={() => navigation.navigate('Chat')}
      >
        <LinearGradient
          colors={[COLORS.primary, '#6366F1']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.heroCtaGradient}
        >
          <Text style={styles.heroCtaText}>Khám phá ngay</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  const renderGreeting = () => (
    <View style={styles.header}>
      <View>
        <Text style={styles.greetingText}>
          {isAuthenticated ? `Chào ${user?.name},` : 'Chào bạn,'}
        </Text>
        <Text style={styles.subGreetingText}>
          Hôm nay bạn muốn tìm trường gì?
        </Text>
      </View>
      <TouchableOpacity style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarInitial}>{isAuthenticated ? 'A' : '?'}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  const renderProgressCard = () => (
    <Card style={styles.progressCard}>
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.progressGradient}
      >
        <View style={styles.progressContent}>
          <View>
            <Text style={styles.progressTitle}>Hoàn thiện hồ sơ</Text>
            <Text style={styles.progressSubtitle}>Tải bảng điểm để nhận tư vấn chính xác nhất</Text>
          </View>
          <Text style={styles.progressPercent}>45%</Text>
        </View>

        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: '45%' }]} />
        </View>

        <TouchableOpacity
          style={styles.progressAction}
          onPress={() => navigation.navigate('UploadOCR')}
        >
          <Text style={styles.progressActionText}>Cập nhật ngay</Text>
          <ChevronRight color={COLORS.white} size={16} />
        </TouchableOpacity>
      </LinearGradient>
    </Card>
  );

  const renderQuickActions = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Lối tắt</Text>
      <View style={styles.actionGrid}>
        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => navigation.navigate('UploadOCR')}
        >
          <View style={[styles.actionIcon, { backgroundColor: '#EEF2FF' }]}>
            <Scan color={COLORS.primary} size={24} />
          </View>
          <Text style={styles.actionLabel}>Quét bảng điểm</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => navigation.navigate('Chat')}
        >
          <View style={[styles.actionIcon, { backgroundColor: '#ECFDF5' }]}>
            <MessageSquare color={COLORS.safe} size={24} />
          </View>
          <Text style={styles.actionLabel}>Hỏi đáp AI</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => navigation.navigate('Recommendation')}
        >
          <View style={[styles.actionIcon, { backgroundColor: '#FFFBEB' }]}>
            <Sparkles color={COLORS.match} size={24} />
          </View>
          <Text style={styles.actionLabel}>Gợi ý trường</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionItem}>
          <View style={[styles.actionIcon, { backgroundColor: '#FEF2F2' }]}>
            <History color={COLORS.risk} size={24} />
          </View>
          <Text style={styles.actionLabel}>Lịch sử</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderNews = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Thông tin mới nhất</Text>
        <TouchableOpacity>
          <Text style={styles.viewAllText}>Tất cả</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.newsScroll}
      >
        {NEWS_DATA.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.newsCard} 
            activeOpacity={0.85}
            onPress={() => navigation.navigate('NewsDetail', { id: item.id })}
          >
            {/* Thumbnail */}
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.newsImage}
              resizeMode="cover"
            />
            {/* Category badge */}
            <View style={[styles.newsBadge, { backgroundColor: item.categoryColor + '18' }]}>
              <Text style={[styles.newsBadgeText, { color: item.categoryColor }]}>{item.category}</Text>
            </View>
            {/* Title */}
            <Text style={styles.newsTitle} numberOfLines={2}>{item.title}</Text>
            {/* Meta row */}
            <View style={styles.newsMeta}>
              <Text style={styles.newsDate}>{item.date}</Text>
              <Text style={styles.newsDot}>·</Text>
              <Text style={styles.newsReadTime}>{item.readTime}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {!isAuthenticated ? (
          <>
            {renderGuestHeader()}
            {renderGuestHero()}
          </>
        ) : (
          <>
            {renderGreeting()}
            <View style={styles.content}>
              {renderProgressCard()}
              {renderQuickActions()}
            </View>
          </>
        )}
        <View style={styles.content}>
          {renderNews()}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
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
  registerButton: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  registerButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  heroContainer: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xxl,
    alignItems: 'center',
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    marginBottom: SPACING.xl,
  },
  heroBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
    lineHeight: 44,
    marginBottom: SPACING.lg,
  },
  heroTitleHighlight: {
    color: COLORS.primary,
  },
  heroDescription: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
    marginBottom: SPACING.xxl,
  },
  heroCta: {
    width: '80%',
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    ...SHADOWS.md,
    marginBottom: 40,
  },
  heroCtaGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCtaText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  heroVisualContainer: {
    width: width - SPACING.xl * 2,
    aspectRatio: 1,
    borderRadius: 48,
    overflow: 'hidden',
    backgroundColor: '#1E293B',
    position: 'relative',
    marginBottom: SPACING.xxl,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    opacity: 0.8,
  },
  statsOverlay: {
    position: 'absolute',
    top: 24,
    left: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 12,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    ...SHADOWS.sm,
  },
  statsIconBox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0EA5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
  },
  statsValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  visualBottomLabel: {
    position: 'absolute',
    bottom: 24,
    width: '100%',
    alignItems: 'center',
  },
  visualLabelText: {
    color: '#FDE047',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
  },
  visualDivider: {
    height: 2,
    width: 100,
    backgroundColor: '#FDE047',
    marginVertical: 8,
  },
  visualSublabelText: {
    color: '#CBD5E1',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 3,
  },
  greetingText: {

    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  subGreetingText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  avatarContainer: {
    ...SHADOWS.sm,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  avatarInitial: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },
  progressCard: {
    padding: 0,
    marginBottom: SPACING.xl,
    overflow: 'hidden',
    borderWidth: 0,
  },
  progressGradient: {
    padding: SPACING.xl,
  },
  progressContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  progressSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
    maxWidth: '80%',
  },
  progressPercent: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.white,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    marginTop: SPACING.lg,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.white,
  },
  progressAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  progressActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.white,
    marginRight: 4,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionItem: {
    width: (width - SPACING.lg * 2 - SPACING.md) / 2,
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  viewAllText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  newsScroll: {
    paddingRight: SPACING.lg,
  },
  newsCard: {
    width: width * 0.68,
    marginRight: SPACING.md,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    overflow: 'hidden',
    ...SHADOWS.md,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 12,
  },
  newsImage: {
    width: '100%',
    height: 140,
  },
  newsBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: SPACING.md,
    marginHorizontal: SPACING.md,
  },
  newsBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  newsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    lineHeight: 21,
    paddingHorizontal: SPACING.md,
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  newsMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
    gap: 4,
  },
  newsDate: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  newsDot: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  newsReadTime: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
});
