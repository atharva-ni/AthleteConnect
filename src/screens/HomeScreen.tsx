import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../App';
import Icon from 'react-native-vector-icons/MaterialIcons';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const {width} = Dimensions.get('window');

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [athleteName, setAthleteName] = useState('Athlete');
  const [activeTab, setActiveTab] = useState('Home');

  useEffect(() => {
    loadAthleteData();
  }, []);

  const loadAthleteData = async () => {
    try {
      const name = await AsyncStorage.getItem('athleteName');
      if (name) setAthleteName(name);
    } catch (error) {
      console.error('Error loading athlete data:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('eligibilityStatus');
      navigation.replace('Intro');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const progressData = [85, 78, 92, 88, 95, 89, 94];
  const leaderboardData = [
    {rank: 1, name: 'Alex Johnson', score: 98, avatar: '🏆'},
    {rank: 2, name: 'Sarah Chen', score: 96, avatar: '🥈'},
    {rank: 3, name: 'Mike Torres', score: 94, avatar: '🥉'},
  ];

  const upcomingOpenings = [
    {title: 'Elite Training Camp', date: 'Mar 15-20', location: 'Los Angeles'},
    {title: 'Regional Trials', date: 'Apr 2', location: 'New York'},
    {title: 'Summer Academy', date: 'Jun 1-30', location: 'Miami'},
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Tests':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.tabTitle}>Available Tests</Text>
            <TouchableOpacity style={styles.testCard}>
              <View style={styles.testIcon}>
                <Icon name="fitness-center" size={24} color="#00d4ff" />
              </View>
              <View style={styles.testInfo}>
                <Text style={styles.testName}>Strength Assessment</Text>
                <Text style={styles.testDescription}>45 min • Upper & Lower Body</Text>
              </View>
              <Icon name="chevron-right" size={24} color="#bbb" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.testCard}>
              <View style={styles.testIcon}>
                <Icon name="directions-run" size={24} color="#00d4ff" />
              </View>
              <View style={styles.testInfo}>
                <Text style={styles.testName}>Cardio Endurance</Text>
                <Text style={styles.testDescription}>30 min • Heart Rate Zones</Text>
              </View>
              <Icon name="chevron-right" size={24} color="#bbb" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.testCard}>
              <View style={styles.testIcon}>
                <Icon name="accessibility" size={24} color="#00d4ff" />
              </View>
              <View style={styles.testInfo}>
                <Text style={styles.testName}>Flexibility & Balance</Text>
                <Text style={styles.testDescription}>25 min • Range of Motion</Text>
              </View>
              <Icon name="chevron-right" size={24} color="#bbb" />
            </TouchableOpacity>
          </View>
        );

      case 'Leaderboard':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.tabTitle}>Global Rankings</Text>
            {leaderboardData.map((athlete, index) => (
              <View key={index} style={styles.leaderboardCard}>
                <Text style={styles.leaderboardRank}>{athlete.rank}</Text>
                <Text style={styles.leaderboardAvatar}>{athlete.avatar}</Text>
                <View style={styles.leaderboardInfo}>
                  <Text style={styles.leaderboardName}>{athlete.name}</Text>
                  <Text style={styles.leaderboardScore}>Score: {athlete.score}</Text>
                </View>
              </View>
            ))}
          </View>
        );

      case 'Openings':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.tabTitle}>Upcoming Opportunities</Text>
            {upcomingOpenings.map((opening, index) => (
              <TouchableOpacity key={index} style={styles.openingCard}>
                <View style={styles.openingIcon}>
                  <Icon name="event" size={24} color="#00d4ff" />
                </View>
                <View style={styles.openingInfo}>
                  <Text style={styles.openingTitle}>{opening.title}</Text>
                  <Text style={styles.openingDate}>{opening.date}</Text>
                  <Text style={styles.openingLocation}>{opening.location}</Text>
                </View>
                <Icon name="chevron-right" size={24} color="#bbb" />
              </TouchableOpacity>
            ))}
          </View>
        );

      case 'Profile':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.tabTitle}>Profile & Achievements</Text>

            <View style={styles.profileCard}>
              <View style={styles.profileAvatar}>
                <Text style={styles.profileAvatarText}>👤</Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{athleteName}</Text>
                <Text style={styles.profileStatus}>Elite Athlete</Text>
              </View>
            </View>

            <View style={styles.achievementsContainer}>
              <Text style={styles.achievementsTitle}>Recent Achievements</Text>
              <View style={styles.achievementRow}>
                <View style={styles.achievement}>
                  <Text style={styles.achievementIcon}>🏆</Text>
                  <Text style={styles.achievementText}>Top 10%</Text>
                </View>
                <View style={styles.achievement}>
                  <Text style={styles.achievementIcon}>🔥</Text>
                  <Text style={styles.achievementText}>7 Day Streak</Text>
                </View>
                <View style={styles.achievement}>
                  <Text style={styles.achievementIcon}>⚡</Text>
                  <Text style={styles.achievementText}>PR Breaker</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Text style={styles.logoutButtonText}>Retake Eligibility Test</Text>
            </TouchableOpacity>
          </View>
        );

      default:
        return (
          <View style={styles.homeContent}>
            {/* Quick Access */}
            <TouchableOpacity style={styles.quickAccessCard}>
              <LinearGradient
                colors={['#00d4ff', '#0099cc']}
                style={styles.quickAccessGradient}>
                <Icon name="fitness-center" size={32} color="#fff" />
                <Text style={styles.quickAccessTitle}>Start Advanced Fitness Test</Text>
                <Text style={styles.quickAccessSubtitle}>Begin your assessment now</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* My Progress */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>My Progress</Text>
                <TouchableOpacity>
                  <Text style={styles.sectionLink}>View All</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.progressChart}>
                <View style={styles.chartContainer}>
                  {progressData.map((value, index) => (
                    <View key={index} style={styles.chartBar}>
                      <View
                        style={[
                          styles.chartBarFill,
                          {height: `${value}%`}
                        ]}
                      />
                    </View>
                  ))}
                </View>
                <Text style={styles.progressText}>Average Score: 89%</Text>
              </View>
            </View>

            {/* Leaderboard Preview */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Leaderboard</Text>
                <TouchableOpacity>
                  <Text style={styles.sectionLink}>View All</Text>
                </TouchableOpacity>
              </View>
              {leaderboardData.slice(0, 3).map((athlete, index) => (
                <View key={index} style={styles.leaderboardPreview}>
                  <Text style={styles.previewRank}>{athlete.rank}</Text>
                  <Text style={styles.previewAvatar}>{athlete.avatar}</Text>
                  <Text style={styles.previewName}>{athlete.name}</Text>
                  <Text style={styles.previewScore}>{athlete.score}</Text>
                </View>
              ))}
            </View>

            {/* Openings Preview */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Upcoming Openings</Text>
                <TouchableOpacity>
                  <Text style={styles.sectionLink}>View All</Text>
                </TouchableOpacity>
              </View>
              {upcomingOpenings.slice(0, 2).map((opening, index) => (
                <View key={index} style={styles.openingPreview}>
                  <View style={styles.openingPreviewIcon}>
                    <Icon name="event" size={20} color="#00d4ff" />
                  </View>
                  <View style={styles.openingPreviewInfo}>
                    <Text style={styles.openingPreviewTitle}>{opening.title}</Text>
                    <Text style={styles.openingPreviewDate}>{opening.date} • {opening.location}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#1a1a2e', '#16213e', '#0f3460']}
        style={styles.gradient}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Welcome</Text>
            <Text style={styles.athleteName}>{athleteName}</Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <Icon name="account-circle" size={32} color="#00d4ff" />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {renderTabContent()}
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          {['Home', 'Tests', 'Leaderboard', 'Openings', 'Profile'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.navItem, activeTab === tab && styles.activeNavItem]}
              onPress={() => setActiveTab(tab)}>
              <Icon
                name={
                  tab === 'Home' ? 'home' :
                  tab === 'Tests' ? 'fitness-center' :
                  tab === 'Leaderboard' ? 'leaderboard' :
                  tab === 'Openings' ? 'event' : 'person'
                }
                size={24}
                color={activeTab === tab ? '#00d4ff' : '#666'}
              />
              <Text style={[
                styles.navText,
                activeTab === tab && styles.activeNavText
              ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
  },
  welcomeText: {
    fontSize: 16,
    color: '#bbb',
  },
  athleteName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  profileButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
  },
  homeContent: {
    paddingBottom: 20,
  },
  quickAccessCard: {
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#00d4ff',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  quickAccessGradient: {
    padding: 24,
    alignItems: 'center',
  },
  quickAccessTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 12,
    marginBottom: 4,
  },
  quickAccessSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  sectionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  sectionLink: {
    fontSize: 14,
    color: '#00d4ff',
    fontWeight: '500',
  },
  progressChart: {
    alignItems: 'center',
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 80,
    marginBottom: 12,
  },
  chartBar: {
    width: 20,
    height: 80,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginHorizontal: 2,
    borderRadius: 2,
    justifyContent: 'flex-end',
  },
  chartBarFill: {
    backgroundColor: '#00d4ff',
    borderRadius: 2,
    minHeight: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#bbb',
  },
  leaderboardPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  previewRank: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00d4ff',
    width: 24,
  },
  previewAvatar: {
    fontSize: 20,
    marginHorizontal: 12,
  },
  previewName: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
  },
  previewScore: {
    fontSize: 16,
    fontWeight: '600',
    color: '#00d4ff',
  },
  openingPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  openingPreviewIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 212, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  openingPreviewInfo: {
    flex: 1,
  },
  openingPreviewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  openingPreviewDate: {
    fontSize: 14,
    color: '#bbb',
  },
  tabContent: {
    paddingBottom: 20,
  },
  tabTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  testCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  testIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 212, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  testInfo: {
    flex: 1,
  },
  testName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  testDescription: {
    fontSize: 14,
    color: '#bbb',
  },
  leaderboardCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  leaderboardRank: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00d4ff',
    width: 32,
  },
  leaderboardAvatar: {
    fontSize: 24,
    marginHorizontal: 16,
  },
  leaderboardInfo: {
    flex: 1,
  },
  leaderboardName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  leaderboardScore: {
    fontSize: 14,
    color: '#bbb',
  },
  openingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  openingIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 212, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  openingInfo: {
    flex: 1,
  },
  openingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  openingDate: {
    fontSize: 14,
    color: '#00d4ff',
    marginBottom: 2,
  },
  openingLocation: {
    fontSize: 14,
    color: '#bbb',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(0, 212, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileAvatarText: {
    fontSize: 24,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  profileStatus: {
    fontSize: 16,
    color: '#00d4ff',
  },
  achievementsContainer: {
    marginBottom: 20,
  },
  achievementsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  achievementRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  achievement: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  achievementIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  achievementText: {
    fontSize: 12,
    color: '#bbb',
    textAlign: 'center',
  },
  logoutButton: {
    padding: 16,
    backgroundColor: 'rgba(255, 69, 58, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 69, 58, 0.3)',
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#ff453a',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeNavItem: {
    backgroundColor: 'rgba(0, 212, 255, 0.1)',
    borderRadius: 8,
  },
  navText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  activeNavText: {
    color: '#00d4ff',
    fontWeight: '600',
  },
});

export default HomeScreen;