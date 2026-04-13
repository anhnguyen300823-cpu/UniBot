import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Dimensions 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS } from '../../constants/spacing';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { AlertCircle, BarChart3, Info, BookOpen, GraduationCap } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export const RecommendationDetail: React.FC<{ navigation: any, route: any }> = ({ navigation, route }) => {
  const { university } = route.params || {};

  if (!university) return null;

  const renderChartPlaceholder = () => (
    <View style={styles.chartContainer}>
      <Text style={styles.chartTitle}>Biểu đồ so sánh điểm chuẩn 3 năm</Text>
      <View style={styles.chartBars}>
        {[
          { year: '2023', val: 26.5 },
          { year: '2024', val: 27.5 },
          { year: '2025', val: 28.5 },
        ].map((item, idx) => (
          <View key={idx} style={styles.barItem}>
            <View style={[styles.bar, { height: (item.val / 30) * 150 }]} />
            <Text style={styles.barLabel}>{item.year}</Text>
            <Text style={styles.barValue}>{item.val}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.uniName}>{university.name}</Text>
          <View style={styles.badgeRow}>
            <Badge label={university.major} variant="neutral" style={{ marginRight: 8 }} />
            <Badge 
              label={university.safetyLevel === 'match' ? 'Phù hợp' : university.safetyLevel === 'safe' ? 'An toàn' : 'Rủi ro'} 
              variant={university.safetyLevel} 
            />
          </View>
        </View>

        <Card style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <AlertCircle color={COLORS.primary} size={20} />
            <Text style={styles.insightTitle}>Phân tích của AI</Text>
          </View>
          <Text style={styles.insightText}>
            Dựa trên điểm số {university.userScore} của bạn, bạn có khả năng 
            {university.safetyLevel === 'match' ? ' vừa đủ' : university.safetyLevel === 'safe' ? ' rất cao' : ' thấp'} 
            để trúng tuyển vào ngành {university.major}. 
            Điểm chuẩn của ngành này có xu hướng tăng nhẹ 0.5 - 1.0 điểm mỗi năm.
          </Text>
        </Card>

        {renderChartPlaceholder()}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Thông tin chi tiết</Text>
          
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <View style={styles.infoIconBox}>
                <BookOpen size={20} color={COLORS.primary} />
              </View>
              <View>
                <Text style={styles.infoLabel}>Tổ hợp xét tuyển</Text>
                <Text style={styles.infoValue}>{university.subjectGroup}</Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <View style={styles.infoIconBox}>
                <GraduationCap size={20} color={COLORS.primary} />
              </View>
              <View>
                <Text style={styles.infoLabel}>Học phí tham khảo</Text>
                <Text style={styles.infoValue}>{university.tuition}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lời khuyên</Text>
          <View style={styles.tipBox}>
            <Info size={18} color={COLORS.textSecondary} />
            <Text style={styles.tipText}>
              Bạn nên cân nhắc đăng ký nguyện vọng này ở vị trí số 1 hoặc 2 để tối ưu hóa cơ hội.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button 
          title="Thêm vào danh sách so sánh" 
          variant="outline" 
          onPress={() => {}} 
          style={{ marginBottom: 12 }}
        />
        <Button 
          title="Liên hệ tư vấn viên" 
          onPress={() => navigation.navigate('Chat')} 
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  header: {
    marginBottom: SPACING.xl,
  },
  uniName: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 32,
    marginBottom: SPACING.md,
  },
  badgeRow: {
    flexDirection: 'row',
  },
  insightCard: {
    backgroundColor: '#EEF2FF',
    borderColor: '#E0E7FF',
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 8,
  },
  insightText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  chartContainer: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.xl,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xl,
  },
  chartBars: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 200,
    paddingBottom: 40,
  },
  barItem: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  bar: {
    width: 40,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    opacity: 0.8,
  },
  barLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 8,
    position: 'absolute',
    bottom: -25,
  },
  barValue: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  infoRow: {
    gap: SPACING.lg,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: COLORS.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  infoLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  tipBox: {
    flexDirection: 'row',
    padding: SPACING.md,
    backgroundColor: COLORS.borderLight,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
    marginLeft: 10,
    lineHeight: 18,
  },
  footer: {
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
});
