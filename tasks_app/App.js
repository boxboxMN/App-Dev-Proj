import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AntDesign from '@expo/vector-icons/AntDesign';

const ActivityTracker = ({ iconSize = 50 }) => {
  const [isIconPressed, setIsIconPressed] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground
        source={require('./assets/profile.png')}
        style={styles.background}
      >
        <View style={styles.mainContainer}>
          <TouchableOpacity
            style={[styles.iconButton, isIconPressed && styles.iconButtonPressed]}
            onPressIn={() => setIsIconPressed(true)}
            onPressOut={() => setIsIconPressed(false)}
          >
            <AntDesign name="leftcircleo" size={35} color="black" />
          </TouchableOpacity>

          <View style={styles.cardContainer}>
            <View style={styles.card}>
              <Text style={styles.header}>Practices</Text>
              <Text style={styles.streakText}>Current streak</Text>
              <Text style={styles.streakValue}>16</Text>
              <Text style={styles.streakText}>Record streak</Text>
              <Text style={styles.streakValue}>29</Text>
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>See full results</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.activityContainer}>
            <Text style={styles.activityHeader}>Your recent activity</Text>
            <View style={styles.activity}>
              <Text>Meditation</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progress, { width: '70%' }]} />
              </View>
            </View>
            <View style={styles.activity}>
              <Text>Breathing exercises</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progress, { width: '50%' }]} />
              </View>
            </View>
          </View>
        </View>
        <StatusBar style="auto" />
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  background: {
    flex: 1, 
    marginTop: 37,
    paddingTop: 20,
  },
  mainContainer: {
    flex: 1,
    padding: 20,
    paddingTop: 360, 
  },
  iconButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
    padding: 10,
    borderRadius: 20,
  },
  iconButtonPressed: {
    borderWidth: 2,
    borderColor: '#5b1879',
    borderRadius: 50,
  },
  cardContainer: {
    marginBottom: 20, 
    padding: 10, 
  },
  card: {
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)', 
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 1,
      height: 15,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 1,
    width: '100%', 
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  streakText: {
    fontSize: 14,
    color: '#6B7280', 
  },
  streakValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#eb97af',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  activityContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)', 
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 5,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 1,
    width: '100%', 
  },
  activityHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  activity: {
    marginBottom: 15,
  },
  progressBar: {
    height: 10,
    width: '100%',
    backgroundColor: '#fff2fc', 
    borderRadius: 5,
  },
  progress: {
    height: '100%',
    backgroundColor: '#eb97af', 
    borderRadius: 5,
  },
});

export default ActivityTracker;
