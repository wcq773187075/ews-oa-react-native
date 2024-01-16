// 请假申请

import {
  Text,
  View,
  Button,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {useState, useRef} from 'react';
import {Badge} from 'react-native-paper';
import SpliteLine from '../../component/SpliteLine';
import DocumentPicker from 'react-native-document-picker';


const pickDocument = async () => {
  try {
    const res = await DocumentPicker.pick({
      type: [DocumentPicker.types.allFiles], // 可选择的文件类型
    });
    
    // 在此处处理选定的文件，例如上传至服务器等逻辑
    console.log(res);
  } catch (err) {
    if (DocumentPicker.isCancel(err)) {
      // 用户取消了选择
      console.log('用户取消了文件选择');
    } else {
      // 其他错误处理
      console.log('选择文件出错：', err);
    }
  }
};

export default function LeaveApplication({navigation}) {
  const [selectedValue, setSelectedValue] = useState('');
  const [formValue, setFormValue] = useState({
    day: '',
    remark: '',
  });
  const pickerRef = useRef();

  const test = () => {
    // pickerRef.current.focus();
    pickDocument();
  };
  return (
    <ScrollView style={(flex = 1)}>
      {/* 表单start */}
      <View>
        {/* 请假类型 */}
        <TouchableOpacity style={styles.formItem} onPress={() => test()}>
          <Text style={styles.formItemTitleText}>请假类型</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        {/* 开始时间 */}
        <TouchableOpacity
          style={[styles.formItem, {marginTop: 10}]}
          onPress={() => test()}>
          <Text style={styles.formItemTitleText}>开始时间</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        <SpliteLine
          lineStyle={{width: '90%'}}
          contentStyle={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
          }}></SpliteLine>

        {/* 结束时间 */}
        <TouchableOpacity style={styles.formItem} onPress={() => test()}>
          <Text style={styles.formItemTitleText}>结束时间</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        {/* 请假时长 */}
        <View style={styles.formItem}>
          <Text style={styles.formItemTitleText}>请假时长</Text>
          <View style={styles.formItemTitleText}>
            <TextInput
              style={{
                height: 40,
                width: 60,
                borderColor: '#888888',
                borderWidth: 1,
              }}
              placeholder="请输入"
              onChangeText={text =>
                setFormValue({...formValue, day: text.replace(/[^0-9]/g, '')})
              }
            />
            <Text>天</Text>
          </View>
        </View>
        {/* 请假事由 */}
        <View style={{backgroundColor: 'white', padding: 20, marginTop: 10}}>
          <Text style={styles.formItemTitleText}>请假事由</Text>
          <TextInput
            style={{
              height: 60,
              borderColor: '#888888',
              borderWidth: 1,
              marginTop: 10,
            }}
            placeholder="请输入请假事由"
            onChangeText={text => setFormValue({...formValue, remark: text})}
          />
        </View>
        {/* 附件说明 */}
        <TouchableOpacity style={[styles.formItem,{marginTop:10}]} onPress={() => test()}>
          <Text style={styles.formItemTitleText}>附件说明</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
      </View>

      {/* 表单end */}

      {/* 选择框，不用管 */}
      <View style={{opacity: 0, height: 0, position: 'fixed', bottom: 0}}>
        <Picker
          ref={pickerRef}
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
  formItemTitleText: {
    color: '#101010',
    fontSize: 16,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  formItemValueTextNotHave: {
    color: '#888888',
    fontSize: 16,
  },
});
