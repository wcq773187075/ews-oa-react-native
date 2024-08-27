// 城市选择组件
import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
} from 'react-native';
import SpliteLine from '../../../component/SpliteLine';
import {useNavigation} from '@react-navigation/native';
import {useRoute} from '@react-navigation/native';

const CitySelectComponent = ({
  value,
  placeholder,
  onConfirm,
  format,
  disabled,
  filedName,
  label,
}) => {
  const navigation = useNavigation();
  const route = useRoute();



  const [consumptionTypeInfo, setConsumptionTypeInfo] = useState(null);
  const [cityLabel, setCityLabel] = useState('');
useEffect(()=>{
  if(consumptionTypeInfo ){
    let title = consumptionTypeInfo.title
    if(consumptionTypeInfo.parentPathName){
      title = consumptionTypeInfo.parentPathName.join('/')
      title = title +'/'+consumptionTypeInfo.title
    }
    // 处理城市名称
    setCityLabel(title)
  }
},[consumptionTypeInfo])
  // TODO
  // 1、自动计算合集总额（监听data）
  // 2、删除功能

  //   双向绑定55
  useEffect(() => {
    if (value) {
      setConsumptionTypeInfo(value);
    }
  }, [value]);

  const handleToSelect = () => {
    if(disabled == true){
      return
    }
    navigation.navigate('SelectCity', {
      pageNavTo:'ConsumptionDetails'
    });
  };

  return (
    <View>
      <View style={[styles.background]}>
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row'}}>
            <Text style={styles.lableFont}>{label}</Text>
            <Text style={{color: 'red', width: 8}}>{'*'}</Text>
          </View>
          <View style={styles.picker}>
            <Text
              style={{
                padding: Platform.OS == 'ios' ? 15 : 10,
                paddingLeft: 24,
                flex: 1,
                fontSize: 16,
                color: '#ccc',
              }}></Text>
          </View>
        </View>

        {/* 请选择 */}
        <TouchableOpacity
          style={itemStyles.contain}
          onPress={() => {
            handleToSelect();
          }}>
     
          <View style={itemStyles.textContent}>
            <Text style={{color: cityLabel?'#101010':'#ccc', fontSize: 16}}>
              {cityLabel ? cityLabel : '请选择'}
            </Text>
            <Text
              style={{
                fontSize: 20,
                fontFamily: 'iconfont',
                textAlign: 'center',
                color: '#999999',
              }}>
              {'\ue6ea'}
            </Text>
          </View>
        </TouchableOpacity>

        {/* 是否展示下划线 */}
        <SpliteLine style={styles.line}></SpliteLine>
      </View>
    </View>
  );
};

export default CitySelectComponent;

const styles = StyleSheet.create({
  line: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  lineStyle: {
    borderStyle: 'dashed',
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    flex: 1,
    height: 50,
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
  container: {
    flex: 1,
  },
  lableFont: {
    color: '#000000',
    fontSize: 16,
  },
  inputIOS: {
    fontSize: 15,
    padding: 15,
  },
  inputAndroid: {
    fontSize: 15,
    padding: 10,
  },
  // 选择样式
  select: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 16,
    marginRight: 12,
  },
});

const itemStyles = StyleSheet.create({
  contain: {
    height: 40,
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingRight: 10,
  },
  iconLeft: {
    width: 26,
    height: 26,
    backgroundColor: '#e1d8e6',
    borderRadius: 13,
    justifyContent: 'center',
  },
  textContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 10,
    flex: 1,
  },
});
