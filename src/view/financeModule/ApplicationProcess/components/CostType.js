// 费用类型选择页面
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
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { BackHandler } from 'react-native';
import { getCostTypeList } from '../../../../request/api/financeModule/componentApi';
import Toast from 'react-native-toast-hybrid';
import { types } from 'react-native-document-picker';

let parentIds = []

export default function CostType({navigation, route}) {
  const TypeItem = ({index,data}) => {

    const handleTouchCostTypeItem = ()=>{
      if(data.leaf == false){
        // 如果不是子节点,则进入该节点的下一级
        parentIds = [...parentIds,data.costCode]
        getList()
      }else{
        if(!data.relateMobileFormPath){
          Toast.error('无此表单')
          return
        }
        let fromType=route.params.fromType;
        if(!fromType){
          fromType='ConsumptionTypeInfo'
        }
        // 如果是子节点，则直接跳转到该组件+
        navigation.replace('ConsumptionDetails', {
          type:'ConsumptionTypeInfo',
          fromType:fromType,
          data
        });
      }
    }

    return (
      <View>
        <TouchableOpacity
        style={itemStyles.contain}
        onPress={() => {
          handleTouchCostTypeItem()
        }}>
        <View style={itemStyles.iconLeft}>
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
          <Text style={{color: '#101010', fontSize: 16}}>{data.costName}</Text>
          {data.leaf==false?(<Text
            style={{
              fontSize: 16,
              fontFamily: 'iconfont',
              textAlign: 'center',
            }}>
            {'\ue66b'}
          </Text>):null}
          
        </View>
      </TouchableOpacity>
      {/* <SpliteLine></SpliteLine> */}
      </View>
      
    );
  };

  const [data, setData] = useState([{}, {},{}, {},{}, {}]);
  const isFocused = useIsFocused();
  useEffect(() => {
    const backAction = () => {
      // 在此添加你希望执行的逻辑，例如弹出确认对话框等

      // 返回false以允许默认的返回行为
      console.log("ssssssssssssssssss",parentIds)
      if(parentIds.length == 1){
        return false
      }
      // 如果不在第一级则查询上一级的接口，并且不可以返回上一页
      parentIds.pop()
      console.log("ssssssssssssssssss")
      getList()

      return true;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

    // 当页面失去焦点时，移除返回事件监听器
    return () => {
      backHandler.remove();
    };
  }, [isFocused]); // 使用isFocused作为依赖项以确保页面焦点变化时重新注册或移除事件监听器

  const goToNextScreen = () => {
    navigation.navigate('NextScreen'); // 使用navigate进行页面跳转
  };


  

  const getList = async()=>{

    let costCode=null;
    if(parentIds.length>0){
      costCode= parentIds[parentIds.length-1]
    }
   console.log("type:",costCode)
   if(costCode){
  
    setData(pre=>{
      console.log(pre)
      const constTypeList= pre.filter(e=>e.costCode==costCode);
    //   console.log(constTypeList)

    // console.log(constTypeList[0].children)
    if(constTypeList.length>0){
      return constTypeList[0].children
    }
    return pre;
     

    })
    return;

   }
    let query = [
      {
        fieldName:'costCode',
        operator:'LIKE',
        value:costCode
      },
      {
        fieldName:'enabled',
        operator:'EQ',
        value:true
      }
    ]
    const res = await getCostTypeList(query)
    if(res.data.success){
      console.log("11111111",res.data.data)
      setData(res.data.data)
    }else{
      Toast.error(res.data.msg)
    }
  }

  const init =async ()=>{
    parentIds = [null]
    console.log('222222222222')
    await getList()
    parentIds = [route.params.type]
    await getList();
  }

  useEffect(()=>{
    init()
  },[])

  return (
    <View style={{flex: 1}}>
      <ScrollView style={styles.contentBody}>
        {data.length ? (
          <View>
            {data.map((item, index) => {
              return <TypeItem key={index} data={item}/>;
            })}
          </View>
        ) : null}
      </ScrollView>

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

const itemStyles = StyleSheet.create({
  contain: {
    height: 60,
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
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
