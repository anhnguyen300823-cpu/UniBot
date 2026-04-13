import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS } from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/spacing';
import { Button } from '../../components/ui/Button';
import { X, Check } from 'lucide-react-native';

interface FilterSheetProps {
  visible: boolean;
  onClose: () => void;
  activeFilters: string[];
  onToggle: (filter: string) => void;
}

const YEARS = ['2024', '2025', '2026'];
const SCHOOL_TYPES = ['Công lập', 'Tư thục'];
const CITIES = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ'];

export const FilterSheet: React.FC<FilterSheetProps> = ({
  visible,
  onClose,
  activeFilters,
  onToggle
}) => {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.flexOne} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Bộ lọc tìm kiếm</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X color={COLORS.textMuted} size={24} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scroll}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Năm tuyển sinh</Text>
              <View style={styles.chipGrid}>
                {YEARS.map(year => {
                  const isActive = activeFilters.includes(year);
                  return (
                    <TouchableOpacity
                      key={year}
                      style={[styles.chip, isActive && styles.activeChip]}
                      onPress={() => onToggle(year)}
                    >
                      <Text style={[styles.chipText, isActive && styles.activeChipText]}>{year}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Loại trường</Text>
              <View style={styles.chipGrid}>
                {SCHOOL_TYPES.map(type => {
                  const isActive = activeFilters.includes(type);
                  return (
                    <TouchableOpacity
                      key={type}
                      style={[styles.chip, isActive && styles.activeChip]}
                      onPress={() => onToggle(type)}
                    >
                      <Text style={[styles.chipText, isActive && styles.activeChipText]}>{type}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Thành phố</Text>
              <View style={styles.chipGrid}>
                {CITIES.map(city => {
                  const isActive = activeFilters.includes(city);
                  return (
                    <TouchableOpacity
                      key={city}
                      style={[styles.chip, isActive && styles.activeChip]}
                      onPress={() => onToggle(city)}
                    >
                      <Text style={[styles.chipText, isActive && styles.activeChipText]}>{city}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

          </ScrollView>

          <View style={styles.footer}>
            <Button title="Áp dụng" onPress={onClose} />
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
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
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
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  activeChipText: {
    color: COLORS.white,
  },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
});
