import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
const DayCard = ({ day, status, active }) => {
  return (
    <View style={[styles.card, active && styles.activeCard]}>
      <Text style={styles.icon}>{active ? '🟢' : '🔒'}</Text>

      <Text style={styles.day}>{day}</Text>

      <Text style={styles.status}>{status}</Text>
    </View>
  );
};

export default DayCard;

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    elevation: 3,
  },

  activeCard: {
    backgroundColor: COLORS.primary,
  },

  icon: {
    fontSize: 20,
  },

  day: {
    fontWeight: '700',
    marginTop: 5,
  },

  status: {
    color: COLORS.subtitle,
    marginTop: 4,
  },
});
