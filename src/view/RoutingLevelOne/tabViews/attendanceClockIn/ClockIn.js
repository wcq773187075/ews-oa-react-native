// 考勤打卡-打卡
import {
  SafeAreaView,
  View,
  FlatList,
  StyleSheet,
  Text,
  StatusBar,
  Button,
  Alert,
  TextInput,
  ScrollView,
  Dimensions,
  Pressable,
  Platform,
  TouchableOpacity,
} from 'react-native';
import {useState, useEffect} from 'react';
import {getTodayAttendanceInfo,ToClock} from '../../../../request/api/attendanceClockIn';
import {getDictValueList } from "../../../../request/api/dict"

export default function ClockIn({navigation}) {
  const [clockInfo, setClockInfo] = useState({
    userId:'',
    username:'',
    attendanceId:'',
    attendanceName:'',
    todayClockInfo:{
      alreadyClock:'',
      beLate:'',
      missing:'',
      early:'',
    },
    currentType:'',
    currentClockTime:'',
    attendanceClockInList:[],//打卡地点范围信息
    clockTimeList:[],//最底部打卡进度信息
  }); //当前页面展示数据


  /**
   * 获取今日考勤信息
   */
  const handleClock = async()=>{
    let params = {}
    const res = await ToClock(params)
    if(res.data.success){
      console.log('打卡成功',res.data.data);
      // getAttendanceInfo
    }else{
      Alert.alert(res.data.msg)
    }
  }

  /**
   * 获取今日考勤信息
   */
  const getAttendanceInfo = async ()=>{
    const res = await getTodayAttendanceInfo()
    if(res.data.success){
      setClockInfo(res.data.data)
    }else{
      Alert.alert(res.data.msg)
    }
  }
  
   /**
   * 动态表单start
   */
   const init = () => {
    getAttendanceInfo();
  };

  useEffect(() => {
    init();
  }, []);
  return (
    <ScrollView style={{ flex: 1 }} edges={['bottom']}>
    <View style={styles.container}>
      {/* 顶部 */}
      <View style={styles.top}>
        <View style={styles.topIcon}>
          <Text style={styles.topIconText}>张</Text>
        </View>
        <View>
          <View>
            <Text style={styles.topNameText}>张可欣</Text>
          </View>
          <View>
            <Text style={styles.topPositionText}>六年级教师考勤组</Text>
          </View>
        </View>
      </View>
      {/* 中间 */}
      <View style={styles.middle}>
        <View style={styles.prompt}>
          <Text style={styles.promptText}>你已在打卡范围内</Text>
        </View>
        <View style={styles.location}>
          <View style={styles.locationIconContain}>
          <Text style={styles.locationIcon}>{'\ue6eb'}</Text>
          </View>
          <Text style={styles.locationText}>东营市胜利第一中学南校区</Text>
        </View>
        <TouchableOpacity activeOpacity={0.7} style={styles.clockIn} onPress={()=>{handleClock()}}>
          <Text style={styles.clockInText}>下班打卡</Text>
          <Text style={[styles.clockInText,{fontSize:16}]}>16:25:56</Text>
        </TouchableOpacity>
      </View>
      {/* 底部 */}
      <View style={styles.bottom}>
        {/* 统计 */}
        <View style={styles.bottomStatistics}>
    
        <View  style={styles.statisticsItem}>
          <Text style={{fontFamily: 'iconfont',marginRight:4,textAlign:'center',color:'#929292'}}>{'\ue67f'}</Text>
          <Text style={{color:'#929292'}}>已打卡：</Text>
          <Text style={styleColors.blackText}>1/4</Text>
        </View>
        <View style={styles.statisticsItem}>
          <Text style={{color:'#929292'}}>迟到：</Text>
          <Text style={styleColors.warnText}>1</Text>
        </View>
        <View style={styles.statisticsItem}>
          <Text style={{color:'#929292'}}>缺卡：</Text>
          <Text style={styleColors.warnText}>1</Text>
        </View>
        <View style={styles.statisticsItem}>
          <Text style={{color:'#929292'}}>早退：</Text>
          <Text style={styleColors.warnText}>1</Text>
        </View>

        </View>
        {/* 详情 */}
        <View style={styles.bottomDetails}>
        <View style={styles.bottomDetailItem}><View style={[styles.bottomDetailItemIconContain]}><Text style={styles.bottomDetailItemIcon}>{'\ue6eb'}</Text></View><Text style={[{color:'#929292'}]}>上班07:45</Text></View>
        <View style={styles.bottomDetailItem}><View style={[styles.bottomDetailItemIconContain,{backgroundColor:'#ff7e00'}]}><Text style={styles.bottomDetailItemIcon}>{'\ue6e7'}</Text></View><Text style={[{color:'#929292'}]}>上班07:45</Text></View>
        <View style={styles.bottomDetailItem}><View style={[styles.bottomDetailItemIconContain,{backgroundColor:'#ff7e00'}]}><Text style={styles.bottomDetailItemIcon}>{'\ue6e7'}</Text></View><Text style={[{color:'#929292'}]}>上班07:45</Text></View>
        <View style={styles.bottomDetailItem}><View style={[styles.bottomDetailItemIconContain,{backgroundColor:'#cbcbcb'}]}><Text style={styles.bottomDetailItemIcon}>{'\ue6e7'}</Text></View><Text style={[{color:'#929292'}]}>上班07:45</Text></View>

        
        </View>
      </View>
    </View>
    </ScrollView>
  );
}
const styleColors = StyleSheet.create({
  warnText:{
    color:'#ff7e00',
  },
  blackText:{
    color:'#101010',
  },
});
const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: 'white',
    margin: 7,
  },
  // 顶部
  top: {
    height: 60,
    borderBottomWidth: 1,
    borderBlockColor: '#ECECEC',
    display: 'flex',
    flexDirection: 'row',
  },
  topIcon: {
    width: 42,
    height: 42,
    backgroundColor: '#007AF6',
    borderRadius: 21,
    marginLeft: 12,
    marginRight: 12,
  },
  topIconText: {
    textAlign: 'center',
    lineHeight: 42,
    color: 'white',
    fontSize: 16,
  },

  topNameText: {
    color: '#101010',
    fontSize: 16,
  },

  topPositionText: {
    color: '#848484',
    fontSize: 13,
    marginTop: 6,
  },
  // 中间
  middle: {
    height: 358,
    display: 'flex',
    alignItems: 'center',
  },
  prompt: {
    height: 25,
    marginTop: 40,
  },
  promptText: {
    color: '#60AB47',
    fontSize: 18,
    fontWeight:'bold',
  },
  location: {
    height: 22,
    marginTop: 10,
    display:'flex',
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
  },
  locationIconContain:{
    backgroundColor:'#20c43c',
    width:16,
    height:16,
    lineHeight:16,
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:8,
    marginRight:2,
  },
  locationIcon:{
    fontFamily: 'iconfont',
    color:'white',
    fontSize:10,
  },
  locationText: {
    color: '#60AB47',
    fontSize:12,
  },
  clockIn: {
    marginTop: 44,
    height: 130,
    width: 130,
    backgroundColor: '#007AF6',
    borderRadius: 65,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 4,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  clockInText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  // 底部
  bottom: {},
  bottomStatistics: {
    height: 36,
    backgroundColor: '#FBFBFB',
    borderWidth: 1,
    borderColor: '#F2F2F2',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft:30,
    paddingRight:30,
    alignItems:'center',
    borderWidth:1
  },
  statisticsItem:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
  },
  bottomDetails:{
    display:'flex',
    flexDirection:'row',
    flexWrap:'wrap',
    paddingLeft:'16%',
    marginTop:10,
    paddingBottom:10,
  },
  bottomDetailItem:{
    width:'50%',
    height:20,
    marginTop:8,
    display:'flex',
    flexDirection:'row',
    alignItems:'center',

  },  
  bottomDetailItemIcon:{
    fontFamily: 'iconfont',
    color:'white',
    fontSize:10,
  },
  bottomDetailItemIconContain:{
    backgroundColor:'#20c43c',
    width:16,
    height:16,
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:8,
    marginRight:2,
  },
});
