// 资产信息详情
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import DetailItem from '../component/DetailItem'
import { apiGet } from '../../request/http'
import Api from '../../request/api/Api'
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict'
import { format } from 'date-fns'
import UploadFileView from '../component/UploadFileView'
import SpliteLine from '../component/SpliteLine'
import { SafeAreaView } from 'react-native-safe-area-context'

const AssetShowInfo = ({ navigation,route }) => {
  const [id,setId] = useState('')
  // 资产信息
  const [assetInfo, setAssetInfo] = useState([])
  const [assetInfoImage, setAssetInfoImage] = useState()
  const [assetInfoFiles, setAssetInfoFiles] = useState()
  // 入库更新
  const [inStore, setInStore] = useState([])
  // 处置记录
  const [disposal, setDisposal] = useState([])
  // 盘点记录
  const [takeStock, setTakeStock] = useState([])
  const [dictList, setDictList] = useState([]);
  const getDict = async () => {
    const dicts = await getDictValueList(["propertyStatus", "propertyType", "propertyCheckStatus"])
    setDictList(dicts);
  }
  useEffect(() => {
    let dicts = getDict()
    setId(route.params.id)
    apiGet(Api.asset.assetInfo + route.params.id).then(async res => {
      console.log('详情', res.data.data)
      if (res.data.success) {
        let resultData = res.data.data
        setAssetInfo([
          { title: '资产名称', detail: resultData.name },
          { title: '资产编号', detail: resultData.number+'' },
          { title: '资产型号', detail: resultData.model },
          { title: '资产类别', detail: resultData.type },
          { title: '使用科室', detail: resultData.deptName },
          { title: '使用人', detail: resultData.userName },
          { title: '资产数量', detail: resultData.count+'' },
          { title: '计量单位', detail: resultData.unit },
          { title: '资产状态', detail: resultData.status },

        ])
        setAssetInfoFiles(resultData.files)
        setAssetInfoImage(resultData.image)

        setInStore([...resultData.storageRecordList])
        setDisposal([...resultData.assetDisposalRecordList])
        setTakeStock([...resultData.propertyCheckRecordList])
      } else {
        Alert.alert('提示', "信息获取异常！")
      }
    })
  }, [])
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <ScrollView style={styles.content}>
        {/* 资产信息 */}
        <View style={styles.moduleBox}>
          <View style={styles.topTitleBox}>
            <Text style={styles.titleIcon}>{'\ue827'}</Text>
            <Text style={styles.titleText}>资产信息</Text>
          </View>         
          <View style={styles.listBox}>
            {
              assetInfo && assetInfo.map((item, index) => {
                return <View style={styles.detailItemBox} key={index}>
                  {/* <DetailItem title={item.title} detail={item.detail} ></DetailItem> */}
                  {item.title === '资产类别' ? (<DetailItem title={item.title} detail={getDictName(dictList['propertyType'], item.detail)} ></DetailItem>) : item.title === '资产状态' ? (<DetailItem title={item.title} detail={getDictName(dictList['propertyStatus'], item.detail)} ></DetailItem>) : (<DetailItem title={item.title} detail={item.detail} ></DetailItem>)}
                </View>
              })
            }
            {assetInfoFiles && <View style={{ paddingVertical: 7, paddingHorizontal: 15 }}>
              {assetInfoFiles && <UploadFileView detailTitle='说明附件' type='detail' data={JSON.parse(assetInfoFiles)}></UploadFileView>}
            </View>}
            <SpliteLine></SpliteLine>
            {assetInfoImage &&<View style={{ paddingVertical: 7, paddingHorizontal: 15 }}>
              {assetInfoImage && <UploadFileView detailTitle='资产图片' type='detail' data={JSON.parse(assetInfoImage)}></UploadFileView>}
            </View>}
          </View>
        </View>
        {/* 入库更新 */}
        <View style={styles.moduleBox}>
          <View style={styles.topTitleBox}>
            <Text style={styles.titleIcon}>{'\ue773'}</Text>
            <Text style={styles.titleText}>入库更新</Text>
          </View>
          <View style={styles.listBox}>
            {
              inStore && inStore.map((item, index) => {
                return <View style={styles.listTtemBox} key={index}>
                  <View style={styles.listItemTopBox}>
                    <Text style={[styles.listItemText, styles.mR10]}>{format(item.updated, 'yyyy-MM-dd')}</Text>
                    <View style={styles.descBox} >
                      <Text style={styles.listItemText}>{item.deptName}—</Text>
                      <Text style={styles.listItemText}>{item.usedUserName}—</Text>
                      <Text style={styles.listItemText}>入库数量{item.updateCount}个</Text>
                    </View>
                  </View>
                  <View style={styles.listItemBottomBox}>
                    <Text>更新人员：{item.operator}</Text>
                  </View>
                </View>
              })
            }
          </View>
        </View>
        {/* 处置记录 */}
        <View style={styles.moduleBox}>
          <View style={styles.topTitleBox}>
            <Text style={styles.titleIcon}>{'\ue773'}</Text>
            <Text style={styles.titleText}>处置记录</Text>
          </View>
          <View style={styles.listBox}>
            {
              disposal && disposal.map((item, index) => {
                return <View style={styles.listTtemBox} key={index}>
                  <View style={styles.listItemTopBox}>
                    <Text style={[styles.listItemText, styles.mR10]}>{format(item.updated, 'yyyy-MM-dd')}</Text>
                    <View style={styles.descBox} >
                      <Text style={styles.listItemText}>资产状态：{getDictName(dictList['propertyStatus'], item.beforeStatus)}改为{getDictName(dictList['propertyStatus'], item.afterStatus)}</Text>
                    </View>
                  </View>
                  <View style={styles.listItemBottomBox}>
                    <Text>更新人员：{item.operator}</Text>
                  </View>
                </View>
              })
            }
          </View>
        </View>
        {/* 盘点记录 */}
        <View style={styles.moduleBox}>
          <View style={styles.topTitleBox}>
            <Text style={styles.titleIcon}>{'\ue773'}</Text>
            <Text style={styles.titleText}>盘点记录</Text>
          </View>
          <View style={styles.listBox}>
            {
              takeStock && takeStock.map((item, index) => {
                return <View style={styles.listTtemBox} key={index}>
                  <View style={styles.listItemTopBox}>
                    <Text style={[styles.listItemText, styles.mR10]}>{format(item.created, 'yyyy-MM-dd')}</Text>
                    <View style={styles.descBox} >
                      <Text style={[styles.listItemText, styles.mR10]}>{getDictName(dictList['propertyCheckStatus'], item.checkStatus)}</Text>
                      <Text style={styles.listItemText}>数量变更为{item.afterNum}个</Text>
                    </View>
                  </View>
                  <View style={styles.listItemBottomBox}>
                    <Text>更新人员：{item.operator}</Text>
                  </View>
                </View>
              })
            }
          </View>
        </View>

      </ScrollView>
      <View style={styles.controlBox}>
        <TouchableOpacity onPress={()=>{navigation.navigate('AssetInStore',{isEdit:true,id:id})}}><Text style={styles.controlText}>修改</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default AssetShowInfo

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
  moduleBox: {
    marginBottom: 10,
    backgroundColor: '#FFF'
  },
  topTitleBox: {
    flexDirection: "row",
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 47,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#efefef'
  },
  titleIcon: {
    fontFamily: 'iconfont',
    fontSize: 20,
    color: '#007EFF',
  },
  titleText: {
    fontSize: 16,
    color: '#007EFF',
    fontWeight: 'bold',
    marginLeft: 11
  },
  listBox: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  detailItemBox: {
    backgroundColor: '#fff',
    minHeight: 53,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  // 列表
  mR10: {
    marginRight: 10
  },
  listTtemBox: {
    paddingVertical: 20
  },
  listItemTopBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexWrap: 'wrap'
  },
  listItemBottomBox: {
    marginTop: 6,
    color: '#999'
  },
  listItemText: {
    fontSize: 14,
    color: '#000',
  },
  descBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

})
