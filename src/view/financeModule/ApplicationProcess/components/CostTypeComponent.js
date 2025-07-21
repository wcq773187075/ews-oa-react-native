// 费用类型组件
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

const CostDetailsComponent = ({
  value,
  placeholder,
  onConfirm,
  format,
  disabled,
  filedName,
  label,
  fromType,
}) => {
  const navigation = useNavigation();
  const route = useRoute();

  const [consumptionTypeInfo, setConsumptionTypeInfo] = useState(null);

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
    navigation.replace('CostType', {fromType:fromType});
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
          <View style={[itemStyles.iconLeft,{backgroundColor:consumptionTypeInfo&&consumptionTypeInfo.iconColor?consumptionTypeInfo.iconColor:'#e1d8e6'}]}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: 'iconfont',
                textAlign: 'center',
                color: 'white',
              }}>
              {'\ue697'}
            </Text>
          </View>
          <View style={itemStyles.textContent}>
            <Text style={{color: '#101010', fontSize: 16}}>
              {consumptionTypeInfo ? consumptionTypeInfo.label : ''}
            </Text>
            {!disabled&&<Text
              style={{
                fontSize: 20,
                fontFamily: 'iconfont',
                textAlign: 'center',
                color: '#999999',
              }}>
              {'\ue6ea'}
            </Text>}
          </View>
        </TouchableOpacity>
        {/* <TouchableOpacity style={styles.select} onPress={()=>{
          navigation.navigate('CostType')
        }}>
          <Text style={{fontSize:16,color:'#C9C9C9'}}>请选择</Text>
          <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20,  }} >{'\ue6ea'}</Text>

        </TouchableOpacity> */}
        {/* 选中的数据 */}
        {/* {data.length?(
            <View>
                {data.map((item,index)=>{
                    return (
                      <Text style={{marginLeft:16}} key={index}>TODO:费用类型组件回显样式</Text>
                    )
                })}
            </View>
          ):null} */}
        {/* 是否展示下划线 */}
        <SpliteLine style={styles.line}></SpliteLine>
      </View>
    </View>
  );
};

export default CostDetailsComponent;

const styles = StyleSheet.create({
  line: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  lineStyle: {
    // borderStyle: 'dashed',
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
