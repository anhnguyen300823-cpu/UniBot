import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image, 
  ActivityIndicator,
  Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Scan, Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';
import { Button } from '../../components/ui/Button';
import { useOCRStore } from './ocrStore';

export const UploadScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { status, uploadAndProcess, reset } = useOCRStore();

  const renderIdle = () => (
    <View style={styles.centerContent}>
      <View style={styles.uploadBox}>
        <View style={styles.iconCircle}>
          <Upload color={COLORS.primary} size={32} />
        </View>
        <Text style={styles.uploadTitle}>Tải lên bảng điểm của bạn</Text>
        <Text style={styles.uploadSubtitle}>
          Hỗ trợ ảnh chụp hoặc file PDF (Học bạ, bảng điểm HK)
        </Text>
        
        <View style={styles.buttonGroup}>
          <Button 
            title="Chọn từ thư viện" 
            onPress={uploadAndProcess} 
            style={styles.fullWidth}
            icon={<FileText color={COLORS.white} size={20} />}
          />
          <TouchableOpacity style={styles.cameraButton}>
            <Scan color={COLORS.primary} size={24} />
            <Text style={styles.cameraText}>Chụp ảnh trực tiếp</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.tipsSection}>
        <Text style={styles.tipsTitle}>Mẹo nhỏ:</Text>
        <View style={styles.tipItem}>
          <CheckCircle color={COLORS.safe} size={16} />
          <Text style={styles.tipText}>Ảnh chụp rõ nét, không bị lóa sáng</Text>
        </View>
        <View style={styles.tipItem}>
          <CheckCircle color={COLORS.safe} size={16} />
          <Text style={styles.tipText}>Đầy đủ 3 môn xét tuyển và tên ngành</Text>
        </View>
      </View>
    </View>
  );

  const renderProcessingModal = () => (
    <Modal visible={status === 'uploading' || status === 'processing'} transparent={true} animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.modalTitle}>
            {status === 'uploading' ? 'Đang tải lên...' : 'AI đang phân tích bảng điểm...'}
          </Text>
          <Text style={styles.modalSubtitle}>Vui lòng đợi trong giây lát</Text>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {renderIdle()}
      {renderProcessingModal()}
      
      {status === 'success' && (
        <View style={styles.successFooter}>
          <Button 
            title="Xem kết quả" 
            onPress={() => {
              navigation.navigate('OCRResult');
              setTimeout(reset, 500);
            }} 
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContent: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
  },
  uploadBox: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xxl,
    alignItems: 'center',
    ...SHADOWS.md,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  uploadTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  uploadSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.xxl,
  },
  buttonGroup: {
    width: '100%',
    gap: SPACING.md,
  },
  fullWidth: {
    width: '100%',
  },
  cameraButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
  },
  cameraText: {
    marginLeft: SPACING.sm,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
  },
  tipsSection: {
    marginTop: SPACING.xxxl,
    paddingHorizontal: SPACING.md,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  tipText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  modalContent: {
    backgroundColor: COLORS.white,
    padding: SPACING.xxl,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    width: '100%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: SPACING.lg,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  successFooter: {
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
});
