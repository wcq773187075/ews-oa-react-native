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
  return (
    <View style={{flex: 1}}>
      <RingChart normal={20} abnormal={10} type="天"></RingChart>
      {/* 详情信息 */}
      <View style={styles.detailContain}>
        <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>单号：</Text>
        
          <Text>J54584</Text>
        </View>
        <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>状态</Text>

          <Text>J54584</Text>
        </View>
        <View style={styles.detailContainItem}>

          <Text style={styles.detailContainItemLabal}>来源：</Text>
          <Text>J54584</Text>
        </View>
        <View style={styles.detailContainItem}>
          <Text style={styles.detailContainItemLabal}>还款期限：</Text>
          <Text>J54584</Text>
        </View>
      </View>
      {/* 操作历史 */}
      {/* 还款审核 */}
    </View>
  );
}

const styles = StyleSheet.create({
  detailContain:{
    backgroundColor:'white',
    padding:20,
   
  },
  detailContainItem:{
    display:'flex',
    flexDirection:'row',
    marginBottom:6,
  },
  detailContainItemLabal:{
    width:100,
    color:'#939392',
  },
});
