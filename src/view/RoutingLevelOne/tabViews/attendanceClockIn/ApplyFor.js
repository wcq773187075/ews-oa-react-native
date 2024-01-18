// 考勤打卡-申请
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
import {getApplyList} from "../../../../request/api/attendanceClockIn"

export default function ClockIn({navigation}) {
  const [workCard, setWorkCard] = useState([
    {
      icon: 'icon',
      title: '请假',
      path: 'LeaveApplication',
      backgroundColor: '#4c8df3',
    },
    {
      icon: 'icon',
      title: '出差',
      path: 'LeaveApplication',
      backgroundColor: '#f3b852',
    },
    {
      icon: 'icon',
      title: '外出',
      path: 'LeaveApplication',
      backgroundColor: '#e85752',
    },
    {
      icon: 'icon',
      title: '补卡',
      path: 'LeaveApplication',
      backgroundColor: '#68cb61',
    },
    {
      icon: 'icon',
      title: '请假4',
      path: 'LeaveApplication',
      backgroundColor: '#4c8df3',
    },
  ]);
  const getList = async()=>{
    const res =  await getApplyList()
    console.log('99989',res);
  }

  getList()

  // 传入路由名称，跳转
  const navigationGo = path => () => {
    if (path) {
      navigation.navigate(path);
    }
  };

  return (
    <ScrollView style={(flex = 1)}>
      <View style={styles.container}>
        <View style={styles.workCard}>
          {/* 每一项 */}
          {workCard.map(item => {
            return (
              <TouchableOpacity
                onPress={navigationGo(item.path)}
                style={[styles.workCardItem]}
                key={item.title}>
                  <View
                    style={[
                      styles.workCardIcon,
                      {backgroundColor: item.backgroundColor},
                    ]}>
                    <Text style={styles.workCardIconText}>{item.icon}</Text>
                  </View>
                  <Text style={styles.workCardTitleText}>{item.title}</Text>
              </TouchableOpacity>
            );
          })}
          {/* <View style={styles.workCardItem}>
            <View style={styles.workCardIcon}>
              <Text style={styles.workCardIconText}>icon</Text>
            </View>
            <Text>请假</Text>
          </View> */}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'white',
    margin: 7,
  },
  workCard: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  workCardIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#4c8df3',
  },
  workCardIconText: {
    color: 'white',
  },
  workCardTitleText: {
    color: '#101010',
    marginTop: 4,
  },
  workCardItem: {
    width: '25%',
    display: 'flex',
    alignItems: 'center',
    marginTop: 10,
  },
});
