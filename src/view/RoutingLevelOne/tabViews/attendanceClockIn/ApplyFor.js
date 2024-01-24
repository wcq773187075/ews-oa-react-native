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
import {getDictValueList } from "../../../../request/api/dict"


export default function ClockIn({navigation}) {
  const [workCard, setWorkCard] = useState([
  ]);
  const getList = async () => {
    const dictValueList = await getDictValueList([ 'jxglCollection'])
    let requestList = dictValueList.jxglCollection.map(item=>{
      return item.value
    })
    const res = await getApplyList(requestList);
    if (res.data.success) {
      const colors = ['#61CB57', '#488DF8', '#EB574D', '#F4B841', '#705FF6'];
      if(res.data.data &&res.data.data[0]){
        res.data.data[0].process.forEach((item,index) => {
          item.backgroundColor = colors[index % colors.length];
        });
      }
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
    if (path) {
      navigation.navigate(path,{
        category: appInfo.category,
        title:appInfo.name,
        backPath:'ApplyFor'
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
    <ScrollView style={{ flex: 1 }} edges={['bottom']}>
      <View style={styles.container}>
        {/* 循环遍历 */}

        {workCard.map(item => {
          return (
            <View key={item.title}>
              {/* <Text style={styles.groupTitle}>{item.title}</Text> */}
              <View style={styles.workCard}>
                {/* 每一项 */}
                {item.process.length
                  ? item.process.map(apply => {
                      return (
                        <TouchableOpacity
                          onPress={navigationGo('ApplyAdd',apply)}
                          style={[styles.workCardItem]}
                          key={apply.name}>
                          <View
                            style={[
                              styles.workCardIcon,
                              {backgroundColor: apply.backgroundColor},
                            ]}>
                            <Text style={styles.workCardIconText}>
                              {String.fromCharCode(parseInt(apply.mobileIcon, 16))}
                            </Text>
                            {/* {getIcon(apply.mobileIcon)?(<Text style={styles.workCardIconText}>{getIcon(apply.mobileIcon)}</Text>):null} */}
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
    paddingTop: 20,
    paddingBottom: 30,
    paddingLeft: 30,
    paddingRight: 30,
    backgroundColor: 'white',
    marginTop:15,
    marginLeft:10,
    marginRight:10,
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
    fontSize:13,
  },
  workCardItem: {
    width: '25%',
    display: 'flex',
    alignItems: 'center',
    marginTop:25,

  },
});
