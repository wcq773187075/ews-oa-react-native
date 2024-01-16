// 请假申请

import {
  Text,
  View,
  Button,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {useState, useRef} from 'react';
import {Badge} from 'react-native-paper';
import SpliteLine from '../../component/SpliteLine';

export default function LeaveApplication({navigation}) {
  const [selectedValue, setSelectedValue] = useState('');
  const pickerRef = useRef();

  const test = () => {
    pickerRef.current.focus();
  };
  return (
    <ScrollView style={(flex = 1)}>
      {/* 表单start */}
      <View>
        {/* 请假类型 */}
        <TouchableOpacity style={styles.formItem} onPress={() => test()}>
          <Text>请假类型</Text>
          <Text>请选择</Text>
        </TouchableOpacity>
        {/* 开始时间 */}
        <TouchableOpacity style={[styles.formItem,{marginTop:10}]} onPress={() => test()}>
          <Text>开始时间</Text>
          <Text>请选择</Text>
        </TouchableOpacity>
        <SpliteLine lineStyle={{width:'90%'}} contentStyle={{display:'flex',flexDirection:'row',justifyContent:'center'}}></SpliteLine>

        {/* 结束时间 */}
        <TouchableOpacity style={styles.formItem} onPress={() => test()}>
          <Text>结束时间</Text>
          <Text>请选择</Text>
        </TouchableOpacity>
        {/* 请假时长 */}
        <TouchableOpacity style={styles.formItem} onPress={() => test()}>
          <Text>请假时长</Text>
          <Text>天</Text>
        </TouchableOpacity>
      </View>
      {/* 表单end */}

      {/* 选择框，不用管 */}
      <View style={{opacity: 0, height: 0, position: 'fixed', bottom: 0}}>
        <Picker
          ref={pickerRef}
          mode="dropdown"
          selectedValue={selectedValue}
          onValueChange={itemValue => setSelectedValue(itemValue)}>
          <Picker.Item label="Option 1" value="option1" />
          <Picker.Item label="Option 2" value="option2" />
          <Picker.Item label="Option 3" value="option3" />
        </Picker>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  formItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 54,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingLeft: 20,
    paddingRight: 20,
  },
  formItemTitleText:{
    color:'#101010',
  },
});
