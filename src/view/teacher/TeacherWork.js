import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import CalendarStrip from 'react-native-calendar-strip';
import 'moment/locale/zh-cn'
import SpliteLine from '../component/SpliteLine';
import { apiGet, apiPost } from '../../request/http';
import Api from '../../request/api/Api';
import { format } from 'date-fns';
import Storage from '../../Storage';
import NoData from '../component/NoData';

const TearcherWork = ({ route,navigation }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dataFlag, setDataFlag] = useState(true);
  const marks = []
  const [dataList, setDataList] = useState([]);
  const [times,setTimes]=useState('');
  const [data,setData]=useState([]);
  useEffect(() => {
    if(times!=''){
      fetchData(times);
    }
    
  }, [times]);
  useEffect(() => {
    if(times!=''){
      fetchData(times);
    }
    
  }, [route.params]);


  const fetchData = async(times) => {
    setDataList([])
    let userInfo = await Storage.get('userInfo');
    let param={teacherId:userInfo.id,times:times }
    console.log(param);
    apiPost(Api.teacher.course, param).then((res) => {
      setSelectedDate(new Date())
      let date=new Date().getDay()-1;
      if (res.data.success) {
        console.log(res.data.data)
        setData(res.data.data);
        var list=res.data.data[0].data[date]
        list.concat(res.data.data[1].data[date])
        // list.reverse();
        list=list.filter(e=>e.hasOwnProperty('teacherId'));
        setDataList(list)
      } else {
        console.log(res.data)
        Alert.alert('提示11', res.data.msg);
      }
    });
  }
  const fillDataList=(day)=>{
    if(data.length>0){
      var list=data[0].data[day]
      list.concat(data[1].data[day])
      // list.reverse();
      list=list.filter(e=>e.hasOwnProperty('teacherId'));
      console.log(list)
      setDataList(list)
    }
    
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
          // setDay(date.day() - 1)
          // Alert.alert('dd',date.day()+"");
          if(date.day()>0){
            fillDataList(date.day()-1)
          }else{
            fillDataList(6)
          }
          
         
        }}
        onWeekChanged={(start, end) => {
          //  Alert.alert('周',format(start.toLocaleString(),'yyyy-MM-dd')+"~"+JSON.stringify(end))

          let times =format(start.toLocaleString(), 'yyyy-MM-dd')+"~"+format(end.toLocaleString(), 'yyyy-MM-dd');
          console.log(times)
          setTimes(times)
          //  fetchData(times);


        }}
      />
      <ScrollView  >



        <View style={[styles.container]}>
          {
            dataList.map((item, index) => {
              // setDataFlag(true)
              if (item.teacherId) {
                // setDataFlag(false);
                let status=new Date(item.dateTime+' '+item.startTime).getTime()>new Date().getTime();
                return (<View key={index}>
                  <View style={{ backgroundColor: 'white' }}>

                    <View style={{ flexDirection: "row", alignItems: 'center', height: 45 }}>
                      <Text style={[styles.icon,{color: status?'#FF7E00':'#007EFF',}]} >{'\ue605'}</Text>
                      <Text style={{ color: '#7b7b7b', fontSize: 14 }}>{item.time}</Text>
                    </View>

                    <View style={{ flexDirection: "row", alignItems: 'center',justifyContent:"space-between", height: 45 }}>
                      <View style={{flexDirection:'row'}}>
                        <Text style={{ width: '36%',color: "#101010", fontSize: 16,paddingLeft:20 }}>{item.subject}</Text>
                      <Text style={styles.content}>班级：{item.className}</Text>
                      </View>

                      <View style={{paddingRight:10}}>
                      {status&&<TouchableOpacity onPress={()=>{navigation.navigate('ChangeCourse',{item})}}
                      ><Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 26, paddingRight: 10 }} >{'\ue692'}</Text></TouchableOpacity>}
                      </View>
                     
                    </View>
                    <SpliteLine style={styles.line} />
                  </View>

                </View>)
              }
            })
          }
          {
            dataList.length==0&&<NoData></NoData>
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
  content: {
    color: "#101010",
    fontSize: 16
  }

});
