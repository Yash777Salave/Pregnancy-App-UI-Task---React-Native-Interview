import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
const ActivityCard = ({ item, selected, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.card, selected && styles.selectedCard]}
      onPress={onPress}
    >
      <Text style={styles.title}>{item.title}</Text>

      <Text style={styles.info}>
        {item.category} • {item.duration}
      </Text>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>{item.status}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default ActivityCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
  },

  selectedCard: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: '#FFF2F5',
  },

  title: {
    fontWeight: '700',
    fontSize: 16,
  },

  info: {
    marginTop: 6,
    color: COLORS.subtitle,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 10,
  },

  badgeText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});
