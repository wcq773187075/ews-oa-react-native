// 考勤打卡-统计
import {
    Text,
    View,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
  } from 'react-native';
  import Toast from 'react-native-toast-hybrid';
  import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
  import { ExpandableCalendar, CalendarProvider } from 'react-native-calendars';
  import { Dimensions, StatusBar } from 'react-native';
  import { LocaleConfig } from 'react-native-calendars';
  import React, { useState, useEffect } from 'react';
  import { useNavigation } from '@react-navigation/native';
  import { PieChart } from 'react-native-svg-charts';
  import {
    format,
    isBefore,
    startOfMonth,
    endOfMonth,
    addDays,
    isMonday,
    isSunday,
    subMonths,
    addMonths,
  } from 'date-fns';
  
import { ActivityIndicator } from 'react-native-paper';
import Storage from '../../Storage';
import { apiPost } from '../../request/http';
import Api from '../../request/api/Api';

export default function ProjectHour({route}) {
    useEffect(() => {
    }, [])
    const chartdata = [  
        { key: 'Loading', value: 40, svg: { fill: '#8884d8' } },  
        { key: 'Error', value: 20, svg: { fill: '#82ca9d' } },  
        { key: 'Idle', value: 10, svg: { fill: '#ffc658' } },  
        { key: 'Running', value: 30, svg: { fill: '#ff6384' } },  
      ];
    return(<View style={chartstyles.container}>
      <Text>ssssssss</Text>
    {/* <PieChart  
      data={chartdata}  
      width={200}  
      height={200}  
      outerRadius={80}  
      innerRadius={60}  
      labelRadius={100}  
      paddingAngle={10}  
      foregroundColor="transparent"  
      svg={{ fill: 'none' }}  
      startAngle={-180}  
      endAngle={0}  
      innerCircleRadius={20}  
      innerCircleColor="#fff"  
      label={({ index, value }) => `${value}%`}  
      style={{ flex: 1 }}  
    >  
      {chartdata.map((entry, index) => (  
        <PieChart.Slice  
          key={`slice-${index}`}  
          value={entry.value}  
          svg={{ fill: entry.svg.fill }}  
        />  
      ))}  
    </PieChart>   */}
  </View>  )
  
  }


  const chartstyles = StyleSheet.create({  
    container: {  
      flex: 1,  
      justifyContent: 'center',  
      alignItems: 'center',  
    },  
  });  