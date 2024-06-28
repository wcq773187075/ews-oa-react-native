// 物品管理
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiGet } from '../../request/http'
import Toast from 'react-native-toast-hybrid'
import { useFocusEffect } from '@react-navigation/native'
import SearchInput from '../../component/SearchInput'
import MyListView from '../../component/formDesigner/components/MyListView'
import Api from '../../../request/api/Api'
import SpliteLine from '../../component/SpliteLine'

import PickerItem from '../../component/PickerItem'
import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict'

const HourMyInit = ({ navigation, route }) => {
  const Item = ({ title }) => {
    return (
      <View style={styles.item}>
        <View style={styles.itemListBox}>
          <TouchableOpacity style={styles.checkBox} onPress={() => { changeSelectStatus(title) }}>
            {title.selected ?
              (<View style={styles.radioOnActive}><Text style={{ fontFamily: "iconfont", fontSize: 20, paddingRight: 2, paddingLeft: 2, color: 'white' }} >{'\ue6cc'}</Text></View>) :
              (<View style={styles.radioNoActive}></View>)
            }
          </TouchableOpacity>
          <View style={styles.itemRightBox}>
            {title.isSafe == 'safe' ? (<View style={[styles.inStoreBox, styles.safeBox]}>
              <Text style={styles.safe}>库存</Text>
              <Text style={styles.safe}>{title.currentInventory}{title.unit}</Text>
            </View>) : (<View style={[styles.inStoreBox, styles.noSafeBox]}>
              <Text style={styles.noSafe}>库存</Text>
              <Text style={styles.noSafe}>{title.currentInventory}{title.unit}</Text>
            </View>)}
            <View style={styles.itemDescBox}>
              <View style={styles.topBox}>
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#101010' }} >{title.goodsName}</Text>
                <Text>{getDictName(dictList['goodsType'], title.goodsType)}</Text>
              </View>
              <Text>所在仓库：{title.warehouseName}</Text>
            </View>
          </View>
        </View>
        <SpliteLine></SpliteLine>
      </View>
    );
  }

  const [dictList, setDictList] = useState([]);
  const [param, setParam] = useState({
    page: 1,
    size: 10,
    query: [
      {
        "operator": "LIKE",
        "fieldName": "hourName",
        "value": null
      },
      {
        "operator": "LIKE",
        "fieldName": "hourType",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "weekTime",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "spr",
        "value": null
      },
    ],
    example: {},
    sorters: [
      {
        property: "created",
        direction: "DESC"
      }
    ]
  })
  const paramsRef = useRef({
    page: 1,
    size: 10,
    query: [
      {
        "operator": "LIKE",
        "fieldName": "hourName",
        "value": null
      },
      {
        "operator": "LIKE",
        "fieldName": "hourType",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "weekTime",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "spr",
        "value": null
      },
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
    const dicts = await getDictValueList(["goodsType", "isSafeType"])
    // console.log(dicts)
    setDictList(dicts);
  }
  useEffect(() => {
    getDict();
  }, [])

  useFocusEffect(
    React.useCallback(() => {
      reloadData()
      // setReload(false);
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => { };
    }, [])
  );
  const reloadData = () => {
    console.log(paramsRef.current)
    setParam({ ...paramsRef.current, example: { id: null }, })
    console.log("useFocusEffect")
    setSelectData([])
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      navigation.navigate('HourInfo', {
        id: item.id,
      })
    }} >

    </TouchableOpacity>
  );
  // 物品管理列表数据
  const [callData, setCallData] = useState([])
  // 选中的物品
  const [selectData, setSelectData] = useState([])
  const listDataChange = (data) => {
    if (data.length > 0) {
      let newCallData = [...data]
      console.log('newCallData---------', newCallData)
      // 改变状态
      callData.forEach((item, index) => {
        selectData.forEach((goodsItem, goodsIndex) => {
          // 判断点击的item
          if (item.id == goodsItem.id) {
            // selectData中存在
            newCallData[index].selected = true
          }
        })
      })
      setCallData([...newCallData])
    }
    // console.log('callData--------', data)
  }
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <SearchInput
          onSubmitEditing={() => { }}
          onChangeText={(inputValue) => {
            // console.log(inputValue);
            let query = [...param.query]
            query[0].value = inputValue
            let params = { ...param, query: [...query] }
            setParam(params)
            paramsRef.current = params;
          }}
        >
        </SearchInput>
        {/* <Text>{JSON.stringify(selectData)}</Text> */}

        <View style={[styles.pickers]}>
          {/* setExample({ ...example, instanceStatus: text }); */}
          {/* setExample((old)=>{ old.instanceStatus=text;return old}); */}
          <PickerItem list={dictWithLabel(dictList['goodsType'])} label='所有状态' content={param.query[1].value} fontSize={14} placeholder='所有状态' onChangeText={text => {
            let query = [...param.query]
            query[1].value = text
            let params = { ...param, query: [...query] }
            setParam(params)
            paramsRef.current = params;
          }}></PickerItem>
          <PickerItem list={dictWithLabel(dictList['goodsType'])} label='一周内' content={param.query[2].value} fontSize={14} placeholder='一周内' onChangeText={text => {
            let query = [...param.query]
            query[2].value = text
            let params = { ...param, query: [...query] }
            setParam(params)
            paramsRef.current = params;
          }}></PickerItem>
          <PickerItem list={dictWithLabel(dictList['isSafeType'])} label='审批人' content={param.query[3].value} fontSize={14} placeholder='审批人' onChangeText={text => {
            let query = [...param.query]
            query[3].value = text
            let params = { ...param, query: [...query] }
            setParam(params)
            paramsRef.current = params;
          }}></PickerItem>
        </View>

        <MyListView
          style={styles.flatListBox}
          separatorStyle={styles.separator}
          renderItem={renderItem}
          setParam={setParam}
          param={param}
          requsetUrl={Api.asset.goodsList}
          onListChange={listDataChange}
        >
        </MyListView>
      </View>
    </SafeAreaView>
  )
}

export default HourMyInit;

const styles = StyleSheet.create({
  flatListBox: {
    flex: 1,
    marginBottom: 10
  },
  item: {
    backgroundColor: 'white',
    // padding: 20,
    // height: 90
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#101010'
  },
  view: {
    marginBottom: 10
  },
  word: {
    color: '#7B7B7B',
    fontSize: 14,
    lineHeight: 30,
    textAlign: 'left'
  },
  word1: {
    color: '#7B7B7B',
    fontSize: 14,
    lineHeight: 30,
    // width: '40%',
    textAlign: 'left'
  },
  word2: {
    marginLeft: '3%',
    color: '#7B7B7B',
    fontSize: 14,
    lineHeight: 30,
    width: '57%',
    textAlign: 'left'
  },
  content: {
    // marginTop: 8,
    fontSize: 15,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  line: {
    borderTopColor: '#ebebeb',
    borderTopWidth: 1,
    opacity: 0.7,
  },
  pickers: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 5,
    marginTop: 5
  },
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
  // 选择---
  checkBox: {
    height: 63,
    // backgroundColor:'yellow',
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 10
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
  // item样式
  itemListBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10
  },
  itemRightBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start'
  },
  inStoreBox: {
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 3
  },
  itemDescBox: {
    flex: 1,
    justifyContent: 'space-around',
    paddingLeft: 10
  },
  topBox: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  safeBox: { backgroundColor: '#E9F1FF' },
  safe: { color: '#357EF7' },
  noSafeBox: { backgroundColor: '#FFEBEB' },
  noSafe: { color: '#FF0000' }

})
