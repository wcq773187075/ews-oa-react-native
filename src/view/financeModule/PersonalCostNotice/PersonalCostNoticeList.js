// 随手记列表页
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import SearchInput from '../../component/SearchInput';
import {getMyContract, deleteMyContract} from '../../../request/api/workHour';
import Toast, {useToast} from 'react-native-toast-hybrid';
import Storage from '../../../Storage';
import {getPersonalCostNotice} from '../../../request/api/financeModule/componentApi';
import { cleanSingle } from 'react-native-image-crop-picker';

export default function PersonalCostNoticeList({navigation, route}) {
  const toast = useToast();



  // 输入框查询
  const getListByName = async()  => {
    const userInfoDetail = await Storage.get('userInfo');
    const userId = userInfoDetail.id;
    let params = {
      page: 1,
      size: 999,
      query: [
        {
          type:'aggregation',
          relation:'OR',
          filterList:[
            // {
            //   fieldName: 'contractName',
            //   value: name,
            //   operator: 'LIKE',
            // },
            // {
            //   fieldName: 'contractCode',
            //   value: name,
            //   operator: 'LIKE',
            // },
          ]
        },
         {
          fieldName: 'userId',
          value: userId,
          operator: 'EQ',
        },
        {
          fieldName: 'invalidStatus',
          value: true,
          operator: 'EQ',
        },
      ],
    };
    let res = await getPersonalCostNotice(params);
    if (res.data.success) {
      console.log('返回数据', JSON.stringify(res.data.data.result));
      handleListShow(res.data.data.result)
    } else {
      Alert.alert('提示', res.data.msg);
    }
  };

  // 把数据处理成列表能够展示的结构
  const handleListShow = (arr)=>{
    arr.forEach(item => {
      let itemDetailData = item.costVars.detailData
      console.log('xxxxx',itemDetailData)
      let costType = itemDetailData.find(item=>{return item.label == '费用类型'})
      let amount = itemDetailData.find(item=>{return item.label == '金额'})
      if(!amount){
        amount = itemDetailData.find(item=>{return item.label == '消费金额'})
      }
      if(!amount){
        amount = itemDetailData.find(item=>{return item.label == '费用金额'})
      }
      let costDate = itemDetailData.find(item=>{return item.label == '日期'|| item.label == '费用日期'|| item.label == '消费日期'})
      // if(!costDate){
      //   costDate = itemDetailData.find(item=>{return item.label == '消费日期'})
      // }
      let reason = itemDetailData.find(item=>{return item.label == '消费事由'})
      if(!reason){
        reason={value:""}
      }
      if(!amount){
        amount={value:"0"}
      }
      // console.log("sssssssssssssssssssssssssssss",amount)
      // console.log("sssssssssssssssssssssssssssss",costDate)
      item.listShow = {
        costType:costType.value,
        amount:amount.value,
        costDate:costDate.value,
        reason:reason.value,
      }
      item.isSelected = false
    });
    console.log('arr',JSON.stringify(arr));

    setCallData(arr)
  }

  useEffect(() => {
    getListByName();
  }, []);

  const [callData, setCallData] = useState([
  ]);

  const [selectedAmount, setSelectedAmount] = useState(0);

  useEffect(()=>{
    let money = callData.reduce((pre,now)=>{
      if(now.isSelected == true){
        return parseFloat(pre) +parseFloat(now.listShow.amount)
      }else{
        return pre
      }
    },0)
    setSelectedAmount(money)
    // TODO数据变化时，自动计算金额
  },[callData])
  
  // 点击切换选中状态
  const handleSelect = selectedItem => {
    setCallData(pre => {
      pre.find(item=>{
        if(item.id == selectedItem.id ){
          item.isSelected = !item.isSelected
        }
      })
      console.log(pre);
      return [...pre];
    });
  };

  // 点击编辑
  const touchEdit = item =>{
    navigation.replace('ConsumptionDetails',{
      formData:item.costVars.formData,
      editId:item.costVars.id,
      type:'PersonalCostNoticeListEdit',
      fromType: 'PersonalCostNoticeList',
      PersonalCostNoticeListItemData:item
    })
  }





  // 提交
  const toSubmit = () => {

  };

  const handleTouchItem = () => {
    navigation.replace('CostType', {
      fromType: 'PersonalCostNoticeList',
      
    });
  };

  // 点击发起报销
  const handleEdit = () => {
    // 拿到处理好的消费明细，跳转到新增财务申请页面，在消费明细组件写逻辑
    let selected = callData.filter(item=>{return item.isSelected == true})
    let result = selected.map(item=>{return item.costVars})
    if(!selected.length){
      Toast.info('请选择费用明细')
      return
    }


    navigation.replace('FeeApplication', {
      type: 'PersonalCostNoticeList',
      data:selected
    });
  };






  function BottomButton(props) {
    return (
      <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
        <View style={styleSubmitButton.containerEdit}>
          <Text>共{selectedAmount}元</Text>
          <TouchableOpacity
            style={styleSubmitButton.buttonEdit}
            onPress={() => {
              handleEdit();
            }}>
            <Text style={styleSubmitButton.buttonText}>发起报销</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styleSubmitButton.buttonEdit}
            onPress={() => {
              handleTouchItem();
            }}>
            <Text style={styleSubmitButton.buttonText}>记费用</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView edges={['bottom']} style={{flex: 1}}>
      {/* <SearchInput
        placeholder={'搜索项目名称或编号'}

        onChangeText={name => {
          setName(name);
        }}></SearchInput> */}

      <ScrollView style={[styles.contentBox]}>
        {callData && callData.length
          ? callData.map((item, index) => {
              return (
                <View style={styles.itemBox} key={item.id}>
                  <View style={{display: 'flex', flexDirection: 'row'}}>
                    <View style={{paddingTop: 7}}>
                      <TouchableOpacity
                        onPress={() => {
                          // handleSetDeletes(item);
                          handleSelect(item)
                        }}
                       >
                        {item.isSelected ? (
                          <Text style={styles.actived}>{'\ue6cc'}</Text>
                        ) : (
                          <View style={styles.notActive}></View>
                        )}
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={() => {touchEdit(item)}} style={{flex: 1}}>
                      <View style={{display:'flex',flexDirection:'row',justifyContent:'space-between'}}>
                      <Text
                        style={{fontSize: 15, color: '#101010', lineHeight: 30,fontWeight:700}}
                        numberOfLines={1}
                        ellipsizeMode="tail">
                        {item.listShow.costType}
                      </Text>
                      <Text
                        style={{fontSize: 15, color: '#101010', lineHeight: 30,fontWeight:700}}
                        numberOfLines={1}
                        ellipsizeMode="tail">
                        {item.listShow.amount}元
                      </Text>
                      </View>
                     
                      <Text
                        style={{
                          fontSize: 14,
                          color: '#7B7B7B',
                          lineHeight: 28,
                        }}>
                          消费日期：{item.listShow.costDate}

                      </Text>
                      <Text
                        style={{
                          fontSize: 14,
                          color: '#7B7B7B',
                          lineHeight: 28,
                        }}>
                          消费事由：{item.listShow.reason||'无'}

                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          : <Text style={{textAlign:'center',marginTop:40,fontSize:16}}>暂无数据</Text>}
        <View style={{height: 100}}></View>
      </ScrollView>
      <BottomButton
          toSubmit={() => {
            toSubmit();
          }}
        />
    </SafeAreaView>
  );
}

const styleSubmitButton = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'pink',
    backgroundColor: 'white',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 10,
  },
  button: {
    backgroundColor: '#007eff',
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // 编辑样式
  containerEdit: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonEdit: {
    backgroundColor: '#007eff',
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: 100,
  },
});

const styles = StyleSheet.create({
  contentBox: {
    paddingVertical: 10,
    backgroundColor: '#fff',
    padding: 8,
  },

  // 修改
  searchBox: {
    minHeight: 56,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginVertical: 10,
  },
  input: {
    height: 36,
    borderColor: '#F0F0F0',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10,
  },
  crumbBox: {
    fontSize: 14,
    marginTop: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  curmbItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  crumb: {
    color: '#007FFF',
  },
  crumbIcon: {
    marginHorizontal: 5,
  },
  cellItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 63,
  },
  surname: {
    width: 30,
    height: 30,
    lineHeight: 30,
    backgroundColor: '#007BF6',
    color: '#fff',
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  nameBox: {
    marginLeft: 10,
    fontSize: 16,
    color: '#000',
  },
  folder: {
    fontFamily: 'iconfont',
    color: '#007EFF',
    fontSize: 20,
    backgroundColor: '#E3F1FF',
    height: 30,
    width: 30,
    lineHeight: 30,
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  itemBox: {
    marginHorizontal: 10,
    height: 100,
    borderBottomWidth: 1,
    borderColor: '#EAEAEA',
    paddingVertical: 10,
    paddingHorizontal: 2,
  },
  checkBox: {
    height: 63,
    // backgroundColor:'yellow',
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 20,
  },
  radioNoActive: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 12,
    marginRight: 10,
  },
  radioOnActive: {
    width: 24,
    height: 24,
    borderColor: '#BBBBBB',
    borderRadius: 12,
    marginRight: 10,
    backgroundColor: '#287eee',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftEmpty: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  notActive: {
    width: 16,
    height: 16,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E2E2E2',
    marginRight: 10,
    borderRadius:4,
  },
  actived: {
    width: 16,
    height: 16,
    backgroundColor: '#007cfd',
    marginRight: 10,
    fontFamily: 'iconfont',
    color: 'white',
    textAlignVertical: 'center',
    textAlign: 'center',
    borderRadius:4,
  },
});
