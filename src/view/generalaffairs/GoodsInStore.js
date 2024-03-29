// 物品入库
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import SpliteLine from '../component/SpliteLine'
import Api from '../../request/api/Api'
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict'
import { apiPost } from '../../request/http'
import Toast from 'react-native-toast-hybrid'

const GoodsInStore = ({ navigation, route }) => {
  const [dictList, setDictList] = useState([]);
  const [data, setData] = useState([])
  const getDict = async () => {
    const dicts = await getDictValueList(["goodsType", "isSafeType"])
    setDictList(dicts);
  }
  useEffect(() => {
    getDict();
    let paramsData = [...route.params.data]
    
    // let newParamsData =paramsData.map(item=>{
    //   return {
    //     goodsId:item.id,
    //     warehouseId:item.warehouseId
    //   }
    // })
    setData([...paramsData])
    console.log(paramsData)
  }, [])
  const toSubmit = ()=>{
    let newData =data.map(item=>{
      return {
        goodsId:item.id,
        warehouseId:item.warehouseId,
        inCount:item.inCount
      }
    })
    let noData = newData.filter(item=>{
      return !Boolean(parseInt(item.inCount))
    })
    console.log(noData)
    if(noData.length>0){
      Toast.info('入库数量必须大于0')
    }else{
      apiPost(Api.asset.goodsStorge,newData).then(res=>{
        if(res.data.success){
          Toast.info('物品入库成功！')
          navigation.navigate('GoodsManage')
        }else{
          Toast.info('物品入库失败！')
        }
      })
    }
    
  }
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1,padding:10 }}>
        {data.length > 0 && data.map((item,index) => {
          return <View style={styles.item} key={item.id}>
            <View style={styles.itemListBox}>
              <View style={styles.itemRightBox}>
                {item.isSafe == 'safe' ? (<View style={[styles.inStoreBox, styles.safeBox]}>
                  <Text style={styles.safe}>库存</Text>
                  <Text style={styles.safe}>{item.currentInventory}{item.unit}</Text>
                </View>) : (<View style={[styles.inStoreBox, styles.noSafeBox]}>
                  <Text style={styles.noSafe}>库存</Text>
                  <Text style={styles.noSafe}>{item.currentInventory}{item.unit}</Text>
                </View>)}
                <View style={styles.itemDescBox}>
                  <View style={styles.topBox}>
                    <Text style={styles.name}>{item.goodsName}</Text>
                    <Text style={styles.detail}>{getDictName(dictList['goodsType'], item.goodsType)}</Text>
                  </View>
                  <Text style={styles.detail}>所在仓库：{item.warehouseName}</Text>
                </View>
              </View>
            </View>
            <SpliteLine></SpliteLine>
            <View style={styles.numberBox}>
              <Text style={styles.title}>入库数量</Text>
              <TextInput style={styles.number} keyboardType="numeric" onChangeText={(val)=>{
                let newData = [...data]
                newData[index].inCount = val
                setData([...newData])
              }}></TextInput>
              <Text style={styles.title}>{item.unit}</Text>
            </View>
          </View>
        })}


      </ScrollView>
      <View style={styles.controlBox}>
        <TouchableOpacity onPress={() => {navigation.goBack() }}><Text style={styles.controlText}>取消</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => {toSubmit() }}><Text style={styles.controlText}>提交</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default GoodsInStore

const styles = StyleSheet.create({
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
    textAlign: 'center',    
  },
  item: {
    backgroundColor: 'white',
    borderRadius:5,
    marginBottom:10,
    // padding: 20,
    // height: 90  
  },
  empty: {
    height: 10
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
  numberBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10
  },
  number: {
    borderWidth: 1,
     borderColor: '#DDD', 
     width: 81, 
     borderRadius: 3,
      textAlign: 'center',
       paddingVertical: 2, 
       marginHorizontal: 10,
        color: '#000', fontSize: 14
  },
  title: {
    color: '#000',
    fontSize: 14
  },
  name:{
    color:'#000',
    fontSize:16,
  },
  detail:{
    fontSize:14,
    color:'#999'
  }
})