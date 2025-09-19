import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../App';

type IntroScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Intro'>;

const {width} = Dimensions.get('window');

const IntroScreen = () => {
  const navigation = useNavigation<IntroScreenNavigationProp>();

  const startTest = () => {
    navigation.navigate('FitnessTest');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#1a1a2e', '#16213e', '#0f3460']}
        style={styles.gradient}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Eligibility Test</Text>
            <Text style={styles.subtitle}>Athletes Only</Text>
          </View>

          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <Text style={styles.iconText}>🏃‍♂️</Text>
            </View>
          </View>

          <View style={styles.messageContainer}>
            <Text style={styles.message}>
              Complete your primary fitness test to unlock the app.
            </Text>
            <Text style={styles.description}>
              This camera-based assessment will evaluate your athletic capabilities
              through guided movements and exercises.
            </Text>
          </View>

          <View style={styles.requirementsContainer}>
            <Text style={styles.requirementsTitle}>Test Requirements:</Text>
            <View style={styles.requirement}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.requirementText}>Adequate lighting</Text>
            </View>
            <View style={styles.requirement}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.requirementText}>3x3 meter space</Text>
            </View>
            <View style={styles.requirement}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.requirementText}>Camera permissions</Text>
            </View>
            <View style={styles.requirement}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.requirementText}>Athletic wear recommended</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.startButton} onPress={startTest}>
            <LinearGradient
              colors={['#00d4ff', '#0099cc']}
              style={styles.buttonGradient}>
              <Text style={styles.buttonText}>Start Fitness Test</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#00d4ff',
    fontWeight: '600',
  },
  iconContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(0, 212, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#00d4ff',
  },
  iconText: {
    fontSize: 50,
  },
  messageContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  message: {
    fontSize: 22,
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 16,
    lineHeight: 28,
  },
  description: {
    fontSize: 16,
    color: '#bbb',
    textAlign: 'center',
    lineHeight: 22,
  },
  requirementsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 212, 255, 0.3)',
  },
  requirementsTitle: {
    fontSize: 18,
    color: '#00d4ff',
    fontWeight: '600',
    marginBottom: 12,
  },
  requirement: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  bullet: {
    color: '#00d4ff',
    fontSize: 16,
    marginRight: 12,
  },
  requirementText: {
    color: '#fff',
    fontSize: 16,
  },
  startButton: {
    marginTop: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#00d4ff',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default IntroScreen;