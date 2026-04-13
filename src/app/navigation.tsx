import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Home, Search, User, BarChart2 } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { View, Text, StyleSheet } from 'react-native';
import { ChatFAB } from '../components/ui/ChatFAB';

// Placeholder Screens (to be replaced by actual feature screens)
import { DashboardScreen } from '../features/dashboard/DashboardScreen';
import { SearchScreen } from '../features/search/SearchScreen';
import { RecommendationScreen } from '../features/recommendation/RecommendationScreen';
import { ChatScreen } from '../features/chat/ChatScreen';
import { ProfileScreen } from '../features/profile/ProfileScreen';
import { LoginScreen } from '../features/auth/LoginScreen';
import { ForgotPasswordScreen } from '../features/auth/ForgotPasswordScreen';
import { OTPVerificationScreen } from '../features/auth/OTPVerificationScreen';
import { RegisterScreen } from '../features/auth/RegisterScreen';
import { UploadScreen } from '../features/ocr/UploadScreen';
import { OCRResultScreen } from '../features/ocr/OCRResultScreen';
import { RecommendationDetail } from '../features/recommendation/RecommendationDetail';
import { NewsDetailScreen } from '../features/dashboard/NewsDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.navigatorContainer,
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabItem, focused && styles.tabItemActive]}>
              <Home color={focused ? COLORS.primary : '#6B7280'} size={22} />
              <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
                Trang chủ
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Recommendation"
        component={RecommendationScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabItem, focused && styles.tabItemActive]}>
              <BarChart2 color={focused ? COLORS.primary : '#6B7280'} size={22} />
              <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
                Đề xuất
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabItem, focused && styles.tabItemActive]}>
              <Search color={focused ? COLORS.primary : '#6B7280'} size={22} />
              <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
                Tìm kiếm
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tabItem, focused && styles.tabItemActive]}>
              <User color={focused ? COLORS.primary : '#6B7280'} size={22} />
              <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
                Cá nhân
              </Text>
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const Navigation = () => {
  return (
    <View style={{ flex: 1 }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Main App Flow */}
        <Stack.Screen name="MainTabs" component={TabNavigator} />

        {/* Auth Stack */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />

        <Stack.Screen
          name="UploadOCR"
          component={UploadScreen}
        />
        <Stack.Screen
          name="OCRResult"
          component={OCRResultScreen}
        />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen
          name="RecommendationDetail"
          component={RecommendationDetail}
        />
        <Stack.Screen name="NewsDetail" component={NewsDetailScreen} />
      </Stack.Navigator>
      <ChatFAB />
    </View>
  );
};

const styles = StyleSheet.create({
  navigatorContainer: {
    backgroundColor: COLORS.white,
    borderTopWidth: 0,
    height: 90,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    position: 'absolute',
    bottom: 0,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: -8 },
    elevation: 20,
    paddingHorizontal: 10,
  },
  tabItem: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 25,
    minWidth: 85,
    minHeight: 50,
    marginTop: 35,
  },
  tabItemActive: {
    backgroundColor: '#F0F3FF',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#6B7280',
    marginTop: 4,
  },
  tabLabelActive: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 11,
  },
});
