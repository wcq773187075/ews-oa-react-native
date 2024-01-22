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
import {getApplyList} from '../../../../request/api/attendanceClockIn';

export default function ClockIn({navigation}) {
  const [workCard, setWorkCard] = useState([
    // {
    //   title: '德育管理',
    //   process: [
    //     {
    //       icon: 'oaicon-a-5zizhushenqing',
    //       name: '学生资助申请',
    //       path: '10',
    //     },
    //   ],
    // },
    // {
    //   icon: 'icon',
    //   title: '请假',
    //   path: 'LeaveApplication',
    //   backgroundColor: '#4c8df3',
    // },
    // {
    //   icon: 'icon',
    //   title: '出差',
    //   path: 'LeaveApplication',
    //   backgroundColor: '#f3b852',
    // },
    // {
    //   icon: 'icon',
    //   title: '外出',
    //   path: 'LeaveApplication',
    //   backgroundColor: '#e85752',
    // },
    // {
    //   icon: 'icon',
    //   title: '补卡',
    //   path: 'LeaveApplication',
    //   backgroundColor: '#68cb61',
    // },
    // {
    //   icon: 'icon',
    //   title: '请假4',
    //   path: 'LeaveApplication',
    //   backgroundColor: '#4c8df3',
    // },
  ]);
  const getList = async () => {
    const res = await getApplyList();
    if (res.data.success) {
      setWorkCard(res.data.data)
    } else {
      Alert.alert('提示', res.data.msg, [
        {
          text: '确定',
          onPress: () => {},
          style: 'default',
        },
      ]);
    }
  };

  // 传入路由名称，跳转
  const navigationGo = (path,appInfo) => () => {
    console.log('appINfo',appInfo);
    if (path) {
      navigation.navigate(path,{
        category: appInfo.category,
        title:appInfo.name,
        draftVisible:'true',
        itemTitleVisible:'false',
        backPath:'/officemodule/handlingapply/applyhistorylist'
      });
    }
  };



  // 初始化
  const init = () => {
    getList();
  };

  useEffect(() => {
    init();
  }, []);

  return (
    <ScrollView style={(flex = 1)}>
      <View style={styles.container}>
        {/* 循环遍历 */}

        {workCard.map(item => {
          return (
            <View key={item.title}>
              <Text style={styles.groupTitle}>{item.title}</Text>
              <View style={styles.workCard}>
                {/* 每一项 */}
                {item.process.length
                  ? item.process.map(apply => {
                      return (
                        <TouchableOpacity
                          onPress={navigationGo('LeaveApplication',apply)}
                          style={[styles.workCardItem]}
                          key={apply.name}>
                          <View
                            style={[
                              styles.workCardIcon,
                              {backgroundColor: '#4c8df3'},
                            ]}>
                            <Text style={styles.workCardIconText}>
                              {'\ue70b'}
                            </Text>
                          </View>
                          <Text
                            style={styles.workCardTitleText}
                            numberOfLines={1}
                            ellipsizeMode="tail">
                            {apply.name}
                          </Text>
                        </TouchableOpacity>
                      );
                    })
                  : ''}
              </View>
            </View>
          );
        })}

        {/* <View>
          <Text style={styles.groupTitle}>考勤打卡</Text>
          <View style={styles.workCard}>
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
          </View>
        </View> */}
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
  groupTitle: {
    color: '#888888',
    height: 40,
    lineHeight: 40,
    fontSize: 14,
  },
  workCard: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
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
    fontFamily: 'iconfont',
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
