// 新增仓库
import { Alert, ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import Toast from 'react-native-toast-hybrid'
import SpliteLine from '../component/SpliteLine'
import ClassWorkUploadSelectItem from '../moralEdu/component/ClassWorkUploadSelectItem'
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict'
import DetailItem from '../component/DetailItem'

const StoreManageInfo = ({ navigation, route }) => {
    useEffect(()=>{
        let id = route.params.id
        setId(id)   
        getAssetManageInfo(id)      
    },[])
    const [id,setId] = useState()
    const [form,setForm] = useState({})
    const [name,setName] = useState('')
    const getAssetManageInfo = (id)=>{
        const param = {
            page: 1,
            size: 10,
            query: [
              {
                "operator": "EQ",
                "fieldName": "id",
                "value":id
              },
            ],
            example: {},
            sorters: [
              {
                property: "created",
                direction: "DESC"
              }
            ]
          }
          console.log(param)
        apiPost(Api.asset.warehouseList,param).then(res=>{
            console.log(res.data.data.result[0])
            if(res.data.success){
                let resData = res.data.data.result[0]
                setName(resData.user.user.name)
                setForm(resData)
            }else{
                Alert.alert('提示','信息获取失败',[{
                    text:'确定',
                    onPress:()=>{}
                }])
            }
        })
    }


    const [dictList, setDictList] = useState([]);
    const getDict = async () => {
        setDictList({warehouseStatus:[
            {"collection": "warehouseStatus", "collectionName": "仓库状态","dictKey": "启用", "id": "0", "name": "启用", "sort": 0,  "value": 'true'},
            {"collection": "warehouseStatus", "collectionName": "仓库状态","dictKey": "停用", "id": "1", "name": "停用", "sort": 1, "value": 'false'}
        ]});
    }
    useEffect(() => {
        getDict();
    }, [])

    const deleteStore = ()=>{
        Alert.alert('提示','确定要删除此仓库吗？',[
            {
                text:'确定',
                onPress:()=>{
                    apiPost(Api.asset.warehouseDelete,[id]).then(res=>{
                        if(res.data.success){
                            Toast.info('仓库删除成功')
                            navigation.goBack()
                        }else{
                            Toast.info('仓库删除失败')
                        }
                    })
                }
            },
            {
                text:'取消',
                onPress:()=>{}
            }
        ])
       
    }
   

    

    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={styles.container}>
                <View style={styles.listBox}>
                <View style={[styles.userNameBox, { paddingVertical: 3 }]}>
                        <DetailItem title='仓库名称' detailStyle={{ paddingLeft: 13 }} placeholder='请选择' detail={form.name} titleSize={16} detailSize={16} titleColor={'#333'} detailColor={'#101010'}></DetailItem>                       
                    </View>
                    <SpliteLine></SpliteLine>
                    <View style={[styles.userNameBox, { paddingVertical: 3 }]}>
                        <DetailItem title='仓库位置' detailStyle={{ paddingLeft: 13 }} placeholder='请选择' detail={form.position} titleSize={16} detailSize={16} titleColor={'#333'} detailColor={'#101010'}></DetailItem>                       
                    </View>
                    <SpliteLine></SpliteLine>
                    <View style={[styles.userNameBox, { paddingVertical: 3 }]}>
                        <DetailItem title='负责人' detailStyle={{ paddingLeft: 13 }} placeholder='请选择' detail={name} titleSize={16} detailSize={16} titleColor={'#333'} detailColor={'#101010'}></DetailItem>                       
                    </View>
                    <SpliteLine></SpliteLine>
                    <View style={[styles.userNameBox, { paddingVertical: 3 }]}>
                        <DetailItem title='仓库状态' detailStyle={{ paddingLeft: 13 }} placeholder='请选择' detail={getDictName(dictList['warehouseStatus'],JSON.stringify(form.enable))} titleSize={16} detailSize={16} titleColor={'#333'} detailColor={'#101010'}></DetailItem>                       
                    </View>
                    <SpliteLine></SpliteLine>
                </View>
            </ScrollView>
            <View style={styles.controlBox}>
                <TouchableOpacity onPress={() => { deleteStore() }}><Text style={styles.controlText}>删除</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate('StoreManageAdd',{isEdit:true,id:id}) }}><Text style={styles.controlText}>编辑</Text></TouchableOpacity>
            </View>
        </View>
    )
}

export default StoreManageInfo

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
})