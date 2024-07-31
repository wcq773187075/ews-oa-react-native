// 财务——费用申请（卡片页面）
import Toast from 'react-native-toast-hybrid';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useState, useEffect} from 'react';
import {
  getApplyList,
  findCategoryByGroupCode,
} from '../../request/api/attendanceClockIn';
 
export default function FeeApplication({navigation,route}) {
  const [pageFrom, setPageFrom] = useState(null);
  const [pageFromData, setPageFromData] = useState([]);

  const [workCard, setWorkCard] = useState([]);
  const getList = async () => {
    const dictValueList = await findCategoryByGroupCode('cw'); 
    if (dictValueList.data.success) {
      const requestList = dictValueList.data.data.map(item=>{
        return item.groupCode
      }) 
      const res = await getApplyList(requestList);
      if (res.data.success) { 
        const colors = ['#61CB57', '#488DF8', '#EB574D', '#F4B841', '#705FF6'];
        if (res.data.data && res.data.data[0].children && res.data.data[0].children.length && res.data.data[0].children[0].children && res.data.data[0].children[0].children.length) {
          let result = res.data.data[0].children[0].children
          result.forEach((item, index) => {
            item.backgroundColor = colors[index % colors.length];
          });
          setWorkCard(result)
        }
      } else {
        Toast.error(res.data.msg)
      }
   
    } else {
      Toast.error(dictValueList.data.msg);
    }
  };

  // 传入路由名称，跳转
  const navigationGo = (path, appInfo) => () => {
    if (path) {
      navigation.navigate(path, {
        category: appInfo.category,
        title: appInfo.title,
        backPath: 'ApplyFor',
        pageFrom:'PersonalCostNoticeList',
        PersonalCostNoticeListData:pageFromData
      });
    }
  };

  // 如果是从随手记发起报销页面来的
  const handlePersonalCost = () =>{
    setPageFrom('PersonalCostNoticeList')
    setPageFromData(route.params.data)
  }

  useEffect(()=>{
     // 如果是从随手记发起报销页面来的
    if(route.params && route.params.type == 'PersonalCostNoticeList'){
      handlePersonalCost()
    }

  },[route.params])

  // 初始化
  const init = () => {
    getList();
   
  };

  useEffect(() => {
    init();
  }, []);

  return (
    <ScrollView style={{flex: 1}} edges={['bottom']}>
      <View style={styles.container}>
        {/* 循环遍历 */}
        <View>
          <View style={styles.workCard}>
            {/* 每一项 */}
            {workCard.map(item => {
              return (
                <TouchableOpacity
                  onPress={navigationGo('ApplyAddFinance', item)}
                  style={[styles.workCardItem]}
                  key={item.title}>
                  <View
                    style={[
                      styles.workCardIcon,
                      {backgroundColor: item.backgroundColor},
                    ]}>
                    <Text style={styles.workCardIconText}>
                      {String.fromCharCode(parseInt(item.mobileIcon, 16))}
                    </Text>
                  </View>
                  <Text
                    style={styles.workCardTitleText}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    {item.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('FeeApplicationTabs', {
            screen: 'AttendanceManagementInitiated',
          });
        }}>
        <View style={styles.history}>
          <Text style={{color: '#333', fontSize: 16}}>申请历史</Text>
          <Text style={{fontFamily: 'iconfont', color: '#333', fontSize: 16}}>
            {'\ue66b'}
          </Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  history: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    marginTop: 15,
    marginLeft: 10,
    marginRight: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 3,
    overflow: 'hidden',
  },
  container: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingLeft: 10,
    paddingRight: 10,
    backgroundColor: 'white',
    marginTop: 15,
    marginLeft: 10,
    marginRight: 10,
    borderRadius: 3,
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
    fontSize: 18,
  },
  workCardTitleText: {
    color: '#101010',
    marginTop: 4,
    fontSize: 14,
  },
  workCardItem: {
    width: '25%',
    display: 'flex',
    alignItems: 'center',
    marginTop: 25,
  },
});
