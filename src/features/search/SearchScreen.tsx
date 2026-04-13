import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,

  TouchableOpacity,
  ScrollView,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';
import { Search, Sparkles, Filter } from 'lucide-react-native';
import { RecommendationCard } from '../recommendation/RecommendationCard';
import { UNIVERSITIES } from '../../mock/data';
import { FilterSheet } from './FilterSheet';
import { EmptySearchState } from './EmptySearchState';
import { Skeleton } from '../../components/ui/Skeleton';

export const SearchScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [filterVisible, setFilterVisible] = useState(false);

  const toggleFilter = (filter: string) => {
    if (activeFilters.includes(filter)) {
      setActiveFilters(activeFilters.filter(f => f !== filter));
    } else {
      setActiveFilters([...activeFilters, filter]);
    }
  };

  const filteredData = UNIVERSITIES.filter(u =>
    u.name.toLowerCase().includes(submittedQuery.toLowerCase()) ||
    u.majors.some(major => major.name.toLowerCase().includes(submittedQuery.toLowerCase()))
  );

  const handleSearch = () => {
    setSubmittedQuery(searchQuery);
  };

  const isTyping = searchQuery !== submittedQuery && searchQuery.trim() !== '';

  const renderSkeletons = () => (
    <View style={styles.skeletonContainer}>
      {[1, 2].map((i) => (
        <View key={i} style={styles.skeletonCard}>
          <View style={styles.skeletonImageContainer}>
            <Skeleton height={180} borderRadius={0} />
          </View>
          <View style={styles.skeletonContent}>
            <Skeleton height={26} width="70%" style={{ marginBottom: 12 }} />
            <Skeleton height={16} width="40%" style={{ marginBottom: 16 }} />
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 20 }}>
              <Skeleton height={28} width="30%" borderRadius={12} />
              <Skeleton height={28} width="30%" borderRadius={12} />
            </View>
            <Skeleton height={48} borderRadius={24} width="100%" />
          </View>
        </View>
      ))}
    </View>
  );

  const header = useMemo(() => {
    return (
      <View>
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
        {/* Hero Text */}
        <View style={styles.heroTextContainer}>
          <Text style={styles.heroTitle}>
            <Text style={styles.heroTitleDark}>Tìm kiếm </Text>
            <Text style={styles.heroTitlePrimary}>Học vấn</Text>
          </Text>

          <Text style={styles.heroSubtitle}>
            Khám phá các trường đại học và chuyên ngành phù hợp với hồ sơ của bạn...
          </Text>
        </View>

        {/* Search Section */}
        <View style={styles.searchSectionRow}>
          {/* Search Card */}
          <View style={[styles.searchCard, { flex: 1 }]}>
            <View style={styles.searchInputContainer}>
              <Search color="#9CA3AF" size={20} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Tìm kiếm trường, ngành học ..."
                placeholderTextColor="#9CA3AF"
                value={searchQuery}
                onChangeText={setSearchQuery}
                onSubmitEditing={handleSearch}
              />
              <TouchableOpacity
                style={styles.filterButton}
                onPress={() => setFilterVisible(true)}
              >
                <Filter color={COLORS.primary} size={20} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
              <Text style={styles.searchButtonText}>Tìm kiếm ngay</Text>
            </TouchableOpacity>
          </View>
        </View>

        {!isTyping && submittedQuery !== '' && (
          <Text style={styles.resultsCount}>
            Tìm thấy {filteredData.length} kết quả
          </Text>
        )}
      </View>
    );
  }, [searchQuery, activeFilters, submittedQuery, filteredData.length, isTyping]);

  return (
    <SafeAreaView style={[styles.container, styles.topContainer]} edges={['top']}>
      <FlatList
        data={isTyping ? [] : (submittedQuery === '' ? [] : filteredData)}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: SPACING.xl * 3 }}
        renderItem={({ item }) => (
          <RecommendationCard
            university={item}
            onPress={() =>
              navigation.navigate('RecommendationDetail', { university: item })
            }
          />
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={() => {
          if (isTyping) {
            return renderSkeletons();
          }
          if (submittedQuery === '') {
            return <EmptySearchState />;
          }
          return (
            <View style={{ alignItems: 'center', justifyContent: 'center', padding: SPACING.xl, marginTop: SPACING.xl }}>
              <Text style={{ color: COLORS.textMuted, fontSize: 15 }}>Không tìm thấy kết quả nào phù hợp.</Text>
            </View>
          );
        }}
        keyboardShouldPersistTaps="handled"
      />

      <FilterSheet
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        activeFilters={activeFilters}
        onToggle={toggleFilter}
      />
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

  // Skeleton Styles
  skeletonContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  skeletonCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    marginBottom: SPACING.xl,
    overflow: 'hidden',
    ...SHADOWS.md,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15,
  },
  skeletonImageContainer: {
    height: 180,
    width: '100%',
  },
  skeletonContent: {
    padding: SPACING.lg,
  },

  topContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },

  // Brand Header
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xl,
    gap: 4,
  },
  brandText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
  },

  // Hero Text
  heroTextContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.md,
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
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  heroTitleDark: {
    color: '#1F2937',
  },
  heroTitlePrimary: {
    color: COLORS.primary,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
  },

  // Search Card & Filter Row
  searchSectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  searchCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 36,
    ...SHADOWS.md,
    elevation: 8,
    shadowColor: '#4F46E5',
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
  filterButton: {
    backgroundColor: COLORS.white,
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.md,
    elevation: 8,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6', // light gray/purple background
    borderRadius: 24,
    paddingHorizontal: SPACING.lg,
    paddingVertical: Platform.OS === 'ios' ? 14 : 6,
    marginBottom: SPACING.sm,
  },
  searchIcon: {
    marginTop: Platform.OS === 'ios' ? 2 : 12,
    marginRight: SPACING.xs,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
    lineHeight: 20,
    minHeight: 40,
    textAlignVertical: 'top',
  },
  searchButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
  },
  searchButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },

  // Filter Section
  filterSection: {
    marginBottom: SPACING.md,
    marginHorizontal: -SPACING.lg, // negate padding to let chips stretch to edge
  },
  filterScroll: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  chip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  activeChipText: {
    color: COLORS.white,
  },
  resultsCount: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginBottom: SPACING.md,
  },
});
