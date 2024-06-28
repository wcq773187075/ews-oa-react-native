import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import FormSelectItem from '../component/formDesigner/components/FormSelectItem';
import SpliteLine from '../component/SpliteLine';

export default function ConsumptionDetails({navigation, route}) {
  const [formData, setTheFormData] = useState({title: ''});
  const [pageState, setPageState] = useState('add'); //add edit

  const ReportItem = ()=>{
    return <View>
             <View style={[styles.label]}>
            <View style={{marginRight: 30, flexDirection: 'row'}}>
              <Text style={styles.lableFont}>关联项目</Text>
              <Text style={{color: 'red', width: 8}}>{'*'}</Text>
            </View>
            <TouchableOpacity style={styles.picker} onPress={() => {}}>
              <Text
                style={{
                  padding: Platform.OS == 'ios' ? 15 : 10,
                  paddingLeft: 56,
                  flex: 1,
                  fontSize: 16,
                  color: '#ccc',
                }}></Text>
              <Text
                style={{
                  fontFamily: 'iconfont',
                  color: '#999999',
                  fontSize: 20,
                  marginRight: 10,
                }}>
                {'\ue6ea'}
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.addButtonView}>
            <Text style={styles.addButton}>+ 点击选择所属项目</Text>
          </TouchableOpacity>
          <SpliteLine style={styles.line}></SpliteLine>
          {/* 工作时长 */}
          <View style={[styles.label]}>
            <View style={{marginRight: 30, flexDirection: 'row'}}>
              <Text style={styles.lableFont}>工作时长</Text>
              <Text style={{color: 'red', width: 8}}>{'*'}</Text>
            </View>
            <TouchableOpacity style={styles.picker} onPress={() => {}}>
              <Text
                style={{
                  padding: Platform.OS == 'ios' ? 15 : 10,
                  paddingLeft: 56,
                  flex: 1,
                  fontSize: 16,
                  color: '#ccc',
                }}></Text>
              <Text
                style={{
                  fontFamily: 'iconfont',
                  color: '#999999',
                  fontSize: 20,
                  marginRight: 10,
                }}>
                {'\ue6ea'}
              </Text>
            </TouchableOpacity>
          </View>
          {/* 工作内容 */}
          <FormSelectItem
            itemData={{}}
            data={formData['title']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'工作内容'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'TextArea'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData({...formData, ['title']: text});
            }}
          />
    </View>
  }

  return (
    <View style={{flex: 1}}>
      <ScrollView style={styles.contentBody}>
        <View>
          <FormSelectItem
            itemData={{}}
            data={formData['title']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'工时日期'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'DatePicker'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData({...formData, ['title']: text});
            }}
          />
          <Text style={{paddingHorizontal: 16, paddingVertical: 10}}>
            注：默认扣除午休时间，如中午加班，请自行后延时间。
          </Text>

          <ReportItem/>

   
        </View>
      </ScrollView>
      {/* 提交按钮 */}
      <SafeAreaView style={{backgroundColor: 'white'}} edges={['bottom']}>
        {pageState == 'add' ? (
          <View style={styleSubmitButton.container}>
            <TouchableOpacity
              style={styleSubmitButton.button}
              onPress={() => {}}>
              <Text style={styleSubmitButton.buttonText}>提交</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styleSubmitButton.containerEdit}>
            <TouchableOpacity
              style={styleSubmitButton.cancelButton}
              onPress={() => {}}>
              <Text style={styleSubmitButton.cancelButtonText}>取消</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styleSubmitButton.saveButton}
              onPress={() => {}}>
              <Text style={styleSubmitButton.saveButtonText}>保存</Text>
            </TouchableOpacity>
          </View>
        )}
        {/* 新增的样式 */}

        {/* 编辑时的样式 */}
      </SafeAreaView>
    </View>
  );
}
const styles = StyleSheet.create({
  line: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    flex: 1,
    height: 50,
    backgroundColor: 'white',
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minHeight: 30,
  },
  background: {
    backgroundColor: 'white',
  },
  lableFont: {
    color: '#000000',
    fontSize: 16,
  },
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10,
  },
  // 操作按钮
  controlBox: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOffset: -1,
    shadowOpacity: 0.1,
  },
  control: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
  },
  cancel: {
    color: '#333',
    fontSize: 15,
  },
  save: {
    color: '#007BF6',
    fontSize: 15,
  },
  addButtonView: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: 'white',
  },
  addButton: {
    height: 36,
    textAlign: 'center',
    color: '#007BF6',
    textAlignVertical: 'center',
    width: 335,
    borderWidth: 1,
    borderColor: '#007EFF',
    borderRadius: 4,
  },
});
const styleSubmitButton = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    elevation: 5,
  },
  button: {
    backgroundColor: '#007eff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // 编辑时的样式(取消,保存)
  containerEdit: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    elevation: 5,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    width: 136,
    height: 40,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 4,
    justifyContent: 'center',
  },
  cancelButtonText: {
    color: '#888888',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  saveButton: {
    width: 136,
    height: 40,
    borderWidth: 1,
    borderColor: '#007EFF',
    borderRadius: 4,
    justifyContent: 'center',
    backgroundColor: '#007EFF',
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});
