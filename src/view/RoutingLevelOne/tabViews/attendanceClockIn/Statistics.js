// 考勤打卡-统计
import {Text, View, Button,StyleSheet,ScrollView,TouchableOpacity,} from 'react-native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import { Calendar ,CalendarList, Agenda, DotMarking, WeekCalendar ,ExpandableCalendar,AgendaList,CalendarProvider } from 'react-native-calendars';
import { Dimensions, StatusBar } from 'react-native';
import { LocaleConfig } from 'react-native-calendars';
import React, { useState, useEffect  } from 'react';
import {useNavigation }from '@react-navigation/native'


LocaleConfig.locales['zh'] = {
  monthNames: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
  monthNamesShort: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'],
  dayNames: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
  dayNamesShort: ['日', '一', '二', '三', '四', '五', '六'],
  today: '今天'
};

LocaleConfig.defaultLocale = 'zh';


const statusBarHeight = StatusBar.currentHeight || 0;
const screenHeight = Dimensions.get('window').height - statusBarHeight;
console.log(screenHeight);

const Tab = createMaterialTopTabNavigator();






const CustomDotMarking = ({ marked, selected, date }) => {
  let dotColor = 'gray';
  let selectedDotColor = 'blue';

  if (marked) {
    dotColor = selected ? selectedDotColor : 'red';
  }

  const renderDotMarker = () => {
    if (marked) {
      return <View style={[styles.dot, { backgroundColor: dotColor }]} />;
    }

    return null;
  };

  return (
    <DotMarking
      marked={marked}
      selected={selected}
      date={date}
      renderDotMarker={renderDotMarker}
    />
  );
};


function DailyStatistics() {
  const [selected, setSelected] = useState('');
  const error = {key: 'error', color: '#ff3e3e', selectedDotColor: 'white'};
const success = {key: 'success', color: '#9dccfb', selectedDotColor: 'white'};
const white = {key: 'white', color: 'white', selectedDotColor: 'white'};
  const markedDates = {
    '2024-01-17': { marked: true ,customStyles: { container: { backgroundColor: 'red' }, text: { color: 'white' }}},
    '2024-01-16': {dots: [success], },
    '2024-01-15': {dots: [error],},
    [selected]: {selected: true, selectedDotColor: '#367ef7',dots: [],},
  };
  // const markedDates = {
  //   [selected]: {selected: true, selectedDotColor: '#367ef7'},
  // }
  
  const handleDayPress = (day)=>{
    console.log(day);
    setSelected(day.dateString);
  }



  return (
    <ScrollView style={{ flex: 1 }} edges={['bottom']}>

    <View>
    {/* <ExpandableCalendar  firstDay={1} markedDates={'2024-01-15'}/> */}

      <CalendarProvider  date={'2024-01-15'}>
    {/* <Calendar
     markingType={'multi-dot'}
      onDayPress={handleDayPress}
      markedDates={markedDates}
    /> */}
    <ExpandableCalendar  firstDay={1} markedDates={'2024-01-15'}/>
    </CalendarProvider>
    </View>
    </ScrollView>
  );
}
function WeeklyStatistics() {
const navigation = useNavigation()

  return (
    <View>
      <Text>周统计</Text>
      <TouchableOpacity onPress={() => { navigation.navigate('AttendanceManagementTabs') }} >
      <Text>考勤管理</Text>
    </TouchableOpacity>
    </View>
  );
}
function MonthlyStatistics() {
  return (
    <View>
      <Text>月统计</Text>
    </View>
  );
}

function HomeMaterialTabs({navigation}) {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarScrollEnabled: true,
        tabBarItemStyle: {width: 136,},
        tabBarActiveTintColor: '#007EFF',
        tabBarInactiveTintColor: '#999',
        tabStyle: {with: 30},
      }}>
      <Tab.Screen  name="日统计" component={DailyStatistics} />
      <Tab.Screen name="周统计" component={WeeklyStatistics} />
      <Tab.Screen name="月统计" component={MonthlyStatistics} />
    </Tab.Navigator>
  );
}
export default function Statistics({navigation}) {
  return (
    <View>
    {/* <ScrollView style={(flex = 1)}> */}

      <View style={[styles.topControl, styles.bottomBox]}>
          <HomeMaterialTabs></HomeMaterialTabs>
        </View>
        {/* </ScrollView> */}
    </View>
  );
}

const styles = StyleSheet.create({
  topControl: {
    // height: 195,
    minHeight: screenHeight-84,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 10,
  },
  bottomBox: {
    marginBottom: 30
  }
})