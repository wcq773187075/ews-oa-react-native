// 新增仓库
import { Alert, ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import Toast from 'react-native-toast-hybrid'
import SpliteLine from '../component/SpliteLine'
import ClassWorkUploadSelectItem from '../moralEdu/component/ClassWorkUploadSelectItem'
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict'
import DetailItem from '../component/DetailItem'

const StoreManageAdd = ({ navigation, route }) => {
    const [dictList, setDictList] = useState([]);
    const [id, setId] = useState('')
    const getDict = async () => {
        // const dicts = await getDictValueList(["warehouseStatus"])
        // console.log(dicts["warehouseStatus"])
        setDictList({
            warehouseStatus: [
                { "collection": "warehouseStatus", "collectionName": "仓库状态", "dictKey": "启用", "id": "0", "name": "启用", "sort": 0, "value": 'true' },
                { "collection": "warehouseStatus", "collectionName": "仓库状态", "dictKey": "停用", "id": "1", "name": "停用", "sort": 1, "value": 'false' }
            ]
        });
    }
    useEffect(() => {
        navigation.setOptions({ title: route.params.isEdit == true ? '仓库修改' : '新增仓库' })
        if (route.params.isEdit == true) {
            setId(route.params.id)
            getAssetManageInfo(route.params.id)
        }
        getDict();
    }, [])
    // 
    const [name, setName] = useState('')
    const getAssetManageInfo = (id) => {
        const param = {
            page: 1,
            size: 10,
            query: [
                {
                    "operator": "EQ",
                    "fieldName": "id",
                    "value": id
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
        apiPost(Api.asset.warehouseList, param).then(res => {
            console.log('查询结果', res.data.data.result[0])
            if (res.data.success) {
                let resData = res.data.data.result[0]
                let name = resData.user.user.name

                setForm({ ...resData, userName: name, enable: JSON.stringify(resData.enable) })
            } else {
                Alert.alert('提示', '信息获取失败', [{
                    text: '确定',
                    onPress: () => { }
                }])
            }
        })
    }



    /**
    * 选择人员返回页面时，获取人员数据
    */
    useEffect(() => {

        if (route.params && route.params.data && route.params.data.userList) {
            let userId, userName = ''
            console.log(route.params.data.userList)
            let userListData = route.params.data.userList
            if (userListData.length > 0) {
                userId = userListData[0].id
                userName = userListData[0].title
                setForm({ ...form, userId: userId, userName: userName, })
            }
        }
    }, [route.params])

    const toSubmit = () => {
        let isCanSubmit = isWriteIn()
        console.log('结果：', isCanSubmit)
        console.log('form', form)
        if (isCanSubmit) {
            let url = ''
            if (route.params.id) {
                url = Api.asset.warehouseUpdate                
            } else {
                url = Api.asset.warehouseAdd
            }
            console.log(url)
            apiPost(url, form).then(res => {
                console.log('res--------',res)
                if (res.data.success) {
                    Toast.info('提交成功')
                    navigation.navigate('StoreManage')
                } else {
                    let resMsg = res.data.msg
                    Alert.alert('提示', resMsg, [
                        {
                            text: '确定',
                            onPress: () => { },
                            style: 'default',
                        }
                    ])
                }
            })
        }
    }

    const [form, setForm] = useState({})
    // 要判断t对象中的所有属性是否都是false
    function areAllPropertiesFalse(obj) {
        // 遍历对象的所有可枚举属性  
        for (let key in obj) {
            if (obj.hasOwnProperty(key)) { // 确保属性是对象自身的，而不是原型链上的  
                // 如果找到任何一个属性不是false，则返回false  
                if (obj[key] !== false) {
                    return false;
                }
            }
        }
        // 如果没有找到任何不是false的属性，则返回true  
        return true;
    }
    // 判断form中，字段是否为空
    const isWriteIn = () => {
        console.log(Object.keys(requireList))
        let keys = Object.keys(requireList)
        let newRequireList = { ...requireList }

        keys.forEach((item) => {
            if (!form[item]) {
                newRequireList[item] = true
            } else {
                newRequireList[item] = false
            }
            console.log(newRequireList)

        })
        setRequireList({ ...newRequireList })
        return areAllPropertiesFalse(newRequireList)
    }
    const [requireList, setRequireList] = useState(
        {
            name: false,
            enable: false,
        }
    )

    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={styles.container}>
                <View style={styles.listBox}>
                    <View style={styles.inputItemBox}>
                        <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>仓库名称</Text><Text style={styles.require}>*</Text></View>
                        <View style={styles.inputBox}>
                            <TextInput style={styles.input} value={form.name} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                                setForm({ ...form, name: val })
                            }}  ></TextInput>
                        </View>
                    </View>
                    {requireList.name && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
                    <SpliteLine></SpliteLine>
                    <View style={styles.inputItemBox}>
                        <View style={styles.inputTitleBox}><Text style={styles.inputTitle}>仓库位置</Text></View>
                        <View style={styles.inputBox}>
                            <TextInput style={styles.input} value={form.position} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
                                setForm({ ...form, position: val })
                            }} ></TextInput>
                        </View>
                    </View>
                    <SpliteLine></SpliteLine>
                    <TouchableOpacity style={[styles.userNameBox, { paddingVertical: 3 }]} onPress={() => {
                        navigation.navigate('SelectPersonnelCommon', {
                            from: 'StoreManageAdd',
                        });
                    }}>
                        <DetailItem title='负责人' detailStyle={{ paddingLeft: 13 }} placeholder='请选择' detail={form.userName} titleSize={16} detailSize={16} titleColor={'#333'} detailColor={'#101010'}></DetailItem>
                        <Text style={{ fontFamily: "iconfont", fontSize: 20, color: '#999' }} >{'\ue6ea'}</Text>
                    </TouchableOpacity>
                    <SpliteLine></SpliteLine>
                    <ClassWorkUploadSelectItem data={form.enable} selectStyle={{ paddingLeft: 18 }} items={dictList['warehouseStatus']} label='仓库状态' type='select' require={true} onChange={(val) => {
                        setForm({ ...form, enable: val })
                        console.log(val)
                    }} />
                    {requireList.enable && <View style={{ paddingLeft: 15 }}><Text style={{ color: 'red' }}>必填项</Text></View>}
                    <SpliteLine></SpliteLine>
                </View>
            </ScrollView>
            <View style={styles.controlBox}>
                <TouchableOpacity onPress={() => { navigation.goBack() }}><Text style={styles.controlText}>取消</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => { toSubmit() }}><Text style={styles.controlText}>保存</Text></TouchableOpacity>
            </View>
        </View>
    )
}

export default StoreManageAdd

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