// 财务——我的借款
import Toast from 'react-native-toast-hybrid';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useState, useEffect} from 'react';
import {PieChart} from 'react-native-svg-charts';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import SearchInput from '../component/SearchInput';
import { useNavigation } from '@react-navigation/native';
import { getMyRepayCount } from '../../request/api/financeModule/componentApi';
import { format } from 'date-fns';

const RingChart = ({unrepay, repaying, repaid}) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData([
      {
        key: 3,
        value: unrepay,
        svg: {fill: '#4a9799'},
        arc: {cornerRadius: 5},
        title: '待还款',
      },
      {
        key: 2,
        value: repaying,
        svg: {fill: '#81c5e5'},
        arc: {cornerRadius: 5},
        title: '还款中',
      },
      {
        key: 1,
        value: repaid,
        svg: {fill: '#7bd4a6'},
        arc: {cornerRadius: 5},
        title: '已还款',
      },
    ]);
  }, [unrepay, repaying,repaid]);
  return (
    <View
      style={{
        position: 'relative',
        height: 200,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
      }}>
      <View
        style={{display: 'flex', flexDirection: 'row', alignItems: 'center'}}>
        <PieChart
          style={{height: 200, width: 200}}
          outerRadius={'70%'}
          innerRadius={'54%'}
          data={data}></PieChart>
        <View>
          <View
            style={{
              justifyContent: 'space-between',
              height: 100,
            }}>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: 10,
                  height: 10,
                  backgroundColor: '#499697',
                  borderRadius: 5,
                }}></View>
              <Text style={{marginHorizontal: 6, color: '#9ea0ad'}}>
                待还款{''}
              </Text>
              <Text>{unrepay}</Text>
            </View>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: 10,
                  height: 10,
                  backgroundColor: '#85c5e8',
                  borderRadius: 5,
                }}></View>
              <Text style={{marginHorizontal: 6, color: '#9ea0ad'}}>
                还款中{''}
              </Text>
              <Text>{repaying} </Text>
            </View>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: 10,
                  height: 10,
                  backgroundColor: '#81d5ab',
                  borderRadius: 5,
                }}></View>
              <Text style={{marginHorizontal: 6, color: '#9ea0ad'}}>
                已还款{''}
              </Text>
              <Text>{repaid} </Text>
            </View>
          </View>
          <View style={{marginTop: 20, display: 'flex', flexDirection: 'row'}}>
            <Text style={{marginRight: 6, color: '#9ea0ad'}}>借款总额 </Text>
            <Text>{Number(unrepay)+Number(repaying)+Number(repaid)}</Text>
          </View>
        </View>
      </View>

      <View
        style={{
          position: 'absolute',
          height: 200,
          width: 200,
          top: 90,
          left: 64,
        }}>
        <Text style={{fontSize: 13, color: '#007AF6'}}>借款总额{Number(unrepay)+Number(repaying)+Number(repaid)}</Text>
      </View>
    </View>
  );
};

const TopTab = createMaterialTopTabNavigator();

// 未结清
const Uncleared = ({route}) => {
  const [staticData,setStaticData] = useState({
    unrepay:0,//待还款
    unrepayList:[],//待还款列表
    repaying:0,//还款中
    repayingList:[],//还款中列表
    repaid:0,//已还款
    repaidList:[],//还款中列表
  })

  const getStatic = async()=>{
    const res = await getMyRepayCount()
    if(res.data.success){
      console.log(JSON.stringify(res.data.data));
      setStaticData(res.data.data)
      
    }else{
      Toast.error(res.data.msg)
    }
  }

  const init = ()=>{
    getStatic()
  }

  useEffect(()=>{
    init()
  },[])
  const navigation = useNavigation();
  const handleNavToDetail = ()=>{
    navigation.navigate('MyLoanDetail', {
    });
  }

  const UnclearedItem = ({itemData}) => {
  const navigation = useNavigation();

    const toRepay = (item) =>{
      //TODO： 这里要等有数据了，从数据里取，但现在审批接口报错，没数据，需要做到PC端支付功能，才能和潘哥联调，因为移动端连不了潘哥的。
      //TODO： 还款申请表单里，要关联还款表单字段。
      navigation.navigate('ApplyAddFinance', {
        id: item.id,
        taskId: item.taskId,
        category: item.category,
        title: item.itemTitle,
        pageType:'detail',
        backPath: 'AttendanceManagementTabs',
        showBtns: [  'revoke', 'urging','initiateAgain','myInitiated']
      });
    }

    return (
      <TouchableOpacity
        onPress={()=>{handleNavToDetail()}}
        style={{
          borderWidth: 1,
          borderColor: '#eee',
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems:'center',
          marginBottom: 10,
          marginHorizontal: 10,
          padding: 10,
          borderRadius: 4,
        }}>
        <View style={{flex: 1}}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={{color: '#222b34'}}>{itemData.loanReason}</Text>
            <Text style={{color: '#222b34', fontWeight: 600}}>{itemData.unrepay}</Text>
          </View>

          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 6,
            }}>
            <Text style={{color: '#5b5f63'}}>{format(itemData.returnTime, 'yyyy年MM月dd日')}</Text>
            <Text>待还款</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={()=>{toRepay()}}
          style={{
            height: 36,
            width: 60,
            backgroundColor: '#eeeeee',
            marginLeft: 20,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 4,
          }}>
          <Text style={{color: '#2a2c37'}}>还款</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView
      edges={['bottom']}
      style={{backgroundColor: 'white', minHeight: 600, flex: 1}}>
      <SearchInput
        onSubmitEditing={() => {
          // getListByName()
        }}
        placeholder={'搜索标题或借款单号'}
        // onChangeText={(name) => { setName(name) }}
      />
      <View>
      {staticData.unrepayList.length>0 && staticData.unrepayList.map((item,index)=>{
        return (<UnclearedItem key={index} itemData={item}/>)
      })}
      </View>
      

      


      {/* 占位 */}
      <View style={{height: 300}}></View>
    </ScrollView>
  );
};
// 已结清
const Settled = ({route}) => {
  const navigation = useNavigation();
  const handleNavToDetail = ()=>{
    navigation.navigate('MyLoanDetail', {
    });
  }

  const SettledItem = () => {
    return (
      <TouchableOpacity
        onPress={()=>{handleNavToDetail()}}
        style={{
          borderWidth: 1,
          borderColor: '#eee',
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems:'center',
          marginBottom: 10,
          marginHorizontal: 10,
          padding: 10,
          borderRadius: 4,
        }}>
        <View style={{flex: 1}}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={{color: '#222b34'}}>烧烤</Text>
            <Text style={{color: '#222b34', fontWeight: 600}}>200</Text>
          </View>

          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 6,
            }}>
            <Text style={{color: '#5b5f63'}}>2024年09月12日</Text>
            <Text></Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView
      edges={['bottom']}
      style={{backgroundColor: 'white', minHeight: 600, flex: 1}}>
      <SearchInput
        onSubmitEditing={() => {
          // getListByName()
        }}
        placeholder={'搜索标题或借款单号'}
        // onChangeText={(name) => { setName(name) }}
      />

      <SettledItem />
      <SettledItem />
      <SettledItem />
      <SettledItem />
      <SettledItem />
      <SettledItem />
      <SettledItem />
      <SettledItem />
      {/* 占位 */}
      <View style={{height: 300}}></View>
    </ScrollView>
  );
};
// 顶部tab页
function HomeMaterialTabs({navigation, toggleLoadingVisible, route,staticData}) {
  return (
    <TopTab.Navigator
      screenOptions={{
        tabBarScrollEnabled: false,
        tabBarActiveTintColor: '#007EFF',
        tabBarInactiveTintColor: '#999',
        lazyPreloadDistance: 0,
        lazy: true,
      }}>
      {/* <TopTab.Screen name="未结清">
        {() => (
          <DailyStatistics
            initialParams={{ route }}
            toggleLoadingVisible={value => toggleLoadingVisible(value)}
          />
        )}
      </TopTab.Screen> */}
      <TopTab.Screen
        name="未结清"
        initialParams={{route,staticData}}
        component={Uncleared}
      />
      <TopTab.Screen
        name="已结清"
        initialParams={{route}}
        component={Settled}
      />
    </TopTab.Navigator>
  );
}
export default function MyLoan({navigation, route}) {

  const [staticData,setStaticData] = useState({
    unrepay:0,//待还款
    unrepayList:[],//待还款列表
    repaying:0,//还款中
    repayingList:[],//还款中列表
    repaid:0,//已还款
    repaidList:[],//还款中列表
  })

  const getStatic = async()=>{
    const res = await getMyRepayCount()
    if(res.data.success){
      console.log(JSON.stringify(res.data.data));
      setStaticData(res.data.data)
      
    }else{
      Toast.error(res.data.msg)
    }
  }

  const init = ()=>{
    getStatic()
  }

  useEffect(()=>{
    init()
  },[])


  
  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <RingChart unrepay={staticData.unrepay} repaying={staticData.repaying} repaid={staticData.repaid}></RingChart>
      <HomeMaterialTabs route={route} staticData={staticData}></HomeMaterialTabs>
    </View>
  );
}

const styles = StyleSheet.create({});
