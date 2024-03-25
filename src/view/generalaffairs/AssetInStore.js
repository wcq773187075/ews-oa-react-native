// 资产入库
import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import ClassWorkUploadSelectItem from '../moralEdu/component/ClassWorkUploadSelectItem'
import DetailItem from '../component/DetailItem'
import UploadFileView from '../component/UploadFileView'
import SpliteLine from '../component/SpliteLine'
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict'

const AssetInStore = ({ navigation, route }) => {
  const [dictList, setDictList] = useState([]);
  const [form, setForm] = useState({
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

  /**
 * 选择人员返回页面时，获取人员数据
 */
  useEffect(() => {
    // 如果是从选择人员页面返回
    if (route.params && route.params.form) {
      if (route.params.from == 'SelectPersonnelCommon' || route.params.from == 'SelectPersonnelCommonSearch') {        
        handleSelectUser(route.params.data.userList);
        console.log(route.params.data.userList)
      }
    }
  }, [route.params]);
  /**
* 选择回来的人员数据进行处理
*/
  const handleSelectUser = userList => {
    const defRecord = processDefRecord.find(item => item.nodeKey == nodeKey);
    userList.forEach(user => {
      // 可能不是数组
      if (!defRecord.selectUsers) {
        defRecord.selectUsers = []
      }
      // 去重
      if (
        !defRecord.selectUsers.find(item => {
          return item.id == user.id;
        })
      ) {
        defRecord.selectUsers.push({
          id: user.id,
          user: {
            name: user.title,
            id: user.id,
            avatar: user.avatar
          },
        });
      }
    });
    // 动态更新上选择的用户
    setProcessDefRecord([
      ...processDefRecord.map(item => {
        if (item.nodeKey == nodeKey) {
          return {
            ...defRecord,
          };
        } else {
          return item;
        }
      }),
    ]);

    // 如果有assigneeKey，则需要放到流程变量里
    if (defRecord.assigneeKey) {
      if (defRecord.multiApprovals) {
        formState.form.processVars[defRecord.assigneeKey] =
          defRecord.selectUsers.map(user => user.id);
      } else {
        formState.form.processVars[defRecord.assigneeKey] =
          defRecord.selectUsers.map(user => user.id)[0] || '';
      }
    }
  };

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
            <SpliteLine></SpliteLine>
            <View style={styles.inputItemBox}>
              <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>资产编号</Text><Text style={styles.require}>*</Text></View>
              <View style={styles.inputBox}>
                <TextInput style={styles.input} value={form.number} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                  setForm({ ...form, number: val })
                }} ></TextInput>
              </View>
            </View>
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
            <ClassWorkUploadSelectItem data={form.type} items={dictList['propertyType']} label='资产类别' type='select' require={true} onChange={(val) => {
              // setForm({...form,type:val})
              console.log(val)
            }} />
            <SpliteLine></SpliteLine>
            <ClassWorkUploadSelectItem data={form.deptName} items={assetTypeList} label='使用科室' type='select' require={true} onChange={(val) => {
              console.log(val)
            }} />
            <SpliteLine></SpliteLine>
            <TouchableOpacity style={styles.userNameBox} onPress={() => {
              navigation.navigate('SelectPersonnelCommon', {
                from: 'AssetInStore',
              });
            }}>
              <DetailItem title='使用人' detail='张三' titleSize={16} detailSize={16} titleColor={'#333'} detailColor={'#101010'}></DetailItem>
              <Text style={{ fontFamily: "iconfont", fontSize: 20, color: '#999' }} >{'\ue6ea'}</Text>
            </TouchableOpacity>
            <SpliteLine></SpliteLine>
            <View style={styles.inputItemBox}>
              <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>使用数量</Text><Text style={styles.require}>*</Text></View>
              <View style={styles.inputBox}>
                <TextInput style={styles.input} value={form.count} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                  setForm({ ...form, count: val })
                }} ></TextInput>
              </View>
            </View>
            <SpliteLine></SpliteLine>
            <View style={styles.inputItemBox}>
              <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>计数单位</Text><Text style={styles.require}>*</Text></View>
              <View style={styles.inputBox}>
                <TextInput style={styles.input} value={form.unit} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                  setForm({ ...form, unit: val })
                }} ></TextInput>
              </View>
            </View>
            <SpliteLine></SpliteLine>
            <ClassWorkUploadSelectItem data={form.status} items={dictList['propertyStatus']} label='资产状态' type='select' require={true} onChange={(val) => {
              console.log(val)
            }} />
            <SpliteLine></SpliteLine>
          </View>
        </View>

        <View style={styles.empty} />
        {/* 附件说明 */}
        <View style={{ backgroundColor: '#fff' }}>
          <UploadFileView detailTitle="资产图片" isFile={false} onSuccess={(val) => {
            console.log('接收到的val:', val)
            let files = val.map(e => { return e.file });
            console.log('files数据：', files)
            setForm({ ...form, image: files })
          }}></UploadFileView>
        </View>
        <View style={styles.empty} />
        <View style={{ backgroundColor: '#fff' }}>
          <UploadFileView detailTitle="说明附件" isFile={true} onSuccess={(val) => {
            console.log('接收到的val:', val)
            let files = val.map(e => { return e.file });
            console.log('files数据：', files)
            setForm({ ...form, files: files })
          }}></UploadFileView>
        </View>
      </ScrollView>
      <View style={styles.controlBox}>
        <TouchableOpacity><Text style={styles.controlText}>取消</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.controlText}>保存</Text></TouchableOpacity>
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
    flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, backgroundColor: '#fff',
  },
  require: { color: '#ff0000' },
  inputTitleBox: { flexDirection: 'row', width: 80, marginRight: 24 },
  inputBox: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 10 },
  inputTitle: { fontSize: 16, color: '#333' },
  input: { flex: 1, fontSize: 16 },
  userNameBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingLeft: 15, paddingRight: 30 },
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