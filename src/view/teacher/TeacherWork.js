import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import CalendarStrip from 'react-native-calendar-strip';
import 'moment/locale/zh-cn'
import SpliteLine from '../component/SpliteLine';
import { apiGet, apiPost } from '../../request/http';
import Api from '../../request/api/Api';
import { format } from 'date-fns';

const TearcherWork = ({ route }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [day, setDay] = useState(0);
  const marks = []
  const [dataObj, setDataObj] = useState({ mainTeacher: {}, assistant: {}, classSubjectTeacherList: [] });
  const [dataList, setDataList] = useState([]);
  useEffect(() => {
    var now =new Date();
    fetchData(format(now, 'yyyy-MM-dd'), format(now, 'yyyy-MM-dd'));
  }, []);

  const fetchData = (startTime, endTime) => {
    let param={ page: 1, pageSize: 100, times: startTime + "~" + endTime }
    console.log(param);
    apiPost(Api.moralEdu.myWork, param).then((res) => {
      if (res.data.success) {
        var list=res.data.data.result
        list.reverse();
        setDataList(list)
      } else {
        Alert.alert('提示', res.data.msg);
      }
    });
  }


  return (
    <View>
      <View style={{ flexDirection: "row", justifyContent: 'center', alignItems: 'center', padding: 10,backgroundColor:'white',marginBottom:10 }}>
                        <Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 26, paddingRight: 10 }} >{'\ue85d'}</Text>
                        <Text style={{ fontSize: 20, color: "#007EFF", fontWeight: 'bold' }}>我的课表</Text>
                    </View>
      <CalendarStrip
        scrollable={false}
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
        onDateSelected={(date) => {
          setSelectedDate(date);
          setDay(date.day() - 1)
          fetchData(format(date.toLocaleString(), 'yyyy-MM-dd'), format(date.toLocaleString(), 'yyyy-MM-dd'));
        }}
        onWeekChanged={(start, end) => {
          // Alert.alert('周',format(start.toLocaleString(),'yyyy-MM-dd')+"~"+JSON.stringify(end))


        }}
      />
      <ScrollView  >



        <View style={[styles.container]}>
          {
            dataList.map((item, index) => {
              if (item.startDate) {


                return (<View key={index}>
                  <View style={{ backgroundColor: 'white' }}>

                    <View style={{ flexDirection: "row", alignItems: 'center', height: 45 }}>
                      <Text style={[styles.icon,{color: item.status!='已完成'?'#FF7E00':'#007EFF',}]} >{'\ue605'}</Text>
                      <Text style={{ color: '#7b7b7b', fontSize: 14 }}>{format(item.startDate,'HH:mm')}-{format(item.endDate,'HH:mm')}</Text>
                    </View>

                    <View style={{ flexDirection: "row", alignItems: 'center', height: 45 }}>
                      <Text style={[styles.label, { width: '25%', color: "#101010", fontSize: 16 }]}>{item.subject}</Text>
                      <Text style={[styles.content]}>班级：{item.content}</Text>
                    </View>
                    <SpliteLine style={styles.line} />
                  </View>

                </View>)
              }
            })
          }


        </View>
        <View style={{ paddingBottom: 100 }}></View>
      </ScrollView>
    </View>

  )
}

export default TearcherWork

const styles = StyleSheet.create({
  icon: { fontFamily: "iconfont", fontSize: 20, paddingRight: 10, paddingLeft: 20 },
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
  line: {
    paddingLeft: 20,
    paddingRight: 20
  },
  label: {
    paddingLeft: 47,
    fontSize: 16,
  },
  content: {
    color: "#101010",
    fontSize: 16
  }

});
