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
      style={{position: 'relative', height: 240, backgroundColor: 'skyblue'}}>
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
              backgroundColor: 'pink',
              height: 100,
            }}>
            <Text>代还款</Text>
            <Text>代还款</Text>
            <Text>代还款</Text>
          </View>
          <Text style={{marginTop:20}}>借款总额</Text>
        </View>
      </View>

      <View
        style={{
          position: 'absolute',
          height: 200,
          width: 200,
          top: 100,
          left: 80,
        }}>
        <Text style={{fontSize: 13, color: '#007AF6'}}>借款总额309</Text>
      </View>
    </View>
  );
};

export default function MyLoan({navigation, route}) {
  return (
    <View style={{flex: 1}}>
      <Text>我的借款</Text>
      <RingChart normal={20} abnormal={10} type="天"></RingChart>
    </View>
  );
}

const styles = StyleSheet.create({});
