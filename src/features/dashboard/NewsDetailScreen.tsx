import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { ChevronLeft, Share2, Bookmark, LogIn } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';
import { NEWS_DATA } from '../../mock/data';
import { useUIStore } from '../../hooks/useUIStore';

const { width } = Dimensions.get('window');

export const NewsDetailScreen: React.FC<{ navigation: any, route: any }> = ({ navigation, route }) => {
  const { id } = route.params;
  const item = NEWS_DATA.find((news) => news.id === id);
  const pushHideChatFab = useUIStore((s) => s.pushHideChatFab);
  const popHideChatFab = useUIStore((s) => s.popHideChatFab);
  const insets = useSafeAreaInsets();

  useFocusEffect(
    useCallback(() => {
      pushHideChatFab();
      return () => popHideChatFab();
    }, [])
  );

  if (!item) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <ChevronLeft color={COLORS.textPrimary} size={28} />
          </TouchableOpacity>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Không tìm thấy bài viết</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Cover Image */}
        <View style={styles.coverImageContainer}>
          <Image source={{ uri: item.imageUrl }} style={styles.coverImage} resizeMode="cover" />
          {/* Header over image */}
          <View style={[styles.headerOverlay, { paddingTop: Math.max(insets.top, SPACING.md) }]}>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
              <ChevronLeft color={COLORS.textPrimary} size={24} />
            </TouchableOpacity>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Login')}>
                <Share2 color={COLORS.textPrimary} size={20} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={styles.contentContainer}>
          <View style={[styles.newsBadge, { backgroundColor: item.categoryColor + '18' }]}>
            <Text style={[styles.newsBadgeText, { color: item.categoryColor }]}>
              {item.category}
            </Text>
          </View>

          <Text style={styles.title}>{item.title}</Text>

          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{item.date}</Text>
            <Text style={styles.metaDot}>·</Text>
            <Text style={styles.metaText}>{item.readTime}</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.summary}>{item.summary}</Text>

          <Text style={styles.bodyText}>
            Đây là nội dung chi tiết giả lập. Trong ứng dụng thực tế, phần này sẽ chứa toàn bộ bài báo được kết xuất dưới dạng văn bản có định dạng, thẻ HTML hoặc markdown. Việc cập nhật nội dung sẽ diễn ra trên nền tảng quản trị viên và được phản chiếu ngay lập tức trên hệ thống thiết bị người dùng.
          </Text>

          <Text style={styles.bodyText}>
            Thông tin chi tiết về {item.category.toLowerCase()} bao gồm số liệu thống kê, biểu đồ phân tích và hướng dẫn hữu ích được cung cấp trực tiếp đến tay người học thông qua hệ thống UniBot.
          </Text>

        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  coverImageContainer: {
    width: '100%',
    height: width * 0.8,
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  headerActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  header: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
  },
  backButton: {
    padding: SPACING.sm,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  contentContainer: {
    padding: SPACING.xl,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
  },
  newsBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: SPACING.md,
  },
  newsBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E1B4B',
    lineHeight: 34,
    marginBottom: SPACING.md,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  metaText: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  metaDot: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginHorizontal: SPACING.sm,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginBottom: SPACING.lg,
  },
  summary: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4B5563',
    lineHeight: 24,
    marginBottom: SPACING.xl,
    fontStyle: 'italic',
  },
  bodyText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 28,
    marginBottom: SPACING.lg,
  },
});
