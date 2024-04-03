// 资产信息
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import SearchInput from '../component/SearchInput'
import { SafeAreaView } from 'react-native-safe-area-context'
import MyListView from '../component/MyListView'
import Api from '../../request/api/Api'
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict'
import SpliteLine from '../component/SpliteLine'
import PickerItem from '../component/PickerItem'
import AssetInStore from './AssetInStore'
import AssetPurchase from './AssetPurchase'
import { useFocusEffect } from '@react-navigation/native'

const AssetInformation = ({ route, navigation }) => {

  const Item = ({ title }) => {
    return (
      <View style={styles.item}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', overflow: 'hidden', paddingVertical: 15, paddingHorizontal: 20 }}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.name}—{title.model}</Text>
          <Text style={{ color: '#007CF6', fontSize: 14 }}>{getDictName(dictList['propertyStatus'], title.status)}</Text>
        </View>
        <View style={[styles.view, { paddingHorizontal: 20 }]}>
          <Text style={styles.word}>资产编号：{title.number} </Text>
          <View style={{ flexDirection: 'row' }}>
            <Text numberOfLines={1} ellipsizeMode='tail' style={[styles.word1]}>使用人：{title.userName}</Text>
            <Text numberOfLines={1} ellipsizeMode='tail' style={[styles.word]}>使用科室：{title.deptName}</Text>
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
    const dicts = await getDictValueList(["propertyStatus", "propertyType"])
    setDictList(dicts);
  }
  useEffect(() => {
    getDict();
  }, [])

  const paramsRef = useRef({
    page: 1,
    size: 10,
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
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      navigation.navigate('AssetShowInfo', {
        id: item.id,
      })
    }} >
      <Item title={item} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <SearchInput
          onSubmitEditing={() => { }}
          onChangeText={(inputValue) => {
            console.log(inputValue);
            let query = [...param.query]
            query[0].value = inputValue
            let params = { ...param, query: [...query] }
            setParam(params)
            paramsRef.current = params;
          }}
        >
        </SearchInput>

        <View style={[styles.pickers]}>
          <PickerItem list={dictWithLabel(dictList['propertyType'])} label='资产类型' content={param.query[1].value} fontSize={14} placeholder='资产类型' onChangeText={text => {
            let paramQuery = [...param.query]
            paramQuery[1].value = text
            let params = { ...param, query: [...paramQuery] }
            setParam(params)
            paramsRef.current = params;
          }}></PickerItem>
          <PickerItem list={dictWithLabel(dictList['propertyStatus'])} label='资产状态' content={param.query[2].value} fontSize={14} placeholder='资产状态' onChangeText={text => {
            let paramQuery = [...param.query]
            paramQuery[2].value = text
            let params = { ...param, query: [...paramQuery] }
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
          requsetUrl={Api.asset.assetList}
        >
        </MyListView>
      </View>
      <View style={styles.bottomControlBox}>
        <TouchableOpacity onPress={() => { navigation.navigate('AssetInStore', { isEdit: false }) }}><Text style={styles.control}>资产入库</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => {
          navigation.navigate('ApplyAdd', {
            category: "zccz",
            title: "资产处置",
            backPath: 'AssetInfomation',
          });
        }}><Text style={styles.control}>资产处置</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => { navigation.navigate('AssetTakeStockAdd') }}><Text style={styles.control}>资产盘点</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default AssetInformation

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
    width: '40%',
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
  bottomControlBox: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 50,
    backgroundColor: '#fff'
  },
  control: {
    fontSize: 16,
    color: '#007CF6'
  }
})
