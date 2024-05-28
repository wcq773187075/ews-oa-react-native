import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Dimensions, StatusBar } from 'react-native';
import Statistics from './Statistics'; //统计
import StatisticsTeam from './StatisticsTeam'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const statusBarHeight = StatusBar.currentHeight || 0;
const screenHeight = Dimensions.get('window').height - statusBarHeight;
const TopTab = createMaterialTopTabNavigator();

const StatisticsAll = ({ navigation, toggleLoadingVisible, route }) => {

    function HomeMaterialTabs({ navigation, toggleLoadingVisible, route }) {
        return (
          <TopTab.Navigator
            screenOptions={{
              tabBarScrollEnabled: false,
              tabBarActiveTintColor: '#007EFF',
              tabBarInactiveTintColor: '#999',
              lazyPreloadDistance: 0,
              lazy: true,
            }}>
            <TopTab.Screen
              name="我的统计"
              initialParams={{ route }}
              component={Statistics}
            />
            <TopTab.Screen
              name="团队统计"
              initialParams={{ route }}
              component={StatisticsTeam}
            />
          </TopTab.Navigator>
        );
      }
  return (
    <View>
      <View style={[styles.topControl, styles.bottomBox]}>
        <HomeMaterialTabs
          route={route}
          toggleLoadingVisible={value =>
            toggleLoadingVisible(value)
          }></HomeMaterialTabs>
      </View>
    </View>
    
  )
}

export default StatisticsAll

const styles = StyleSheet.create({
    topControl: {
        minHeight: screenHeight - 64,
        backgroundColor: '#fff',
        borderRadius: 5,
        marginBottom: 10,
      },
      bottomBox: {
        marginBottom: 30,
      },
})