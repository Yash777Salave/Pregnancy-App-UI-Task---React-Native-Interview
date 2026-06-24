import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DayCard from '../components/DayCard';
import HighlightCard from '../components/HighlightCard';
import GuidanceCard from '../components/GuidenceCard';
import ActivityCard from '../components/ActivityCard';
import COLORS from '../constants/colors';
import { getActivityData } from '../services/api';

const TrialDashboard = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await getActivityData();

      // console.log('SCREEN RESPONSE =>', JSON.stringify(response));

      if (response && response.status === true && response.activities) {
        setActivities(response.activities);
      } else {
        setActivities([]);
        setError(response?.message || 'No activities found');
      }
    } catch (err) {
      console.log(err);

      setActivities([]);
      setError('Failed to load activities');
    } finally {
      setLoading(false);
    }
  };
  const handleStartActivity = () => {
    Alert.alert('Success', 'Activity Started');
  };

  const renderActivities = () => {
    if (loading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.message}>Loading activities...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      );
    }

    if (activities.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.message}>No activities available</Text>
        </View>
      );
    }

    return activities.map(item => (
      <ActivityCard
        key={item.id}
        item={item}
        selected={selectedId === item.id}
        onPress={() => setSelectedId(item.id)}
      />
    ));
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Your 3-day trial has started</Text>

        <Text style={styles.subtitle}>
          Complete today's activity and come back tomorrow for the next step.
        </Text>

        <View style={styles.dayContainer}>
          <DayCard day="Day 1" status="Active" active />

          <DayCard day="Day 2" status="Locked" />

          <DayCard day="Day 3" status="Locked" />
        </View>

        <HighlightCard onPress={handleStartActivity} />

        <Text style={styles.sectionTitle}>Live Guidance</Text>

        <GuidanceCard title="Pregnancy Yoga" subtitle="Live class · Day 2" />

        <GuidanceCard
          title="Expert Lecture"
          subtitle="Guidance session · Day 3"
        />

        <Text style={styles.sectionTitle}>Today's Activities</Text>
        {renderActivities()}
      </ScrollView>
    </SafeAreaView>
  );
};

export default TrialDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
    // paddingTop: 50,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
  },

  subtitle: {
    marginTop: 8,
    color: COLORS.subText,
    lineHeight: 22,
  },

  dayContainer: {
    flexDirection: 'row',
    marginTop: 24,
    justifyContent: 'space-between',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 28,
    marginBottom: 12,
    color: COLORS.text,
  },

  centerContainer: {
    alignItems: 'center',
    paddingVertical: 25,
  },

  message: {
    marginTop: 10,
    color: COLORS.subtitle,
  },

  errorText: {
    color: 'red',
    fontWeight: '600',
  },
});
