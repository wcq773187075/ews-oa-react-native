// 工作台
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import StagItemEdit from '../../homeMaterialTop/StagItemEdit'
import { SafeAreaView } from 'react-native-safe-area-context'

import SpliteLine from '../../component/SpliteLine'

import Api from '../../../request/api/Api'
import { apiGet, apiPost } from '../../../request/http'
import Toast from 'react-native-toast-hybrid'

export default function Staging({ navigation }) {
  // 所有应用不可修改
  const [noEditAllList, setNoEditAllList] = useState([])
  // 获取所有的应用  
  const [allList, setAllList] = useState([]);
  const getAllApplication = async () => {
    await apiGet(Api.application.allApp).then((res) => {
      if (res.data.success) {
        setNoEditAllList(res.data.data)
        // setAllList(res.data.data)
        console.log('全部', JSON.stringify(res.data.data))
      } else {
        Alert.alert('提示',res.data.msg)
      }
    })
  }

  // 获取常用应用  
  const [commonList, setCommonList] = useState([])
  const [param, setParam] = useState({
    page: 1,
    size: 200,
    example: {
      mobileApp: true
    },
    sorters:[
      {
        "property": "sort",
        "direction": "ASC"
      }
    ]
  })
  const getCommonApplication = async () => {
    await apiPost(Api.application.commonApps, param).then(res => {
      if (res.data.success) {
        setCommonList(res.data.data.result)
        console.log('常用', res.data.data.result)
      } else {
        Alert.alert('提示',res.data.msg)
      }
    })
  }
  // 保存常用应用
  const saveCommonAllication = async () => {
    console.log('保存的数据：', commonList)
    apiPost(Api.application.saveAllApps, commonList).then(res => {
      console.log('保存结果：', res)
      if (res.data.success) {
        Toast.info('保存成功！')
        // Alert.alert('提示', '保存成功', [
        //   {
        //     text: '确定',
        //     onPress: () => {},
        //     style: 'default',
        //   },
        // ]);
      } else {
        Alert.alert('提示',res.data.msg)
      }
    })
  }
  // 获取新增的应用，更新常用应用列表
  const toSetNewCommonApplicationByAdd = (data) => {
    // 使用menuId进行判断
    // 如果常用应用中已包含，提示“应用已添加”
    // 如果常用应用中不包含，添加进常用数组中
    console.log('接收到的数据', data)
    let menuId = data.menuId
    const index = commonList.findIndex(obj => obj.menuId === menuId)
    if (index === -1) {
      setCommonList((old) => {
        let newCommonList = [...old, data]
        return newCommonList
      })
    } else {
      let tip = data.name
      let tipStr = "'" + tip + "'已添加为常用应用"
      Alert.alert('提示', tipStr, [
        {
          text: '确定',
          onPress: () => { },
          style: 'default',
        },
      ]);
    }
    console.log('toSetNewCommonApplicationByAdd', commonList)
  }
  // 获取移除应用，更新常用应用列表
  const toSetNewCommonApplicationByRemove = (data) => {
    // 使用menuId进行判断
    // 判断commonList数组中的下标，移除
    let newCommonList = [...commonList]
    let menuId = data.menuId
    const index = commonList.findIndex(obj => obj.menuId === menuId)
    if (index != -1) {
      newCommonList.splice(index, 1)
    }
    setCommonList((old) => {
      return newCommonList
    })
    console.log('toSetNewCommonApplicationByRemove', commonList)
  }

  useEffect(() => {
    getAllApplication()
    getCommonApplication()
  }, [])

  // 监听常用应用变化，修改所有应用
  useEffect(() => {
    // // 设置allList
    // let data = []
    // let newCommonList = [...commonList]
    // // 常用应用的id数组
    let newAllList = []
    let commonListIds = commonList.map(obj => obj.menuId)
    console.log('commonListIds:', commonListIds)

    JSON.parse(JSON.stringify(noEditAllList)).forEach(item => {
      let res = item.children.filter(obj => { return !commonListIds.includes(obj.menuId) })
      // console.log('筛选的结果：',res)      
      item.children = res
      newAllList.push(item)
    })
    // console.log('始终不变：',JSON.stringify(noEditAllList))
    // console.log('最新的AllList：',JSON.stringify(newAllList))
    setAllList(newAllList)
  }, [commonList,noEditAllList])

  const [isEditMange, setIsEditMange] = useState(false)
  const changeManageToggle = () => {
    if (isEditMange) {
      saveCommonAllication()
    }
    setIsEditMange(!isEditMange)

  }
  const editType = {
    add: 'add',
    subtract: 'subtract'
  }
  return (
    <SafeAreaView edges={['bottom']}>
      <ScrollView>
        <View style={styles.commonUseLBox}>
          <Text style={styles.commonUseTitle}>常用</Text>
          <View style={styles.content} >
            <View style={styles.commonUseContent}>
              {
                commonList ? commonList.map((item, index) => {
                  return (
                    <StagItemEdit
                      key={item.menuId}
                      img={String.fromCharCode(parseInt(item.menuIcon, 16))}
                      name={item.name}
                      menuColor={item.menuColor}
                      menuIcon={item.menuIcon}
                      isEdit={isEditMange}
                      editType={editType.subtract}
                      menuId={item.menuId}
                      routerPath={item.routerPath}
                      onRemoveChange={(obj) => { console.log('减去的', obj); toSetNewCommonApplicationByRemove(obj) }}
                      onToNavigation={(data) => { navigation.navigate(data) }}
                    >

                    </StagItemEdit>
                  )
                }) : <Text>暂无数据</Text>
              }
            </View>
          </View>
          <SpliteLine></SpliteLine>
          <View style={styles.manageBox}>
            {isEditMange ? (
              <TouchableOpacity style={styles.manageControl} onPress={() => changeManageToggle()}>
                <Text style={styles.manageImg} >{'\ue6c6'}</Text>
                <Text style={styles.manageTitle} >保存</Text>
              </TouchableOpacity>) : (
              <TouchableOpacity style={styles.manageControl} onPress={() => changeManageToggle()}>
                <Text style={styles.manageImg} >{'\ue6e4'}</Text>
                <Text style={styles.manageTitle} >添加</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={[styles.allListBox]} >

          {
            allList ? allList.map((item, index) => {
              return <View key={index}>
                <Text style={styles.stagTitle}>{item.title}</Text>
                {item.children.length>0 ?
                <View style={styles.content} >
                  <View style={styles.commonUseContent}>
                    {
                      item.children.length>0 ? item.children.map((subItem, subIndex) => {
                        return (
                          <StagItemEdit
                            key={subItem.menuId}
                            img={String.fromCharCode(parseInt(subItem.menuIcon, 16))}
                            name={subItem.title}
                            menuColor={subItem.menuColor}
                            menuIcon={subItem.menuIcon}
                            isEdit={isEditMange}
                            editType={editType.add}
                            menuId={subItem.menuId}
                            routerPath={subItem.routerPath}
                            onAddChange={(obj) => { toSetNewCommonApplicationByAdd(obj) }}
                            onToNavigation={(data) => { navigation.navigate(data) }}
                          >

                          </StagItemEdit>
                          // <StagItemEdit key={subIndex} img={subItem.img} title={subItem.title} bgcolor={subItem.bgcolor} isEdit={isEditMange} editType={editType.add} id={item.id}></StagItemEdit>
                        )
                      }) : ''
                    }                    
                  </View>
                </View>
                :<View style={{height:50,flex:1,justifyContent:'center',paddingLeft:20}}><Text style={{color:'#999'}}>暂无数据</Text></View>}

              </View>
            }) : ''
          }

        </View>
      </ScrollView>
    </SafeAreaView >


  )
}

const styles = StyleSheet.create({
  commonUseLBox: {
    backgroundColor: '#ffffff',
    borderRadius: 5,
    paddingTop: 20,
    marginBottom: 10,
    marginTop: 10,
  },
  commonUseTitle: {
    paddingLeft: 20,
    fontSize: 14,
    color: '#000000',
    fontWeight: 'bold'
  },
  manageBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 5,
    paddingBottom: 5
  },
  manageControl: {
    display: 'flex',
    alignItems: 'center'
  },
  manageImg: {
    fontFamily: "iconfont",
    color: '#000000',
    fontSize: 20,
  },
  manageTitle: {
    color: '#000000',
    fontSize: 14,
  },
  content: {
    minHeight: 120,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 10,
    paddingTop: 10,
    paddingBottom: 10
  },
  commonUseContent: {
    paddingLeft: 10,
    paddingRight: 10,
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  allListBox: {
    backgroundColor: '#ffffff',
    borderRadius: 5,
    paddingVertical: 20,
    marginBottom: 10
  },
  stagTitle: {
    paddingLeft: 20,
    fontSize: 14,
    color: '#000000',
    fontWeight: 'bold'
  }
})
