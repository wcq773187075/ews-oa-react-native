import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CalendarStrip from 'react-native-calendar-strip';
import 'moment/locale/zh-cn'
import SpliteLine from '../component/SpliteLine';

const TabTimetable = () => {
  const events = [
    { id: '1', start: new Date('2024-01-20T09:00'), end: new Date('2024-01-20T10:00') },
    { id: '2', start: new Date('2024-01-20T14:00'), end: new Date('2024-01-20T15:00') },
    { id: '1', start: new Date('2024-01-20T09:00'), end: new Date('2024-01-20T10:00') },
    { id: '2', start: new Date('2024-01-20T14:00'), end: new Date('2024-01-20T15:00') },
    { id: '1', start: new Date('2024-01-20T09:00'), end: new Date('2024-01-20T10:00') },
    { id: '2', start: new Date('2024-01-20T14:00'), end: new Date('2024-01-20T15:00') },
  ];
  const items = [

    {
      title: 'My Event',
      start: new Date('2024-01-20T14:00'), // 2023年6月15日 10:00
      id: '12',
      end: new Date('2024-01-20T14:00')
    },

    // ... 其他事件项  

  ];
  const [selectedDate, setSelectedDate] = useState(new Date());
  const marks = ['2024-01-18', '2024-01-17']
  return (
    <View>
        <CalendarStrip
        scrollable
        calendarAnimation={{ type: 'sequence', duration: 30 }}
        daySelectionAnimation={{ type: 'background', duration: 300, highlightColor: '#9265DC' }}
        style={{ height: 100, paddingTop: 20, paddingBottom: 10 }}
        calendarHeaderStyle={{ color: '#101010' }}
        calendarColor={'white'}
        dateNumberStyle={{ color: '#000' }}
        dateNameStyle={{ color: '#101010' }}
        iconContainer={{ flex: 0.1 }}
        highlightDateNameStyle={{ color: 'white' }}
        highlightDateNumberStyle={{ color: 'white' }}
        highlightDateContainerStyle={{ backgroundColor: '#007CF6', borderRadius: 10 }}
        markedDates={marks}
        selectedDate={selectedDate}
        useIsoWeekday={true}
      />
    <ScrollView  >

      

      <View style={[styles.container]}>
        {
          events.map((item, index) => {
            return (<View key={index}>

              <View style={{ backgroundColor: 'white' }}>

              <View style={{ flexDirection: "row", alignItems: 'center', height: 45 }}>
              <Text style={styles.icon} >{'\ue6c8'}</Text>
                  <Text style={{color:'#7b7b7b',fontSize:14}}>8:10-08:50</Text>
                </View>

                <View style={{ flexDirection: "row", alignItems: 'center', height: 45 }}>
                  <Text style={[styles.label,{width:'25%',color:"#101010",fontSize:16}]}>语文</Text>
                  <Text style={[styles.content]}>老师：韩老师</Text>
                </View>
                <SpliteLine style={styles.line} />
              </View>

            </View>)
          })
        }

      </View>
    </ScrollView>
    </View>

  )
}

export default TabTimetable

const styles = StyleSheet.create({
  icon:{ fontFamily: "iconfont", color: "#007EFF", fontSize: 20, paddingRight: 10,paddingLeft:20 },
  container: {
    paddingTop: 10
  },
  item: {

    backgroundColor: '#f5f5f5',

    borderRadius: 4,

    padding: 10,

    marginRight: 10,

  },

  selected: {

    backgroundColor: 'blue',

    color: 'white',

  },
  line:{
    paddingLeft:20,
    paddingRight:20
},
label:{
    paddingLeft:47,
    fontSize:16,
},
content:{
  color:"#101010",
  fontSize:16
}

});
