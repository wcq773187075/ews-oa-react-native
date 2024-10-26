import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {getDeparmentOnePersonStatic} from '../../../request/api/workHour';
import Toast from 'react-native-toast-hybrid';
import Storage from '../../../Storage';


export default function DepartmentaOnePersonlHours({navigation, route}) {
 
  const [showMonth, setShowMonth] = useState('');
  useEffect(()=>{
    if(showMonth){
      fetch(showMonth)
    }
  },[showMonth])
  const [list, setList] = useState([]);

  const fetch = async(date)=>{
    // let userInfoDetail = await Storage.get('userInfo')
    let userId = route.params.userId
    const res = await getDeparmentOnePersonStatic(date.replace('.', '-'),userId)
    if(res.data.success){
      if(res.data.data.length){
        setList(res.data.data)
      }
    }else{
      Toast.error(res.data.msg)
    }
  }

  useEffect(()=>{
    if(route.params.date){
      setShowMonth(route.params.date.replace('-', '.'));
      navigation.setOptions({
        title: route.params.name+'工时', // 设置页面标题
      });
    }
  },[route.params])

  // 右侧箭头
  const getRightArrow = () => {
    let isShow = true;

    const currentYearMonth = new Date().toISOString().slice(0, 7);
    if (showMonth.replace('.', '-') === currentYearMonth) {
      isShow = false;
    }

    if (isShow) {
      return (
        <TouchableOpacity
          onPress={() => {
            onPressRight();
          }}>
          {/* <Text style={{fontFamily: 'iconfont'}}>{'\ue6ea'}</Text> */}
          <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6ea'}</Text></View>
        </TouchableOpacity>
      );
    } else {
      return (
        <View>
          <Text style={{fontFamily: 'iconfont', color: 'transparent'}}>
            {'\ue6ea'}
          </Text>
        </View>
      );
    }
  };
  // 点击左侧按钮
  const onPressLeft = () => {
    let month = Number(showMonth.slice(-2));
    let year = Number(showMonth.slice(0, 4));
    if (month == 1) {
      year = year - 1;
      month = 12;
    } else {
      month--;
    }
    if (String(month).length == 1) {
      month = '0' + month;
    }
    const date = year + '.' + month;
    setShowMonth(date);

};
  // 点击右侧按钮
  const onPressRight = () => {
    let month = Number(showMonth.slice(-2));
    let year = Number(showMonth.slice(0, 4));
    if (month == 12) {
      year = year + 1;
      month = 1;
    } else {
      month++;
    }
    if (String(month).length == 1) {
      month = '0' + month;
    }
    const date = year + '.' + month;
    setShowMonth(date);

    // fetchDateAreaStatic(getMonthDateArea(date).replace(/\-/g, '.'));
  };

  // 根据状态返回颜色及展示内容
  const getStatus =(status)=>{
    let title = ''
    let color = '#101010'
    switch (status.substring(0, 2)) {
      case '补录':
        color= '#ff9900'
        title= '(补录)'
        break;
        case '请假':
        color= '#101010'
        title= '(请假)'
        break;
        case '缺失':
        color= '#ff0000'
        title= status
        break;

        case '休息':
        title= '休息'
        break;
    
      default:
        break;
    }

    return {
      title,
      color
    }
  }

  return (
    <ScrollView>
      <View style={stylesMonthlyStatistics.top}>
        <TouchableOpacity
          onPress={() => {
            onPressLeft();
          }}>
          {/* <Text style={{fontFamily: 'iconfont'}}>{'\ue6e5'}</Text> */}
          <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6e5'}</Text></View>
        </TouchableOpacity>

        <Text style={{color: '#101010'}}>{showMonth}</Text>
        {getRightArrow()}
      </View>
      {/* 具体记录 */}
      <View
        style={{
          backgroundColor: 'white',
          paddingHorizontal: 10,
          justifyContent: 'center',
        }}>
          {list.length?(
            <View>
              {list.map((item,index)=>{
            
            return <View key={index} >
              <Text
            style={{
              borderBottomWidth: 1,
              borderBottomColor: '#F5F5F5',
              textAlignVertical: 'center',
              paddingVertical: 15,
              paddingHorizontal: 10,
              color:'#101010',
              fontSize:15
            }}>
              {item.date }-{item.workTime?('工作时长'+item.workTime):''}
              <Text style={{color:getStatus(item.status).color}}>{getStatus(item.status).title}</Text>
          </Text>
            </View>
          })}
            </View>
          ):null}
          
        
      
      </View>
    </ScrollView>
  );
}

const stylesMonthlyStatistics = StyleSheet.create({
  top: {
    height: 50,
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 35,
    paddingRight: 35,
  },
  clockContain: {
    margin: 10,
    backgroundColor: 'white',
  },
  clockTop: {
    height: 58,
    borderBottomWidth: 1,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
  clockCircle: {
    height: 240,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockStatic: {
    minHeight: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 40,
  },
  clockStaticItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
  },
  rest: {
    backgroundColor: 'white',
    margin: 10,
    marginTop: 0,
  },
  restTop: {
    height: 58,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
  restContent: {
    minHeight: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  restContentItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
    paddingLeft: 15,
    paddingRight: 15,
  },
  // 值班
  beOnDuty: {
    height: 58,
    backgroundColor: 'white',
    marginLeft: 10,
    marginRight: 10,
    marginBottom: 50,
  },
  beOnDutyTop: {
    height: 58,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
});
