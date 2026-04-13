import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView, Dimensions, Platform } from 'react-native';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';
import { Button } from '../ui/Button';
import { X, Sparkles, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react-native';

const { height } = Dimensions.get('window');

interface AIDetailSheetProps {
  visible: boolean;
  onClose: () => void;
  data: any;
}

export const AIDetailSheet: React.FC<AIDetailSheetProps> = ({ visible, onClose, data }) => {
  return (
    <Modal visible={!!visible} transparent={true} animationType="slide">
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.flexOne} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Sparkles color={COLORS.primary} size={20} />
              <Text style={styles.title}>Phân tích chuyên sâu AI</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X color={COLORS.textMuted} size={24} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Cơ hội trúng tuyển</Text>
              <View style={styles.scoreCompare}>
                <View style={styles.scoreItem}>
                  <Text style={styles.scoreLabel}>Điểm chuẩn dự kiến</Text>
                  <Text style={styles.scoreVal}>{data?.lastYearScore || 28.5}</Text>
                </View>
                <View style={[styles.scoreItem, styles.scoreItemActive]}>
                  <Text style={[styles.scoreLabel, { color: COLORS.white }]}>Điểm của bạn</Text>
                  <Text style={[styles.scoreVal, { color: COLORS.white }]}>{data?.userScore || 28.0}</Text>
                </View>
              </View>
            </View>

            <View style={styles.insightBox}>
              <TrendingUp color={COLORS.primary} size={20} />
              <Text style={styles.insightText}>
                Ngành này có tỉ lệ cạnh tranh tăng 15% so với năm ngoái. Tuy nhiên, điểm của bạn nằm trong phân khúc an toàn.
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Các tiêu chí phụ</Text>
              <View style={styles.criteriaList}>
                <View style={styles.criteriaItem}>
                  <CheckCircle color={COLORS.safe} size={18} />
                  <Text style={styles.criteriaText}>Đạt ngưỡng điểm sàn 2026</Text>
                </View>
                <View style={styles.criteriaItem}>
                  <CheckCircle color={COLORS.safe} size={18} />
                  <Text style={styles.criteriaText}>Ưu tiên chứng chỉ ngoại ngữ (IELTS {'>'} 6.0)</Text>
                </View>
                <View style={styles.criteriaItem}>
                  <AlertCircle color={COLORS.match} size={18} />
                  <Text style={styles.criteriaText}>Cân nhắc học phí tăng lộ trình 10%</Text>
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Button title="Lưu vào danh sách quan tâm" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  flexOne: {
    flex: 1,
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    height: height * 0.75,
    paddingTop: 8,
    ...SHADOWS.lg,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginLeft: 8,
  },
  closeBtn: {
    padding: 4,
  },
  scroll: {
    padding: SPACING.lg,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  scoreCompare: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  scoreItem: {
    flex: 1,
    padding: SPACING.md,
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
  },
  scoreItemActive: {
    backgroundColor: COLORS.primary,
  },
  scoreLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  scoreVal: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  insightBox: {
    flexDirection: 'row',
    padding: SPACING.lg,
    backgroundColor: '#EEF2FF',
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: '#E0E7FF',
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: 12,
    lineHeight: 20,
  },
  criteriaList: {
    gap: SPACING.sm,
  },
  criteriaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  criteriaText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '500',
    marginLeft: 10,
  },
  footer: {
    padding: SPACING.lg,
    paddingBottom: Platform.OS === 'ios' ? 34 : SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
});
