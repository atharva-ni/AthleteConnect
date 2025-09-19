import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../App';

type ResultScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Result'
>;
type ResultScreenRouteProp = RouteProp<RootStackParamList, 'Result'>;

const {width} = Dimensions.get('window');

const ResultScreen = () => {
  const navigation = useNavigation<ResultScreenNavigationProp>();
  const route = useRoute<ResultScreenRouteProp>();
  
  const [retryDate, setRetryDate] = useState<string | null>(null);
  const [daysRemaining, setDaysRemaining] = useState<number>(0);
  
  const scaleAnim = new Animated.Value(0);
  const fadeAnim = new Animated.Value(0);

  // Get params with fallback for direct navigation
  const testResult = route.params?.testResult || 'fail';
  const score = route.params?.score || 0;

  useEffect(() => {
    handleTestResult();
    startAnimations();
  }, []);

  useEffect(() => {
    if (testResult === 'fail' && retryDate) {
      const interval = setInterval(() => {
        updateDaysRemaining();
      }, 1000 * 60 * 60); // Update every hour
      
      updateDaysRemaining();
      return () => clearInterval(interval);
    }
  }, [retryDate]);

  const startAnimations = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleTestResult = async () => {
    try {
      if (testResult === 'pass') {
        await AsyncStorage.setItem('eligibilityStatus', 'passed');
        await AsyncStorage.removeItem('lastFailedTest');
      } else {
        const now = new Date();
        const retryDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        await AsyncStorage.setItem('lastFailedTest', now.toISOString());
        setRetryDate(retryDate.toISOString());
      }
    } catch (error) {
      console.error('Error saving test result:', error);
    }
  };

  const updateDaysRemaining = () => {
    if (retryDate) {
      const now = new Date();
      const retry = new Date(retryDate);
      const timeDifference = retry.getTime() - now.getTime();
      const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));
      setDaysRemaining(Math.max(0, daysDifference));
    }
  };

  const navigateToHome = () => {
    navigation.replace('Home');
  };

  const retryTest = async () => {
    await AsyncStorage.removeItem('lastFailedTest');
    navigation.replace('Intro');
  };

  const canRetry = daysRemaining <= 0;

  const getResultIcon = () => {
    return testResult === 'pass' ? '✅' : '❌';
  };

  const getResultTitle = () => {
    return testResult === 'pass' ? 'Congratulations!' : 'Test Failed';
  };

  const getResultMessage = () => {
    if (testResult === 'pass') {
      return 'You have successfully passed the fitness test and unlocked the app!';
    }
    return 'Don\'t worry! Use this time to train and improve your fitness level.';
  };

  const getScoreColor = () => {
    if (score >= 80) return '#00d4aa';
    if (score >= 60) return '#ff9500';
    return '#ff3b30';
  };

  const getScoreGrade = () => {
    if (score >= 90) return 'A+';
    if (score >= 80) return 'A';
    if (score >= 70) return 'B';
    if (score >= 60) return 'C';
    return 'F';
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={testResult === 'pass' 
          ? ['#1a1a2e', '#16213e', '#0d4f3c'] 
          : ['#1a1a2e', '#16213e', '#4f0d0d']
        }
        style={styles.gradient}>
        
        <Animated.View 
          style={[
            styles.content,
            {
              transform: [{scale: scaleAnim}],
              opacity: fadeAnim,
            }
          ]}>
          
          <View style={styles.resultContainer}>
            <Text style={styles.resultIcon}>{getResultIcon()}</Text>
            <Text style={styles.resultTitle}>{getResultTitle()}</Text>
            <Text style={styles.resultMessage}>{getResultMessage()}</Text>
          </View>

          <View style={styles.scoreContainer}>
            <Text style={styles.scoreLabel}>Your Score</Text>
            <Text style={[styles.score, {color: getScoreColor()}]}>
              {score}/100
            </Text>
            <Text style={[styles.grade, {color: getScoreColor()}]}>
              Grade: {getScoreGrade()}
            </Text>
          </View>

          {testResult === 'pass' ? (
            <TouchableOpacity style={styles.successButton} onPress={navigateToHome}>
              <LinearGradient
                colors={['#00d4aa', '#00a385']}
                style={styles.buttonGradient}>
                <Text style={styles.buttonText}>Enter App</Text>
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <View style={styles.failureActions}>
              {!canRetry ? (
                <View style={styles.retryInfo}>
                  <Text style={styles.retryTitle}>Retry Available In:</Text>
                  <Text style={styles.retryCountdown}>
                    {daysRemaining} day{daysRemaining !== 1 ? 's' : ''}
                  </Text>
                  <Text style={styles.retryNote}>
                    Use this time to improve your fitness level
                  </Text>
                </View>
              ) : (
                <TouchableOpacity style={styles.retryButton} onPress={retryTest}>
                  <LinearGradient
                    colors={['#00d4ff', '#0099cc']}
                    style={styles.buttonGradient}>
                    <Text style={styles.buttonText}>Retry Test</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}
              
              <View style={styles.feedbackContainer}>
                <Text style={styles.feedbackTitle}>Improvement Tips:</Text>
                <Text style={styles.feedbackItem}>• Focus on cardiovascular endurance</Text>
                <Text style={styles.feedbackItem}>• Build upper body strength</Text>
                <Text style={styles.feedbackItem}>• Practice bodyweight exercises</Text>
                <Text style={styles.feedbackItem}>• Maintain consistent training</Text>
              </View>
            </View>
          )}
          
        </Animated.View>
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
    paddingVertical: 40,
    justifyContent: 'space-between',
  },
  resultContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  resultIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  resultMessage: {
    fontSize: 18,
    color: '#bbb',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  scoreContainer: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  scoreLabel: {
    fontSize: 16,
    color: '#bbb',
    marginBottom: 8,
  },
  score: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  grade: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  successButton: {
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#00d4aa',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  failureActions: {
    gap: 20,
  },
  retryInfo: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 69, 58, 0.3)',
  },
  retryTitle: {
    fontSize: 18,
    color: '#ff453a',
    fontWeight: '600',
    marginBottom: 12,
  },
  retryCountdown: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  retryNote: {
    fontSize: 14,
    color: '#bbb',
    textAlign: 'center',
  },
  retryButton: {
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#00d4ff',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  feedbackContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 212, 255, 0.3)',
  },
  feedbackTitle: {
    fontSize: 18,
    color: '#00d4ff',
    fontWeight: '600',
    marginBottom: 12,
  },
  feedbackItem: {
    fontSize: 16,
    color: '#bbb',
    marginBottom: 8,
    paddingLeft: 8,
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

export default ResultScreen;