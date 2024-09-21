// 财务——我的借款详情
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
import SpliteLine from '../component/SpliteLine';
import { getMyRepayCountDetailByProcessInstanceId } from '../../request/api/financeModule/componentApi';
import { format } from 'date-fns';
import {  getDictName,getDictValueList } from '../../request/api/dict';

const RingChart = ({unrepay, repaying, repaid,total}) => {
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
              <Text>{unrepay}元</Text>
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
              <Text>{repaying}元 </Text>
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
              <Text>{repaid}元 </Text>
            </View>
          </View>
          <View style={{marginTop: 20, display: 'flex', flexDirection: 'row'}}>
            <Text style={{marginRight: 6, color: '#9ea0ad'}}>借款总额 </Text>
            <Text>{total}元</Text>
          </View>
        </View>
      </View>

      <View
        style={{
          position: 'absolute',
          height: 200,
          width: 200,
          top: 90,
          left: 56,
        }}>
        <Text style={{fontSize: 13, color: '#007AF6',width:92,textAlign:'center'}}>借款总额{total}元</Text>
      </View>
    </View>
  );
};

export default function MyLoanDetail({navigation, route}) {
  const [staticData,setStaticData] = useState({
    total:'',
    repaid:'',
    repaying:'',
    unrepay:'',
    repayApplications:[],//还款记录
    loanApplications:[],//借款记录
  })
  const [dictList, setDictList] = useState([]);

  const getStatic = async()=>{
    const res = await getMyRepayCountDetailByProcessInstanceId(route.params.data.processInstanceId)
    if(res.data.success){
      console.log('详情',JSON.stringify(res.data));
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
    getDict()
  },[route])


  const DetailItemOperatorHistory = ({itemData}) => {
    return (
      <View>
        <View style={{marginVertical: 16}}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{display: 'flex', flexDirection: 'row'}}>
              <Text style={{color: '#2e2f33'}}>{itemData.applicant}</Text>
              <Text style={{color: '#5c676d'}}>获得借款</Text>
            </View>
            <Text style={{color: '#2e2f33', fontSize: 12}}>+{itemData.amount}</Text>
          </View>
          <Text style={{color: '#c4c4c4', marginVertical: 4}}>{format(itemData.borrowTime, 'yyyy年MM月dd日')}</Text>
          <View>
            <TouchableOpacity onPress={()=>{
              navigation.navigate('ApplyInfoFinance', {
                id: itemData.processInstanceId,
                taskId: itemData.taskId,
                pageType: 'detail',
              });
            }} style={{backgroundColor: '#f8f8f8', padding: 10}}>
              <Text
                style={{
                  fontFamily: 'iconfont',
                  color: '#6c819d',
                  fontSize: 16,
                }}>
                {'\ue6a7'}{itemData.loanReason}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <SpliteLine style={{}}></SpliteLine>
      </View>
    );
  };

  const OperatorHistory = ({loanApplications}) => {
    return (
      <View style={{backgroundColor: 'white', paddingHorizontal: 16,marginTop:20,paddingVertical:20}}>
        <Text style={{color: '#252b3a', fontSize: 16, fontWeight: 600}}>
          操作历史
        </Text>
        <View style={{paddingLeft: 6}}>
          {loanApplications.length?(<DetailItemOperatorHistory itemData={loanApplications[0]}/>):null}
          
        </View>
      </View>
    );
  };

  const DetailItemRepaymentReview = ({itemData}) => {
    return (
      <View>
        <View style={{marginVertical: 16}}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{display: 'flex', flexDirection: 'row'}}>
              <Text style={{color: '#2e2f33'}}>{itemData.applicant}</Text>
              <Text style={{color: '#5c676d'}}>还款</Text>
            </View>
            <Text style={{color: '#2e2f33', fontSize: 12}}>-{itemData.repayAmount}</Text>
          </View>
          <Text style={{color: '#c4c4c4', marginVertical: 4}}>{format(itemData.returnTime, 'yyyy年MM月dd日')}</Text>
          <View>
            <TouchableOpacity onPress={()=>{
              navigation.navigate('ApplyInfoFinance', {
                id: itemData.processInstanceId,
                taskId: itemData.taskId,
                pageType: 'detail',
              });
            }} style={{backgroundColor: '#f8f8f8', padding: 10}}>
              <Text
                style={{
                  fontFamily: 'iconfont',
                  color: '#6c819d',
                  fontSize: 16,
                }}>
                {'\ue6a7'}{itemData.itemTitle}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <SpliteLine style={{}}></SpliteLine>
      </View>
    );
  };
  const RepaymentReview = ({repayApplications}) => {
    return (
      <View style={{backgroundColor: 'white', paddingHorizontal: 16,marginTop:20,paddingVertical:20}}>
        <Text style={{color: '#252b3a', fontSize: 16, fontWeight: 600}}>
          还款审核
        </Text>
        <View style={{paddingLeft: 6}}>
          
          {repayApplications.length?(repayApplications.map(item=>{
            return (<DetailItemRepaymentReview itemData={item}/>)
          })):null}
        
        </View>
      </View>
    );
  };

  const getDict = async () => {
    const dicts = await getDictValueList(["loanStatus"])
    setDictList(dicts);
  }

  return (
    <ScrollView style={{flex: 1}}>
      <RingChart unrepay={staticData.unrepay} repaying={staticData.repaying} repaid={staticData.repaid} total={staticData.total} type="天"></RingChart>
      {/* 详情信息 */}
      {staticData.loanApplications.length?(<View style={styles.detailContain}>
        <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>单号：</Text>

          <Text style={styles.detailContainItemValue}>{staticData.loanApplications[0].itemNo}</Text>
        </View>
        <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>状态</Text>

          <Text style={styles.detailContainItemValue}>{getDictName(dictList['loanStatus'], staticData.loanApplications[0].loanStatus)}</Text>
        </View>
        {/* <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>来源：</Text>
          <Text style={styles.detailContainItemValue}>{staticData.loanApplications[0].itemNo}</Text>
        </View> */}
        <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>还款期限：</Text>
          <Text style={styles.detailContainItemValue}>{format(staticData.loanApplications[0].returnTime, 'yyyy年MM月dd日')}</Text>
        </View>
      </View>):null}
      
      {/* 操作历史 */}
      <OperatorHistory loanApplications={staticData.loanApplications} />
      {/* 还款审核 */}
      {(staticData.repayApplications&&staticData.repayApplications.length)?(<RepaymentReview repayApplications={staticData.repayApplications}/>):null}
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  detailContain: {
    backgroundColor: 'white',
    padding: 20,
  },
  detailContainItem: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 6,
  },
  detailContainItemLabal: {
    width: 100,
    color: '#939392',
  },
  detailContainItemValue: {
    width: 200,
    color: '#5f6166',
  },
});
