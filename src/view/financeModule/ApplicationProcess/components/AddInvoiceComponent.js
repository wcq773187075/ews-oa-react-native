import React, {useRef, useState, useEffect,Dimensions} from 'react';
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
import { useRoute } from '@react-navigation/native';
import Modal from 'react-native-modal';

const AddInvoiceComponent = ({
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

  const [data, setData] = useState([{},{},{}]);
  // TODO
  // 1、自动计算合集总额（监听data）
  // 2、删除功能


  //   双向绑定55
  useEffect(() => {}, [value]);


  const handleToSelect = () => {
    navigation.navigate('ConsumptionDetails', {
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
    // TODO，有数据了做上删除操作
    // setData(pre=>{
    //   return [...pre.filter(itemC=>{
    //     return item.id != itemC.id
    //   })]
    // })
  }


  const [isPickerVisible, setIsPickerVisible] = useState(false);
    const [selectValue, setSelectValue] = useState(value);

    const showDatePicker = () => {
        setIsPickerVisible(true);
    };

    const hideDatePicker = () => {
        setIsPickerVisible(false);
    };

    const methods = [{label:'照片',value:'img'},{label:'手动录入',value:'teach'}]
    const DimensionsW = 900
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
              showDatePicker()
            }}>
            <Text
              style={{
                padding: Platform.OS == 'ios' ? 15 : 10,
                paddingLeft: 56,
                flex: 1,
                fontSize: 16,
                color: '#ccc',
              }}>
                请选择
            </Text>
            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20,marginRight:10  }} >{'\ue6ea'}</Text>
    
          </TouchableOpacity>
        </View>
        <SpliteLine style={styles.line} lineStyle={{borderStyle:'dashed'}}></SpliteLine>
        <TouchableOpacity onPress={() => {
              showDatePicker()
            }}>
        <Text style={styles.addButton}>添加发票</Text>

        </TouchableOpacity>
 
  
        {/* 选中的数据 */}
          {data.length?(
            <View>
                {data.map((item,index)=>{
                    return (
                      <Text style={{marginLeft:16}} key={index}>TODO:发票</Text>
                    )
                })}
            </View>
          ):null}
        {/* 是否展示下划线 */}
        <SpliteLine style={styles.line}></SpliteLine>

        {/* 使用Modal包裹日期选择器 */}
        <Modal isVisible={isPickerVisible} onBackdropPress={hideDatePicker} style={{ margin: 0 }}>
                <View style={{ backgroundColor: '#fff', padding: 0, position: 'absolute', bottom: 0, right: 0, left: 0 }}>
                    <View style={{height:180,alignItems:"center",justifyContent:'center',paddingBottom:20,marginTop:-10}} >
                    {
                        methods.length>0&&methods.map(item=>{
                            return<TouchableOpacity style={{width:DimensionsW,alignItems:'center',justifyContent:'center',borderBottomColor:"#eee",borderBottomWidth:1,padding:20}} key={item.value} onPress={()=>{
                       
                              }
                                } >

                              <Text style={{fontSize:18,textAlign:'center'}}>{item.label}</Text>
                             

                            </TouchableOpacity>
                            
                        }
                        )

                    }
                    </View>
                </View>
            </Modal>
      </View>
    </View>
  );
};

export default AddInvoiceComponent;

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
    height:50,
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
  select:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    marginLeft:16,
    marginRight:12,
  },
  addButton:{
    height:50,
    textAlign:'center',
    color:'#007BF6',
    textAlignVertical:'center',
    fontWeight:'700',
  },
});

