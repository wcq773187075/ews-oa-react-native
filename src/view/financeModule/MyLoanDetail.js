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

const RingChart = ({normal, abnormal, type}) => {
  const [data, setData] = useState([
    {
      key: 2,
      value: normal,
      svg: {fill: '#007af6'},
      arc: {cornerRadius: 5},
    },
    {
      key: 1,
      value: abnormal,
      svg: {fill: '#ff6d6d'},
      arc: {cornerRadius: 5},
    },
  ]);

  useEffect(() => {
    let normalCount = normal;
    let abnormalCount = abnormal;
    if (!normal && !abnormal) {
      normalCount = 1;
      abnormalCount = 1;
    }
    setData([
      {
        key: 3,
        value: normalCount,
        svg: {fill: '#4a9799'},
        arc: {cornerRadius: 5},
        title: '待还款',
      },
      {
        key: 2,
        value: normalCount,
        svg: {fill: '#81c5e5'},
        arc: {cornerRadius: 5},
        title: '还款中',
      },
      {
        key: 1,
        value: abnormalCount,
        svg: {fill: '#7bd4a6'},
        arc: {cornerRadius: 5},
        title: '已还款',
      },
    ]);
  }, [normal, abnormal]);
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
                待还款{' '}
              </Text>
              <Text>9 </Text>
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
                还款中{' '}
              </Text>
              <Text>9 </Text>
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
                已还款{' '}
              </Text>
              <Text>9 </Text>
            </View>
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
        <Text style={{fontSize: 13, color: '#007AF6'}}>借款总额309</Text>
      </View>
    </View>
  );
};

export default function MyLoanDetail({navigation, route}) {
  const DetailItem = () => {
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
              <Text style={{color: '#2e2f33'}}>林嘉徐</Text>
              <Text style={{color: '#5c676d'}}>获得借款</Text>
            </View>
            <Text style={{color: '#2e2f33', fontSize: 12}}>+196</Text>
          </View>
          <Text style={{color: '#c4c4c4', marginVertical: 4}}>2024-07-24</Text>
          <View>
            <TouchableOpacity style={{backgroundColor: '#f8f8f8', padding: 10}}>
              <Text
                style={{
                  fontFamily: 'iconfont',
                  color: '#6c819d',
                  fontSize: 16,
                }}>
                {'\ue6a7'}烧烤
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <SpliteLine style={{}}></SpliteLine>
      </View>
    );
  };

  const OperatorHistory = ({}) => {
    return (
      <View style={{backgroundColor: 'white', paddingHorizontal: 16,marginTop:20,paddingVertical:20}}>
        <Text style={{color: '#252b3a', fontSize: 16, fontWeight: 600}}>
          操作历史
        </Text>
        <View style={{paddingLeft: 6}}>
          <DetailItem />
          <DetailItem />
          <DetailItem />
        </View>
      </View>
    );
  };

  const RepaymentReview = ({}) => {
    return (
      <View style={{backgroundColor: 'white', paddingHorizontal: 16,marginTop:20,paddingVertical:20}}>
        <Text style={{color: '#252b3a', fontSize: 16, fontWeight: 600}}>
          还款审核
        </Text>
        <View style={{paddingLeft: 6}}>
          <DetailItem />
          <DetailItem />
          <DetailItem />
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={{flex: 1}}>
      <RingChart normal={20} abnormal={10} type="天"></RingChart>
      {/* 详情信息 */}
      <View style={styles.detailContain}>
        <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>单号：</Text>

          <Text style={styles.detailContainItemValue}>J54584</Text>
        </View>
        <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>状态</Text>

          <Text style={styles.detailContainItemValue}>J54584</Text>
        </View>
        <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>来源：</Text>
          <Text style={styles.detailContainItemValue}>J54584</Text>
        </View>
        <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>还款期限：</Text>
          <Text style={styles.detailContainItemValue}>J54584</Text>
        </View>
      </View>
      {/* 操作历史 */}
      <OperatorHistory />
      {/* 还款审核 */}
      <RepaymentReview/>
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
    width: 100,
    color: '#5f6166',
  },
});
