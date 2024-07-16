import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import React, {useEffect, useState,useRef} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import FormSelectItem from '../../component/formDesigner/components/FormSelectItem';
import DynamicCostTypeComponentLoader from '../ApplicationProcess/costTypeComponents/index'

export default function ConsumptionDetails({navigation, route}) {
  const [formData, setTheFormData] = useState({title: ''});
  const [pageState, setPageState] = useState('edit'); //add edit

  const [relateMobileFormPath, setRelateMobileFormPath] = useState(null);
  const [consumptionTypeInfo, setConsumptionTypeInfo] = useState(null);

  useEffect(() => {
    // 从消费类型页面跳转过来
    if (route.params.type == 'ConsumptionTypeInfo') {
      // setRelateMobileFormPath(route.params.data.relateMobileFormPath);
      setRelateMobileFormPath('TravelAllowance');
      setConsumptionTypeInfo(route.params.data);
    }
  }, [route.params]);
  const DynamicCostTypeComponentLoaderRef =useRef(null)
  const intervalRef = useRef(null);
  useEffect(()=>{
    // 等待动态组件加载完成后执行组件里的方法初始化
     intervalRef.current = setInterval(()=>{
      if(DynamicCostTypeComponentLoaderRef.current){
        const isRight = DynamicCostTypeComponentLoaderRef.current.toInitData({name:1})
        if(isRight){
          clearInterval(intervalRef.current)
        }
      }
    },500)

    // 在组件卸载或者依赖发生变化时清除定时器
    return () => {
      clearInterval(intervalRef.current);
    };
    
  },[relateMobileFormPath])

  return (
    <View style={{flex: 1}}>
      <ScrollView style={styles.contentBody}>
      <TouchableOpacity onPress={()=>{
        navigation.navigate('SelectCity')
      }}>
            <Text>测试</Text>
          </TouchableOpacity>
        <View>
          {/* 费用类型共用的 */}
          <FormSelectItem
            itemData={{}}
            data={consumptionTypeInfo}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'费用类型'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'CostType'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData({...formData, ['title']: text});
            }}
          />
          {/* 动态组件 */}
          <DynamicCostTypeComponentLoader ref={DynamicCostTypeComponentLoaderRef} relateMobileFormPath={relateMobileFormPath}/>

          <FormSelectItem
            itemData={{}}
            data={formData['costAmount']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'费用金额'}
            rightLabel={'元'}
            placeholder={'请输入'}
            type={'Text'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData({...formData, ['costAmount']: text});
            }}
          />
          <FormSelectItem
            itemData={{}}
            data={formData['title']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'消费日期'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'DatePicker'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData({...formData, ['title']: text});
            }}
          />
          <FormSelectItem
            itemData={{}}
            data={formData['title']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'发票'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'AddInvoice'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData({...formData, ['title']: text});
            }}
          />
          <FormSelectItem
            itemData={{}}
            data={formData['title']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'消费事由'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'TextArea'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData({...formData, ['title']: text});
            }}
          />
          <View style={{marginVertical: 10}}>
            <FormSelectItem
              itemData={{}}
              data={formData['title']}
              disabled={false}
              hasMultiple={false}
              items={[]}
              label={'说明附件'}
              placeholder={'请输入'}
              rightLabel={''}
              type={'Uploader'}
              require={true}
              spliteLine={true}
              onChangeText={text => {
                setTheFormData({...formData, ['title']: text});
              }}
            />
          </View>

          <FormSelectItem
            itemData={{}}
            data={formData['title']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'敏感说明'}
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
      </ScrollView>
      {/* 提交按钮 */}
      <SafeAreaView style={{backgroundColor: 'white'}} edges={['bottom']}>
        {pageState == 'add' ? (
          <View style={styleSubmitButton.container}>
            <TouchableOpacity
              style={styleSubmitButton.button}
              onPress={() => {}}>
              <Text style={styleSubmitButton.buttonText}>保存</Text>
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

