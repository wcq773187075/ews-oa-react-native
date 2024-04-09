// 物品详情
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import DetailItem from '../component/DetailItem'
import { apiGet } from '../../request/http'
import Api from '../../request/api/Api'
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict'
import { format } from 'date-fns'
import UploadFileView from '../component/UploadFileView'
import SpliteLine from '../component/SpliteLine'
import { useFocusEffect } from '@react-navigation/native'

const GoodsInfo = ({ navigation,route }) => {
    const [id,setId] = useState('')
    // 资产信息
    const [assetInfo, setAssetInfo] = useState([])
    // 入库记录
    const [inStore, setInStore] = useState([])
    //领用记录
    const [useRecords, setUseRecords] = useState([])
    // 单位
    const [unit, setUnit] = useState('')

    const [dictList, setDictList] = useState([]);
    const getDict = async () => {
        const dicts = await getDictValueList(["goodsType",])
        setDictList(dicts);
    }
    useFocusEffect(React.useCallback(() => {
        console.log(route.params.id)
        setId(route.params.id)
        getDict()
        apiGet(Api.asset.goodsInfo + route.params.id).then(async res => {
            console.log('详情', res)
            if (res.data.success) {
                let resultData = res.data.data
                setAssetInfo([
                    { title: '物品编号', detail: resultData.goodsNo },
                    { title: '物品名称', detail: resultData.goodsName },
                    { title: '物品规格', detail: resultData.goodsSpecs },
                    { title: '资产类别', detail: resultData.goodsType },
                    { title: '存放仓库', detail: resultData.warehouseName },
                    { title: '安全库存', detail: resultData.safeInventory },
                    { title: '在库数量', detail: resultData.currentInventory },
                    { title: '计量单位', detail: resultData.unit },
                ])
                setInStore([...resultData.goodsStorageRecordList])
                setUseRecords([...resultData.goodsUseRecords])
                setUnit(resultData.unit)
            } else {
                Alert.alert('提示', "信息获取异常！")
            }
        })
        // 返回一个清理函数，这里不需要所以返回空函数
        return () => { };
      }, []), // 依赖项数组为空，表示只在聚焦时执行一次)
    )
    
    return (
        <View style={styles.container}>
            <ScrollView style={styles.content}>
                {/* 资产信息 */}
                <View style={styles.moduleBox}>
                    <View style={styles.topTitleBox}>
                        <Text style={styles.titleIcon}>{'\ue827'}</Text>
                        <Text style={styles.titleText}>物品信息</Text>
                    </View>
                    <View style={styles.listBox}>
                        {
                            assetInfo && assetInfo.map((item, index) => {
                                return <View style={styles.detailItemBox} key={index}>
                                    {/* <DetailItem title={item.title} detail={item.detail} ></DetailItem> */}
                                    {item.title === '资产类别' ? (<DetailItem title={item.title} detail={getDictName(dictList['goodsType'], item.detail)} ></DetailItem>) : item.title === '资产状态' ? (<DetailItem title={item.title} detail={getDictName(dictList['propertyStatus'], item.detail)} ></DetailItem>) : (<DetailItem title={item.title} detail={item.detail} ></DetailItem>)}
                                </View>
                            })
                        }
                    </View>
                </View>

                {/* 入库记录 */}
                <View style={styles.moduleBox}>
                    <View style={styles.topTitleBox}>
                        <Text style={styles.titleIcon}>{'\ue773'}</Text>
                        <Text style={styles.titleText}>入库记录</Text>
                    </View>
                    <View style={styles.listBox}>
                        {
                            inStore && inStore.map((item, index) => {
                                return <View style={styles.listTtemBox} key={index}>
                                    <View style={styles.listItemTopBox}>
                                        <Text style={[styles.listItemText, styles.mR10]}>{format(item.updated, 'yyyy-MM-dd')}</Text>
                                        <View style={styles.descBox} >
                                            <Text style={styles.listItemText}>入库数量{item.inCount}{unit}</Text>
                                        </View>
                                    </View>
                                    <View style={styles.listItemBottomBox}>
                                        <Text>操作人：{item.operator}</Text>
                                    </View>
                                </View>
                            })
                        }
                    </View>
                </View>

                {/* 领用记录 */}
                <View style={styles.moduleBox}>
                    <View style={styles.topTitleBox}>
                        <Text style={styles.titleIcon}>{'\ue773'}</Text>
                        <Text style={styles.titleText}>领用记录</Text>
                    </View>
                    <View style={styles.listBox}>
                        {
                            useRecords && useRecords.map((item, index) => {
                                return <View style={styles.listTtemBox} key={index}>
                                    <View style={styles.listItemTopBox}>
                                        <Text style={[styles.listItemText, styles.mR10]}>{format(item.updated, 'yyyy-MM-dd')}</Text>
                                        <View style={styles.descBox} >
                                            <Text style={styles.listItemText}>领用数量{item.outCount}{unit}</Text>
                                        </View>
                                    </View>
                                    <View style={styles.listItemBottomBox}>
                                        <Text>领用人：{item.user}</Text>
                                    </View>
                                </View>
                            })
                        }
                    </View>
                </View>

            </ScrollView>
            <View style={styles.controlBox}>
                <TouchableOpacity onPress={() => {
                    navigation.navigate('GoodsAdd', { id: id, isEdit: true })
                }}><Text style={styles.controlText}>修改</Text></TouchableOpacity>
            </View>
        </View>
    )
}

export default GoodsInfo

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
