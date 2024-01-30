import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import CalendarStrip from 'react-native-calendar-strip';
import 'moment/locale/zh-cn'
import SpliteLine from '../component/SpliteLine';
import { apiGet, apiPost } from '../../request/http';
import Api from '../../request/api/Api';
import { da } from 'date-fns/locale';

const TabTimetable = ({route}) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [day, setDay] = useState(0);
  const marks = []
  const [dataObj, setDataObj] = useState({ mainTeacher: {}, assistant: {}, classSubjectTeacherList: [] });
  const [dataList, setDataList] = useState([]);

  useEffect(() => {  
    // 在这里手动触发组件的重新渲染  
    // 可以使用 setCount 函数来更新状态  
    // 也可以直接调用 this.forceUpdate() 方法来强制更新组件  
    console.log("obj",route.params.id);
     
  },[route.params.id]); // 将 count 作为依赖数组传入 useEffect 钩子函数  
  useEffect(() => {
        apiPost(Api.moralEdu.classSchedule, { "classId": route.params.id, "teacherId": null, "subjectId": null, "times": "2024-01-29~2024-02-04" }).then((res) => {
          if (res.data.success) {
            console.log("json")
            // console.log(JSON.stringify(res.data.data))

            // var data = [];
            // res.data.data.forEach(element => {
            //   console.log(element.data[0])
            //  if(element.data[0].length>0){ data.concat(element.data[0])}
            // });

            console.log("11222")
            // console.log(data)

            setDataList(res.data.data)
          } else {
            Alert.alert('提示', res.data.msg);
          }
    });


  }, []);


  return (
    <View>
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
           setDay(date.day()-1) 
           if(date.day()==0){setDay(6)}
          }}
      // onWeekChanged={(start,end)=>{Alert.alert('周',JSON.stringify(start)+"~"+JSON.stringify(end))}}
      />
      <ScrollView  >



        <View style={[styles.container]}>
          {
            dataList.map((item, index) => {
              //console.log(item.name)
              // console.log(day)
              // console.log(item.data[day])
              // console.log(1)
              return <View key={index}>
                {item.data[day].map((it, i) => {
                 // console.log(it)
                  if(it.startTime){

                
                  return (<View key={it.id}>
                    <View style={{ backgroundColor: 'white' }}>

                      <View style={{ flexDirection: "row", alignItems: 'center', height: 45 }}>
                        <Text style={styles.icon} >{'\ue605'}</Text>
                        <Text style={{ color: '#7b7b7b', fontSize: 14 }}>{it.startTime}-{it.endTime}</Text>
                      </View>

                      <View style={{ flexDirection: "row", alignItems: 'center', height: 45 }}>
                        <Text style={[styles.label, { width: '25%', color: "#101010", fontSize: 16 }]}>{it.subject}</Text>
                        <Text style={[styles.content]}>老师：{it.teacher}</Text>
                      </View>
                      <SpliteLine style={styles.line} />
                    </View>

                  </View>)
                    }
                })}
                
              </View>
            })

          }

        </View>
        <View style={{paddingBottom:100}}></View>
      </ScrollView>
    </View>

  )
}

export default TabTimetable

const styles = StyleSheet.create({
  icon: { fontFamily: "iconfont", color: "#007EFF", fontSize: 20, paddingRight: 10, paddingLeft: 20 },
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
