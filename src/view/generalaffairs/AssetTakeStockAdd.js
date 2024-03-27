// 新增资产盘点
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import ClassWorkUploadSelectItem from '../moralEdu/component/ClassWorkUploadSelectItem'
import { apiPost } from '../../request/http'
import Api from '../../request/api/Api'

const AssetTakeStockAdd = () => {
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
  const [selectData,setSelectData] = useState()
  const getAssetList =()=>{
    apiPost(Api.asset.assetList,param).then(res=>{
      if(res.data.success){
        console.log(res.data.data.result)
        let resData = res.data.data.result
        setSelectData([...resData])
      }
    })
  }
  useEffect(()=>{
    getAssetList()
  },[])
  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.selectBox}>
          <View style={{flex:1}}>
          <ClassWorkUploadSelectItem data={form.status} items={selectData} label='资产名称' type='select' require={true} onChange={(val) => {
            // setForm({ ...form, status: val })
            console.log(val)
          }} />
          </View>
          <Text style={{ fontFamily: "iconfont", color: "#007CF6", fontSize: 20, paddingRight: 10 }} >{'\ue6c9'}</Text>
        </View>
      </ScrollView>
      <View style={styles.controlBox}>
        <TouchableOpacity><Text style={styles.controlText}>提交</Text></TouchableOpacity>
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
  selectBox:{
    flex:1,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    backgroundColor:'#fff'
  }
})
