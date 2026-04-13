import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS } from '../../constants/spacing';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useOCRStore } from './ocrStore';
import { AlertCircle, CheckCircle2 } from 'lucide-react-native';

export const OCRResultScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { result } = useOCRStore();
  
  // Local state for editing
  const [scores, setScores] = useState({
    math: result?.math?.toString() || '',
    physics: result?.physics?.toString() || '',
    chemistry: result?.chemistry?.toString() || '',
  });

  const total = (parseFloat(scores.math) || 0) + 
                (parseFloat(scores.physics) || 0) + 
                (parseFloat(scores.chemistry) || 0);

  const handleSave = () => {
    // In real app, save to global user state
    navigation.navigate('MainTabs', { screen: 'Recommendation' });
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.headerInfo}>
            <View style={styles.infoIcon}>
              <CheckCircle2 color={COLORS.safe} size={24} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Kiểm tra lại điểm số</Text>
              <Text style={styles.infoSubtitle}>
                AI đã tự động trích xuất điểm từ ảnh. Vui lòng xác nhận lại tính chính xác.
              </Text>
            </View>
          </View>

          <Card style={styles.formCard}>
            <Input 
              label="Điểm Toán" 
              value={scores.math} 
              onChangeText={(txt) => setScores({...scores, math: txt})}
              keyboardType="numeric"
              maxLength={4}
            />
            <Input 
              label="Điểm Vật lý" 
              value={scores.physics} 
              onChangeText={(txt) => setScores({...scores, physics: txt})}
              keyboardType="numeric"
              maxLength={4}
            />
            <Input 
              label="Điểm Hóa học" 
              value={scores.chemistry} 
              onChangeText={(txt) => setScores({...scores, chemistry: txt})}
              keyboardType="numeric"
              maxLength={4}
            />

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Tổng điểm xét tuyển</Text>
              <Text style={styles.totalValue}>{total.toFixed(2)}</Text>
            </View>
          </Card>

          <View style={styles.warningBox}>
            <AlertCircle color={COLORS.match} size={18} />
            <Text style={styles.warningText}>
              Lưu ý: Điểm này sẽ được dùng để gợi ý trường đại học phù hợp với bạn.
            </Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button title="Xác nhận và Tìm trường" onPress={handleSave} />
        </View>
      </KeyboardAvoidingView>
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
  headerInfo: {
    flexDirection: 'row',
    marginBottom: SPACING.xl,
    backgroundColor: '#ECFDF5',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: '#D1FAE5',
  },
  infoIcon: {
    marginTop: 2,
  },
  infoTextContainer: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.safe,
  },
  infoSubtitle: {
    fontSize: 13,
    color: '#065F46',
    marginTop: 2,
    lineHeight: 18,
  },
  formCard: {
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: SPACING.lg,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.primary,
  },
  warningBox: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.xs,
    marginTop: SPACING.sm,
  },
  warningText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
    lineHeight: 18,
  },
  footer: {
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
});
