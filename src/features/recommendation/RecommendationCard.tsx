import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { COLORS } from '../../constants/colors';
import { SPACING, SHADOWS } from '../../constants/spacing';
import { University } from '../../mock/data';
import { MapPin, Star } from 'lucide-react-native';

interface RecommendationCardProps {
  university: University;
  onPress: () => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ university, onPress }) => {

  // 👉 lấy 2 ngành đầu tiên để hiển thị
  const displayMajors = university.majors.slice(0, 2);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.cardWrapper}>
      <View style={styles.card}>

        {/* Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: university.img
            }}
            style={styles.image}
          />

          {/* Top badge */}
          {university.isTop && (
            <View style={styles.topBadge}>
              <Text style={styles.topBadgeText}>Top</Text>
            </View>
          )}
        </View>

        {/* Content */}
        <View style={styles.contentContainer}>

          {/* Name */}
          <Text style={styles.name} numberOfLines={2}>
            {university.name}
          </Text>

          {/* Info */}
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <MapPin size={14} color="#4B5563" />
              <Text style={styles.infoText}>{university.city}</Text>
            </View>
          </View>
          <View style={styles.tagsRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{university.type}</Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{university.shortName}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.button} onPress={onPress}>
            <Text style={styles.buttonText}>Xem chi tiết</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    marginBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24, // Matches the smooth rounded look from the design
    ...SHADOWS.md,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15,
  },
  imageContainer: {
    height: 180,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  topBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  topBadgeText: {
    color: '#343B80',
    fontWeight: '700',
    fontSize: 13,
  },
  contentContainer: {
    padding: SPACING.lg,
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2E3192', // Dark purple/blue title
    marginBottom: SPACING.sm,
    lineHeight: 26,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '500',
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  tag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 13,
    color: '#1F2937',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#EEF2FF',
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '700',
  },
});
