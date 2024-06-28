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
      <View >
        <View style={{paddingLeft:20,paddingRight:20,height:25}}><Text style={{fontSize:14}}>{title.workDate.substring(0,10)}</Text></View>
        <View style={{backgroundColor:'white',paddingLeft:20,paddingRight:20}}>
          <View style={{flexDirection:'row', justifyContent:'space-between',paddingBottom:5,paddingTop:10}}>
            <Text style={{fontSize:16,color:'#101010'}} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
            <Text>{title.workDate.substring(11,19)}</Text>
          </View>
          {
          title.workHours ? title.workHours.map((item, index) => {
            if(index==0){
              return <View style={{paddingBottom:5,paddingTop:5}}>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5}}>项目：{item.projectName}</Text>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5}}>时间：{item.startTime}-{item.endTime}（{item.workTime}h)</Text>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5}}>内容：{item.jobContent}</Text>
            </View>
            } else{
              return <View><SpliteLine></SpliteLine>
              <View style={{paddingBottom:10,paddingTop:5}}>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5}}>项目：{item.projectName}</Text>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5}}>时间：{item.startTime}-{item.endTime}（{item.workTime}h)</Text>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5}}>内容：{item.jobContent}</Text>
            </View>
              </View> 
            }

            
            
          }) : ''
        }
        </View>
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
<Item title={item} />
    </TouchableOpacity>
  );
  // 物品管理列表数据
  const [callData, setCallData] = useState([])
  // 选中的物品
  const [selectData, setSelectData] = useState([])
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
          requsetUrl={Api.hour.myInitList}
          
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
  noSafe: { color: '#FF0000' },
  titleBox: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#101010'
  },

})
