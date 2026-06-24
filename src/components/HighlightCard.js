import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
const HighlightCard = ({ onPress }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Start here · Your first 3 minutes</Text>

      <Text style={styles.subtitle}>
        A simple activity to begin your Garbhsanskar journey today.
      </Text>

      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>Start Activity</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HighlightCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginTop: 24,
    elevation: 3,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },

  subtitle: {
    marginTop: 8,
    color: COLORS.subtitle,
    lineHeight: 22,
  },

  button: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
});
