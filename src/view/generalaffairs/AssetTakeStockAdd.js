// 新增资产盘点
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, TextInput, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import ClassWorkUploadSelectItem from '../moralEdu/component/ClassWorkUploadSelectItem'
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import DetailItem from '../component/DetailItem'
import SpliteLine from '../component/SpliteLine'
import { getDictValueList, getDictName } from '../../request/api/dict'
import Toast from 'react-native-toast-hybrid'
import { el } from 'date-fns/locale'



const AssetTakeStockAdd = ({ navigation, route }) => {
  const [dictList, setDictList] = useState([]);
  const [form, setForm] = useState({})
  const [param, setParam] = useState({
    page: 1,
    size: 1000,
    query: [
      {
        "operator": "LIKE",
        "fieldName": "name",
        "value": ""
      },
      {
        "operator": "EQ",
        "fieldName": "type",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "status",
        "value": null
      }
    ],
    example: {},
    sorters: [
      {
        property: "created",
        direction: "DESC"
      }
    ]
  })
  const getDict = async () => {
    const dicts = await getDictValueList(["propertyStatus", "propertyType", "propertyCheckStatus"])
    setDictList(dicts);
  }
  useEffect(() => {
    getDict();
  }, [])
  useEffect(()=>{
    if(route.params&&route.params.data&&route.params.data.value){
      console.log('route.params.data-------',route.params.data.value)
      let codeData = route.params.data.value
      // let codeData = '3647b228-1566-4ebb-b0a4-cbfdb65a441d'
      apiGet(Api.asset.assetInfo + codeData).then(res => {
        if(res.data.success){
          let resData = res.data.data
          console.log(res)
          setAssetInfo(resData)
          setForm({ ...form, propertyId: codeData,beforeNum: resData.count  })
        }else{
          Toast.info('没有相关的资产信息！')
        }
       
      })
    }
  },[route.params])
  const [selectData, setSelectData] = useState([])
  const getAssetList = () => {
    apiPost(Api.asset.assetList, param).then(res => {
      if (res.data.success) {
        console.log(res.data.data.result)
        let resData = res.data.data.result.map((e) => {
          let obj = { ...e, value: e.id };
          return obj;
        });

        setSelectData([...resData])
      }
    })
  }
  useEffect(() => {
    getAssetList()
  }, [])

  // 要判断t对象中的所有属性是否都是false
  function areAllPropertiesFalse(obj) {
    // 遍历对象的所有可枚举属性  
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) { // 确保属性是对象自身的，而不是原型链上的  
        // 如果找到任何一个属性不是false，则返回false  
        if (obj[key] !== false) {
          return false;
        }
      }
    }
    // 如果没有找到任何不是false的属性，则返回true  
    return true;
  }
  // 判断form中，字段是否为空
  const isWriteIn = () => {
    console.log(Object.keys(requireList))
    let keys = Object.keys(requireList)
    let newRequireList = { ...requireList }

    keys.forEach((item) => {
      if (!form[item]) {
        newRequireList[item] = true
      } else {
        newRequireList[item] = false
      }
      console.log(newRequireList)

    })
    setRequireList({ ...newRequireList })
    return areAllPropertiesFalse(newRequireList)
  }
  const [requireList, setRequireList] = useState(
    {
      propertyId: false,
      checkStatus: false,
      checkNum: false,
      afterStatus: false,
    }
  )
  // 资产详情
  const [assetInfo, setAssetInfo] = useState({})
  const getAssetInfo = () => {
    apiGet(Api.asset.assetInfo + form.propertyId).then(res => {
      let resData = res.data.data
      console.log(resData)
      setAssetInfo(resData)

      setForm({ ...form, beforeNum: resData.count,name:resData.name })
    })
  }
  useEffect(() => {
    if(form.propertyId){
      getAssetInfo()
    }   
  }, [form.propertyId])

  
  // 提交
  const toSubmit = () => {
    console.log('form', form)
    let isCanSubmit = isWriteIn()
    console.log('结果：', isCanSubmit)
    if (isCanSubmit) {
      if (form.checkStatus == 'loss' && form.beforeNum - form.checkNum < 0) {
        Alert.alert('提示', '盘亏数量不能大于库存数量', [{ text: '确认', onPress: () => { } },])
      } else {
        apiPost(Api.asset.assetCheck, [form]).then(res => {
          if (res.data.success) {
            Toast.info('提交成功')
            navigation.navigate('AssetInformation')
          } else {
            Alert.alert('提示', '信息提交失败！')
          }
        })
      }
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.topBox}>
          <View style={styles.selectBox}>
            <View style={{ flex: 1 }}>
              <ClassWorkUploadSelectItem data={form.name} items={selectData} label='资产名称' type='select' require={true} onChange={(val) => {

                let propertyObj = selectData.filter((item) => { return item.id == val })
                console.log('propertyObj', propertyObj)
                setForm({ ...form, propertyId: val })
              }} />
            </View>
            <TouchableOpacity onPress={() => {
              navigation.navigate('ScanScreen', { from: 'AssetTakeStockAdd' });
            }}>
              <Text style={{ fontFamily: "iconfont", color: "#007CF6", fontSize: 20, paddingRight: 10 }} >{'\ue6c9'}</Text>
            </TouchableOpacity>
          </View>
          {requireList.propertyId && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
          {assetInfo && <View>
            <SpliteLine></SpliteLine>
            <DetailItem titleSize={15} titleColor='#000' detailSize={16} detailStyle={{ paddingLeft: 10 }} title='资产型号' detail={assetInfo.model} style={styles.topItemBox}></DetailItem>
            <SpliteLine></SpliteLine>
            <DetailItem title='资产编号' titleSize={15} detailSize={16} detailStyle={{ paddingLeft: 10 }} titleColor='#000' detail={assetInfo.number} style={styles.topItemBox}></DetailItem>
            <SpliteLine></SpliteLine>
            <DetailItem title='资产数量' titleSize={15} detailSize={16} detailStyle={{ paddingLeft: 10 }} titleColor='#000' detail={assetInfo.count} style={styles.topItemBox}></DetailItem>
            <SpliteLine></SpliteLine>
            <DetailItem title='计数单位' titleSize={15} detailSize={16} detailStyle={{ paddingLeft: 10 }} titleColor='#000' detail={assetInfo.unit} style={styles.topItemBox}></DetailItem>
            <SpliteLine></SpliteLine>
            <DetailItem title='盘点前状态' titleSize={15} detailSize={16} detailStyle={{ paddingLeft: 10 }} titleColor='#000' detail={getDictName(dictList['propertyStatus'], assetInfo.status)} style={styles.topItemBox}></DetailItem>
          </View>}
        </View>
        <View style={styles.empty}></View>
        <View style={styles.topBox}>
          <ClassWorkUploadSelectItem data={form.checkStatus} items={dictList['propertyCheckStatus']} label='盘点盈亏' type='select' require={true} onChange={(val) => {
            setForm({ ...form, checkStatus: val })
            console.log('盈亏状态：', val)
            // loss，profit
          }} />
          {requireList.checkStatus && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
          <SpliteLine></SpliteLine>
          <View style={styles.inputItemBox}>
            <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>使用数量</Text><Text style={styles.require}>*</Text></View>
            <View style={styles.inputBox}>
              <TextInput style={styles.input} value={form.checkNum} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                setForm({ ...form, checkNum: parseInt(val) })
              }} ></TextInput>
            </View>
          </View>
          {requireList.checkNum && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
          <SpliteLine></SpliteLine>
          <ClassWorkUploadSelectItem data={form.afterStatus} items={dictList['propertyStatus']} label='状态更新' type='select' require={true} onChange={(val) => {
            setForm({ ...form, afterStatus: val })
            console.log(val)
          }} />
          {requireList.afterStatus && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
        </View>
      </ScrollView>
      <View style={styles.controlBox}>
        <TouchableOpacity onPress={() => { toSubmit() }}><Text style={styles.controlText}>提交</Text></TouchableOpacity>
      </View>
    </View>
  )
}

export default AssetTakeStockAdd

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    flex: 1
  },
  controlBox: {
    backgroundColor: '#fff',
    height: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  controlText: {
    color: '#007CF6',
    fontSize: 16,
    textAlign: 'center'
  },
  selectBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  topBox: { paddingHorizontal: 10, backgroundColor: '#fff' },
  topItemBox: {
    backgroundColor: '#fff', marginVertical: 0, paddingVertical: 15, paddingHorizontal: 15,
  },
  inputItemBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center', paddingRight: 15, paddingLeft: 13, backgroundColor: '#fff',
  },
  require: { color: '#ff0000' },
  inputTitleBox: { flexDirection: 'row', width: 80, marginRight: 20 },
  inputBox: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 10 },
  inputTitle: { fontSize: 16, color: '#333' },
  input: { flex: 1, fontSize: 16 },
  empty: {
    height: 10,
  },
})
