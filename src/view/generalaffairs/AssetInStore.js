// 资产入库
import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import ClassWorkUploadSelectItem from '../moralEdu/component/ClassWorkUploadSelectItem'
import DetailItem from '../component/DetailItem'
import UploadFileView from '../component/UploadFileView'
import SpliteLine from '../component/SpliteLine'
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict'
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import Toast from 'react-native-toast-hybrid'

const AssetInStore = ({ navigation, route }) => {
  const [dictList, setDictList] = useState([]);
  const [form, setForm] = useState({
    files: "[]", image: "[]"
  })
  // 资产类别
  const [assetTypeList, setAssetTypeList] = useState([])
  const getDict = async () => {
    const dicts = await getDictValueList(["propertyStatus", "propertyType"])
    setDictList(dicts);
  }
  useEffect(() => {
    getDict();
  }, [])
  const [isEdit, setIsEdit] = useState(false)
  const [assetInfoImage, setAssetInfoImage] = useState([])
  const [assetInfoFiles, setAssetInfoFiles] = useState([])
  useEffect(() => {
    if (route.params.isEdit == true) {
      apiGet(Api.asset.assetInfo + route.params.id).then(async res => {
        console.log('详情', res.data.data)
        if (res.data.success) {
          let resultData = res.data.data
          console.log(resultData)
          setForm({ ...resultData, count: JSON.stringify(resultData.count) });
          if (resultData.files) {
            setAssetInfoFiles([...JSON.parse(resultData.files)])
          }
          if (resultData.image) {
            setAssetInfoImage([...JSON.parse(resultData.image)])
          }
        } else {
          Alert.alert('提示', "信息获取异常！")
        }
      })
      setIsEdit(true)
    }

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
    if (route.params && route.params.data && route.params.data.deptList) {
      console.log('route.params.data.deptList', route.params.data.deptList)
      let deptName, deptId = ''
      let deptListData = route.params.data.deptList
      if (deptListData.length > 0) {
        deptId = deptListData[0].id
        deptName = deptListData[0].title
        setForm({ ...form, deptId: deptId, deptName: deptName, })
      }
    }
  }, [route.params])

  const toSubmit = () => {
    let isCanSubmit = isWriteIn()
    console.log('结果：', isCanSubmit)
    console.log(form)
    if (isCanSubmit) {
      let url = ''
      if (isEdit == true) {
        url = Api.asset.assetUpdate
      } else {
        url = Api.asset.assetInAdd
      }
     
      apiPost(url, form).then(res => {
        if (res.data.success) {
          Toast.info('信息提交成功！')
          navigation.navigate('AssetInformation')
        } else {
          let resMsg = res.data.msg
          Alert.alert('提示',resMsg )
        }
      })
    }
  }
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
      name: false,
      number: false,
      type: false,
      deptName: false,
      count: false,
      unit: false,
      status: false,
    }
  )


  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <View style={styles.listBox}>
          <View style={styles.itemBox}>
            <View style={styles.inputItemBox}>
              <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>资产名称</Text><Text style={styles.require}>*</Text></View>
              <View style={styles.inputBox}>
                <TextInput style={styles.input} value={form.name} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                  setForm({ ...form, name: val })
                }}  ></TextInput>
              </View>
            </View>
            {requireList.name && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
            <SpliteLine></SpliteLine>
            <View style={styles.inputItemBox}>
              <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>资产编号</Text><Text style={styles.require}>*</Text></View>
              <View style={styles.inputBox}>
                <TextInput style={styles.input} value={form.number} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                  setForm({ ...form, number: val })
                }} ></TextInput>
              </View>
            </View>
            {requireList.number && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
            <SpliteLine></SpliteLine>
            <View style={styles.inputItemBox}>
              <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>资产型号</Text></View>
              <View style={styles.inputBox}>
                <TextInput style={styles.input} value={form.model} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                  setForm({ ...form, model: val })
                }} ></TextInput>
              </View>
            </View>
            <SpliteLine></SpliteLine>
            <ClassWorkUploadSelectItem data={form.type} selectStyle={{ paddingLeft: 18 }} items={dictList['propertyType']} placeholder="请选择" label='资产类别' type='select' require={true} onChange={(val) => {
              setForm({ ...form, type: val })
            }} />
            {requireList.type && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
            <SpliteLine></SpliteLine>
            <TouchableOpacity style={[styles.userNameBox, { paddingRight: 10, paddingVertical: 13 }]} onPress={() => {
              navigation.navigate('SelectDepartmentCommon', {
                from: 'AssetInStore',
              });
            }}>
              <View style={{ flexDirection: 'row' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>使用科室</Text>
                <Text style={styles.require}>*</Text>
              </View>
              {form.deptName ? (<Text style={{ flex: 1, paddingLeft: 50, fontSize: 16, color: '#333' }}>{form.deptName}</Text>) :
                (<Text style={{ flex: 1, paddingLeft: 50, fontSize: 16, color: '#bbb' }}>{"请选择"}</Text>)}
              <Text style={{ fontFamily: "iconfont", fontSize: 20, color: '#999' }} >{'\ue6ea'}</Text>
            </TouchableOpacity>
            {requireList.deptName && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
            <SpliteLine></SpliteLine>
            <TouchableOpacity style={[styles.userNameBox, { paddingVertical: 3 }]} onPress={() => {
              navigation.navigate('SelectPersonnelCommon', {
                from: 'AssetInStore',
              });
            }}>
              <DetailItem title='使用人' detailStyle={{ paddingLeft: 13 }} placeholder='请选择' detail={form.userName} titleSize={16} detailSize={16} titleColor={'#333'} detailColor={'#101010'}></DetailItem>
              <Text style={{ fontFamily: "iconfont", fontSize: 20, color: '#999' }} >{'\ue6ea'}</Text>
            </TouchableOpacity>
            <SpliteLine></SpliteLine>
            <View style={styles.inputItemBox}>
              <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>入库数量</Text><Text style={styles.require}>*</Text></View>
              <View style={styles.inputBox}>
                <TextInput style={styles.input} value={form.count} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                  setForm({ ...form, count: val })
                }} ></TextInput>
              </View>
            </View>
            {requireList.count && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
            <SpliteLine></SpliteLine>
            <View style={styles.inputItemBox}>
              <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>计数单位</Text><Text style={styles.require}>*</Text></View>
              <View style={styles.inputBox}>
                <TextInput style={styles.input} value={form.unit} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                  setForm({ ...form, unit: val })
                }} ></TextInput>
              </View>
            </View>
            {requireList.unit && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
            <SpliteLine></SpliteLine>
            {isEdit == false ? <ClassWorkUploadSelectItem data={form.status} selectStyle={{ paddingLeft: 18 }} items={dictList['propertyStatus']} label='资产状态' type='select' require={true} onChange={(val) => {
              setForm({ ...form, status: val })
              console.log(val)
            }} /> : <DetailItem title='盘点前状态' titleSize={15} detailSize={16} detailStyle={{ paddingLeft: 10 }} titleColor='#000' detail={getDictName(dictList['propertyStatus'], form.status)} style={styles.topItemBox}></DetailItem>
            }
            {requireList.status && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
            <SpliteLine></SpliteLine>
          </View>
        </View>

        <View style={styles.empty} />
        {/* 附件说明 */}
        {/* JSON.parse(form.image).length > 0&& */}
        {isEdit == true ?
          (assetInfoImage.length > 0 && <View style={{ backgroundColor: '#fff', paddingRight: 15, paddingLeft: 25 }}>
            <UploadFileView detailTitle="资产图片" type='detail' isFile={false} data={assetInfoImage} titleSize={16} titleColor='#333'></UploadFileView>
          </View>) :
          (<View style={{ backgroundColor: '#fff', paddingRight: 15, paddingLeft: 10 }}>
            <UploadFileView detailTitle="资产图片" isFile={false} onSuccess={(val) => {
              console.log('接收到的val:', val)
              let files = val.map(e => { return e.file });
              let filesStr = ''
              filesStr = JSON.stringify(files)
              console.log('files数据：', filesStr)
              setForm({ ...form, image: filesStr })
            }} ></UploadFileView>
          </View>)


        }

        <View style={styles.empty} />
        {/* JSON.parse(form.files) && JSON.parse(form.files).length > 0&& */}
        {isEdit == true ? (assetInfoFiles.length > 0 && <View style={{ backgroundColor: '#fff', paddingRight: 15, paddingLeft: 25 }}><UploadFileView detailTitle="说明附件" type='detail' isFile={true} data={assetInfoFiles} contentStyle={{ paddingHorizontal: 15 }} titleSize={16} titleColor='#333'></UploadFileView></View>) :
          (<View style={{ backgroundColor: '#fff', paddingRight: 15, paddingLeft: 10 }}><UploadFileView detailTitle="说明附件" isFile={true} onSuccess={(val) => {
            console.log('接收到的val:', val)
            let files = val.map(e => { return e.file });
            let filesStr = ''
            filesStr = JSON.stringify(files)
            console.log('files数据：', filesStr)
            setForm({ ...form, files: filesStr })
          }}></UploadFileView></View>)

        }


      </ScrollView>
      <View style={styles.controlBox}>
        <TouchableOpacity onPress={() => { navigation.goBack() }}><Text style={styles.controlText}>取消</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => { toSubmit() }}><Text style={styles.controlText}>保存</Text></TouchableOpacity>
      </View>
    </View>
  )
}

export default AssetInStore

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
  topBox: { paddingHorizontal: 10, backgroundColor: '#fff' },
  topItemBox: {
    backgroundColor: '#fff', marginVertical: 0, paddingVertical: 15, paddingHorizontal: 15,
  },
})
