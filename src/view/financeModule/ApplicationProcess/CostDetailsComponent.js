import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
} from 'react-native';
import SpliteLine from '../../component/SpliteLine';
import {useNavigation} from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';

const CostDetailsComponent = ({
  value,
  placeholder,
  onConfirm,
  format,
  disabled,
  filedName,
  label
}) => {
  const navigation = useNavigation();
  const route = useRoute();

  const [data, setData] = useState([]);


  //   双向绑定55
  useEffect(() => {}, [value]);


  const handleToSelect = () => {
    navigation.navigate('ToDoListComponentPage', {
      fieldsName: filedName,
    });
  };

  useEffect(() => {

    // 如果是从关联审批单页面来的
    if (
      route.params&&route.params.type == 'associatedApproval' 
    ) {
      // 防止有多个关联审批的情况
      if(filedName == route.params.fieldName){
        // console.log('回来了');
        // console.log(JSON.stringify(route.params));
        console.log('当前进入了');
        // TODO这里要做去重操作
        const array1 = data
        
        const array2 = route.params.selectedItems
        
        // 创建一个集合来存储array1中的id
        const idsInArray1 = new Set(array1.map(item => item.id));
        
        // 过滤掉array2中在array1中已存在的id
        const filteredArray2 = array2.filter(item => !idsInArray1.has(item.id));
        
        // 将不重复的元素拼接到array1上
        const resultArray  = [...array1, ...filteredArray2];
        setData(resultArray)
      }

    }
  }, [route.params]);

  // 删除选中
  const handleDelete = (item)=>{
    setData(pre=>{
      return [...pre.filter(itemC=>{
        return item.id != itemC.id
      })]
    })
  }


  const ApprovalItem = ({item})=>{
    const handleToDetail = ()=>{
      navigation.navigate('ApplyInfo', {
        id: item.id,
        taskId: item.taskId,
        category: item.category,
        title:item.itemTitle,
        backPath: 'ApplyAdd',
        pageType:'detail',
      })
    }
    return (<TouchableOpacity style={stylesApprol.contain} onPress={()=>{handleToDetail()}}>
      <Text numberOfLines={1} ellipsizeMode="tail" style={stylesApprol.title}>{item.itemTitle}</Text>
      <Text style={{}}></Text>
      <TouchableOpacity onPress={()=>{handleDelete(item)}}><Text
              style={{
                fontSize: 16,
                paddingRight: 10,
                paddingLeft: 15,
                fontFamily: 'iconfont',
              }}>
              {'\ue678'}
            </Text></TouchableOpacity>
    </TouchableOpacity>)
  }

  return (
    <View>
      <View style={[styles.background]}>
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row'}}>
            <Text style={styles.lableFont}>{label}</Text>
            <Text style={{color: 'red', width: 8}}>{'*'}</Text>
          </View>
          <TouchableOpacity
            style={styles.picker}
            onPress={() => {
              handleToSelect();
            }}>
            <Text
              style={{
                padding: Platform.OS == 'ios' ? 15 : 10,
                paddingLeft: 24,
                flex: 1,
                fontSize: 16,
                color: '#ccc',
              }}>
            </Text>
            <Text
              style={{
                paddingHorizontal:15,
                paddingVertical:6,
                borderColor:'#007BF6',
                color:'#007BF6',
                borderWidth:1,
                borderRadius:4,
                marginRight:10,
                textAlignVertical:'center'
              }}>
              添加消费
            </Text>
          </TouchableOpacity>
        </View>
        <SpliteLine style={styles.line} lineStyle={styles.lineStyle}></SpliteLine>
        {/* 合计总额 */}
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row'}}>
            <Text style={[styles.lableFont,{color:'#101010',fontWeight:700}]}>合计总额</Text>
            <Text style={{color: 'red', width: 8}}>{'*'}</Text>
          </View>
          <View
            style={styles.picker}
            >
            <Text
              style={{
                padding: Platform.OS == 'ios' ? 15 : 10,
                paddingLeft: 24,
                flex: 1,
                fontSize: 16,
                color: '#ccc',
              }}>
            </Text>
            <Text
              style={{
                paddingHorizontal:15,
                paddingVertical:6,
                textAlignVertical:'center',
                color:'#F77B01',
                fontWeight:700
              }}>
              140.00元
            </Text>
          </View>
        </View>
        <SpliteLine style={styles.line} lineStyle={styles.lineStyle}></SpliteLine>

        {/* 选中的数据 */}
          {data.length?(
            <View style={{paddingHorizontal:20,paddingBottom:20}}>
              {data.map(item=>{
                return (
                  <ApprovalItem item={item}></ApprovalItem>
                )
              })}
            </View>
          ):null}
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
  lineStyle:{
    borderStyle: 'dashed',
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    flex: 1,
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
});

const stylesApprol = StyleSheet.create({
  contain:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    backgroundColor:'#f8f8f8',
    marginTop:10,
    height:40,
    alignItems:'center',
    paddingLeft:10
  },
  title:{
    width:180,
  }
})
