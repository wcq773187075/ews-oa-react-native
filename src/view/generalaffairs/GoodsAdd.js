// 物品新增
import { Alert, ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import Toast from 'react-native-toast-hybrid'
import SpliteLine from '../component/SpliteLine'
import ClassWorkUploadSelectItem from '../moralEdu/component/ClassWorkUploadSelectItem'
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict'
import DetailItem from '../component/DetailItem'
import { SafeAreaView } from 'react-native-safe-area-context'
import FormSelectItem from '../component/FormSelectItem'

const StoreManageAdd = ({ navigation, route }) => {
  const [dictList, setDictList] = useState([]);
  const [id, setId] = useState('')
  const getDict = async () => {
    const dicts = await getDictValueList(["goodsType"])
    console.log(dicts)
    setDictList({...dicts});
  }
  const [isEdit,setIsEdit] = useState(false)
  useEffect(() => {
    navigation.setOptions({ title: route.params.isEdit == true ? '物品修改' : '物品新增' })
    getWarehouseCombo()
    if (route.params.isEdit == true) {
      setIsEdit(true)
      setId(route.params.id)
      getGoodsInfo(route.params.id)     
    }else{
      setIsEdit(false)
    }
    getDict();
  }, [])
  // 
  const [name, setName] = useState('')
  const getGoodsInfo = (id) => {
    const param = {
      page: 1,
      size: 10,
      query: [
        {
          "operator": "EQ",
          "fieldName": "id",
          "value": id
        },
      ],
      example: {},
      sorters: [
        {
          property: "created",
          direction: "DESC"
        }
      ]
    }
    console.log(param)
    apiPost(Api.asset.goodsList, param).then(res => {
      console.log('查询结果', res.data.data.result[0])
      if (res.data.success) {
        let resData = res.data.data.result[0]

        setForm({ ...resData })
      } else {
        Alert.alert('提示', '信息获取失败', [{
          text: '确定',
          onPress: () => { }
        }])
      }
    })
  }



  /**
  * 选择人员返回页面时，获取人员数据
  */
  useEffect(() => {

    if (route.params && route.params.data && route.params.data.userList) {
      let userId, userName = ''
      console.log(route.params.data.userList)
      let userListData = route.params.data.userList
      if (userListData.length > 0) {
        userId = userListData[0].id
        userName = userListData[0].title
        setForm({ ...form, userId: userId, userName: userName, })
      }
    }
  }, [route.params])

  const toSubmit = () => {
    let isCanSubmit = isWriteIn()
    console.log('结果：', isCanSubmit)
    console.log('form', form)
    if (isCanSubmit) {
      let url = ''
      if (route.params.id) {
        url = Api.asset.goodsUpdate
      } else {
        url = Api.asset.goodsAdd
      }
      console.log(url)
      apiPost(url, form).then(res => {
          console.log('res--------',res)
          if (res.data.success) {
              Toast.info('提交成功')
              // navigation.navigate('GoodsManage')
              navigation.goBack()
          } else {
            let resMsg = res.data.msg
              Alert.alert('提示', resMsg, [
                  {
                      text: '确定',
                      onPress: () => { },
                      style: 'default',
                  }
              ])
          }
      })
    }
  }

  const [form, setForm] = useState({})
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
      "goodsNo": false,
      "goodsName": false,
      "goodsSpecs": false,
      "goodsType": false,
      "safeInventory": false,
      "unit": false,
      "warehouseIds":false
    }
  )
  // 仓库
  const [warehouseCombo, setWarehouseCombo] = useState([])
  const getWarehouseCombo = () => {
    apiGet(Api.asset.warehouseCombo).then(res => {
      if (res.data.success) {
        const resData = res.data.data
        let newData = resData.filter(item => {
          item.value = item.id
          return item
        })
        setWarehouseCombo(newData)
        // console.log(newData)
      }
    })
  }

  return (
    <SafeAreaView edges={['bottom']}  style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <View style={styles.listBox}>
          {/* <View style={styles.inputItemBox}>
            <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>物品编号</Text><Text style={styles.require}>*</Text></View>
            <View style={styles.inputBox}>
              <TextInput style={styles.input} value={form.goodsNo} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                setForm({ ...form, goodsNo: val })
              }}  ></TextInput>
            </View>
          </View> */}
          <FormSelectItem spliteLine={true} require={true} label={"物品编号"} placeholder={'请填写'} data={form.goodsNo}  type={"text"} onChangeText={(val) => {
                  setForm({ ...form, goodsNo: val })
                }}></FormSelectItem>
          {requireList.goodsNo && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}

          <FormSelectItem spliteLine={true} require={true} label={"物品名称"} placeholder={'请填写'} data={form.goodsName}  type={"text"} onChangeText={(val) => {
                  setForm({ ...form, goodsName: val })
                }}></FormSelectItem>
          {requireList.goodsName && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
          
          <FormSelectItem spliteLine={true} require={true} label={"物品规格"} placeholder={'请填写'} data={form.goodsSpecs}  type={"text"} onChangeText={(val) => {
                  setForm({ ...form, goodsSpecs: val })
                }}></FormSelectItem>
          {requireList.goodsSpecs && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
       
          <ClassWorkUploadSelectItem data={form.goodsType} selectStyle={{ paddingLeft: 18 }} items={dictList['goodsType']} label='物品分类' type='select' require={true} onChange={(val) => {
            setForm({ ...form, goodsType: val })
            console.log(val)
          }} />
          {requireList.goodsType && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
          <SpliteLine style={{marginHorizontal:15}} ></SpliteLine>

          <ClassWorkUploadSelectItem data={form.warehouseIds} selectStyle={{ paddingLeft: 18 }} items={warehouseCombo} label='存放仓库' type='select' require={true} onChange={(val) => {
            setForm({ ...form, warehouseIds: [val] })
            console.log(val)
          }} />
          {requireList.warehouseIds && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
          <SpliteLine style={{marginHorizontal:15}} ></SpliteLine>

          {/* <View style={styles.inputItemBox}>
            <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>安全库存</Text><Text style={styles.require}>*</Text></View>
            <View style={styles.inputBox}>
              <TextInput style={styles.input} value={JSON.stringify(form.safeInventory)} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                console.log(Boolean(Number(val)))
                if(Boolean(Number(val))){
                  setForm({ ...form, safeInventory: Number(val)  })  
                }else{
                  setForm({ ...form, safeInventory: 0  })  
                }                               
              }}  ></TextInput>
            </View>
          </View> */}

          <FormSelectItem spliteLine={true} require={true} label={"安全库存"} placeholder={'请填写'} data={JSON.stringify(form.safeInventory)}  type={"text"} onChangeText={(val) => {
                   console.log(Boolean(Number(val)))
                   if(Boolean(Number(val))){
                     setForm({ ...form, safeInventory: Number(val)  })  
                   }else{
                     setForm({ ...form, safeInventory: 0  })  
                   }    
                }}></FormSelectItem>
          {requireList.safeInventory && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
          {/* <SpliteLine></SpliteLine> */}

          {/* <View style={styles.inputItemBox}>
            <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>单位</Text><Text style={styles.require}>*</Text></View>
            <View style={styles.inputBox}>
              <TextInput style={styles.input} value={form.unit} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                setForm({ ...form, unit: val })
              }}  ></TextInput>
            </View>
          </View> */}
          <FormSelectItem spliteLine={true} require={true} label={"       单位"} placeholder={'请填写'} data={form.unit}  type={"text"} onChangeText={(val) => {
                  setForm({ ...form, unit: val })
                }}></FormSelectItem>
          {requireList.unit && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
        </View>
      </ScrollView>
      <View style={styles.controlBox}>
        <TouchableOpacity onPress={() => { navigation.goBack() }}><Text style={styles.controlText}>取消</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => { toSubmit() }}><Text style={styles.controlText}>保存</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default StoreManageAdd

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 10
  },
  listBox: { backgroundColor: '#fff' },
  itemBox: { paddingHorizontal: 10 },
  inputItemBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center', paddingRight: 15, paddingLeft: 13, backgroundColor: '#fff',
  },
  require: { color: '#ff0000' },
  inputTitleBox: { flexDirection: 'row', width: 80, marginRight: 24 },
  inputBox: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 10 },
  inputTitle: { fontSize: 16, color: '#333' },
  input: { flex: 1, fontSize: 16 },
  userNameBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 30, paddingLeft: 13, },
  empty: {
    height: 10
  },
  controlBox: {
    backgroundColor: '#fff',
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  controlText: {
    color: '#007CF6',
    fontSize: 16,
    textAlign: 'center'
  },
})
