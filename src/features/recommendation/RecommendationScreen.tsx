import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ScrollView,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/colors';
import { SPACING, SHADOWS } from '../../constants/spacing';
import { RecommendationCard } from './RecommendationCard';
import { UNIVERSITIES, University } from '../../mock/data';
import { Skeleton } from '../../components/ui/Skeleton';
import { Search, Filter, Sparkles } from 'lucide-react-native';
import { useAuthStore } from '../auth/authStore';

type TabType = 'safe' | 'match' | 'risk';

export const RecommendationScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { isAuthenticated } = useAuthStore();
  const [activeTab, setActiveTab] = useState<TabType>('match');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<University[]>([]);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = () => {
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      // Temporary fix since safetyLevel was removed from data schema
      const filtered = UNIVERSITIES;
      setData(filtered);
      setLoading(false);
    }, 1000);
  };

  const renderTab = (id: TabType, label: string) => {
    const isActive = activeTab === id;
    return (
      <TouchableOpacity
        style={[styles.tab, isActive && styles.activeTab]}
        onPress={() => setActiveTab(id)}
      >
        <Text style={[styles.tabText, isActive && styles.activeTabText]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderSkeletons = () => (
    <View style={styles.listContainer}>
      {[1, 2, 3].map((i) => (
        <View key={i} style={styles.skeletonCard}>
          <Skeleton height={20} width="70%" style={{ marginBottom: 12 }} />
          <Skeleton height={14} width="40%" style={{ marginBottom: 20 }} />
          <Skeleton height={60} borderRadius={12} style={{ marginBottom: 12 }} />
          <Skeleton height={12} width="100%" />
        </View>
      ))}
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>Chưa tìm thấy trường phù hợp</Text>
      <Text style={styles.emptySubtitle}>
        Hãy thử cập nhật lại điểm số hoặc thay đổi nguyện vọng của bạn.
      </Text>
    </View>
  );

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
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
        <ScrollView contentContainerStyle={styles.guestScrollContent}>
          <View style={styles.guestCard}>
            <Text style={styles.guestCardTitle}>
              Đăng nhập để xem đề xuất phù hợp với bạn
            </Text>
            <Text style={styles.guestCardSubtitle}>
              Khám phá lộ trình học tập được thiết kế riêng cho năng lực và sở thích của bạn với sự hỗ trợ từ AI Advisor.
            </Text>
            <TouchableOpacity style={styles.guestLoginButton} onPress={() => navigation.navigate('Login')}>
              <Text style={styles.guestLoginButtonText}>Đăng nhập ngay</Text>
            </TouchableOpacity>


          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Gợi ý cho bạn</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Filter color={COLORS.textPrimary} size={20} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabBar}>
        {renderTab('safe', 'An toàn')}
        {renderTab('match', 'Phù hợp')}
        {renderTab('risk', 'Rủi ro')}
      </View>

      {loading ? (
        renderSkeletons()
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <RecommendationCard
              university={item}
              onPress={() => navigation.navigate('RecommendationDetail', { university: item })}
            />
          )}
          ListEmptyComponent={renderEmpty}
          refreshControl={
            <RefreshControl refreshing={false} onRefresh={loadData} colors={[COLORS.primary]} />
          }
        />
      )}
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
    color: '#3F51B5', // Use classic indigo to match image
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
  guestScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
    paddingBottom: SPACING.xxxl * 2,
  },
  guestCard: {
    backgroundColor: '#3F51B5',
    borderRadius: 24,
    padding: SPACING.xl,
    paddingTop: SPACING.xl * 1.5,
    alignItems: 'center',
    ...SHADOWS.lg,
    elevation: 15,
    shadowColor: '#3F51B5',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
  },
  guestCardTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: SPACING.md,
    lineHeight: 32,
  },
  guestCardSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: SPACING.xl,
    lineHeight: 24,
    paddingHorizontal: SPACING.sm,
  },
  guestLoginButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: SPACING.xl * 2,
    borderRadius: 30,
    marginBottom: SPACING.xl,
    minWidth: 180,
    alignItems: 'center',
    ...SHADOWS.md,
  },
  guestLoginButtonText: {
    color: '#3F51B5',
    fontSize: 16,
    fontWeight: '700',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  tab: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  activeTabText: {
    color: COLORS.white,
  },
  listContent: {
    padding: SPACING.lg,
  },
  listContainer: {
    padding: SPACING.lg,
  },
  skeletonCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 16,
    marginBottom: SPACING.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xxxl,
    marginTop: 100,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
    lineHeight: 20,
  },
});
