// 审批消息
import React, { useState, useEffect } from 'react'
import { View, StyleSheet, Text, TouchableOpacity, Image, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import Api from '../../../../request/api/Api';
import SearchInput from '../../../component/SearchInput';
import MyListView from '../../../component/MyListView';
import SpliteLine from '../../../component/SpliteLine';
import Storage from '../../../../Storage';
import Toast from 'react-native-toast-hybrid';
import DetailItem from '../../../component/DetailItem';

const AttendNoticeList = ({ route, navigation }) => {
    const [isInit, setIsInit] = useState(false);
    const [userInfo, setUserInfo] = useState({ id: null });
    useEffect(() => {
        getUserInfo();
    }, []);
    // 获取用户信息
    const getUserInfo = async () => {
        let userInfo = await Storage.get('userInfo')
        // console.log('userInfo:', userInfo)
        if (userInfo) {
            setUserInfo(userInfo)
            let prevItems = param.query.map(item => {
                if (item.fieldName == 'sendUserId') {
                    return { ...item, value: userInfo.id }
                }
                return { ...item }
            })
            setParam({ ...param, query: prevItems });
            setIsInit(true);
        } else {
            Storage.clear().then(() => {
                navigation.navigate('Login')
            })
        }
    }
    const Item = ({ item, index }) => {

        const [it, setIt] = useState({ ...item });
        console.log("SSS", item.data)
        console.log("1111", item)
        return (
            <View style={styles.item}>
                <Text style={{ textAlign: 'center', fontSize: 14, marginBottom: 10, color: '#999', }}>{format(item.created, 'MM-dd HH:mm')}</Text>
                {item.data.type == 'clockIn' && <View style={styles.auditView}>
                    <View style={{ paddingVertical: 3 }}><Text style={styles.titleName}>打卡结果</Text></View>
                    <SpliteLine></SpliteLine>
                    <View style={{ paddingHorizontal: 5, paddingVertical: 10, flexDirection: 'row' }}>
                        <View style={{ justifyContent: "center" }}>
                            <View style={{ padding: 6, backgroundColor: item.data.data.status == 'Normal' ? "#08A71A" : '#FF9900', borderRadius: 60 }}><Text style={{ color: 'white', fontFamily: "iconfont", fontSize: 25 }}>{item.data.data.status == 'Normal' ? '\ue6eb' : '\ue60f'}</Text></View></View>
                        <View>
                            <Text style={{ color: "#101010", fontSize: 18, fontWeight: 'bold', paddingLeft: 10 }}>{format(item.data.data.date, 'HH:mm')} {item.data.data.content}</Text>
                            <Text style={{ paddingLeft: 12, marginTop: 10, fontSize: 14, color: '#9B9B9B' }}>查看详情</Text>
                        </View>
                        {/* {item.data.data.status == 'Normal' && <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={{ padding: 6, backgroundColor: "#08A71A", borderRadius: 60 }}><Text style={{ color: 'white', fontFamily: "iconfont", fontSize: 25 }}>{'\ue6eb'}</Text></View>
                            <Text style={{ color: "#101010", fontSize: 18, fontWeight: 'bold', paddingLeft: 10 }}>{format(item.data.data.date, 'HH:mm')} {item.data.data.content} 正常</Text>

                        </View>}
                        {item.data.data.status == 'Abnormal' && <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={{ padding: 6, backgroundColor: "#FF9900", borderRadius: 60 }}><Text style={{ color: 'white', fontFamily: "iconfont", fontSize: 25 }}>{'\ue60f'}</Text></View>
                        </View>} */}

                    </View>
                </View>
                }
                {item.data.type == 'changeRule' && <View style={styles.auditView}>
                    <Text style={{ fontSize: 18, color: '#101010', fontWeight: 'bold' }}>{it.title}</Text>
                    <View style={{ paddingTop: 12 }}>
                        <DetailItem title="规则类型" titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail={'固定上下班'} style={styles.detail}></DetailItem>
                        <DetailItem title="打卡时间" titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail={item.data.clockRuleInfo.clockTimeSummary} style={styles.detail}></DetailItem>
                        <DetailItem title="打卡位置" titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail={item.data.clockRuleInfo.locations} style={styles.detail}></DetailItem>
                        <DetailItem title="生效日期" titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail={item.data.clockRuleInfo.effectiveDate} style={styles.detail}></DetailItem>
                    </View>
                    <View style={styles.showDetail}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={{ fontSize: 15, color: '#9B9B9B' }}>查看详情</Text><Text style={{ fontFamily: "iconfont", color: "#8A8A8A", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text></View>
                    </View>
                </View>
                }

                {item.data.type == 'month' && <View style={styles.auditView}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        {it.readStatus == 0 && <View style={{ backgroundColor: '#FF9900', borderRadius: 10, padding: 5, marginRight: 5 }}></View>}
                        <Text style={{ fontSize: 18, color: '#101010', fontWeight: 'bold' }}>{it.title}</Text>
                    </View>
                    <View style={{ justifyContent: 'center', alignItems: 'center', flexDirection: "row", marginTop: 15 }}>

                        <View style={{ justifyContent: "center", alignItems: "center", marginTop: 1, marginBottom: 30, marginRight: 20 }}>
                            <Text style={{ color: '#101010', fontSize: 25, padding: 10, fontWeight: 'bold' }}>{item.data.data.normal}</Text>
                            <Text style={{ color: '#9B9B9B', fontSize: 16 }}>正常天数</Text>
                        </View>
                        <View style={{ justifyContent: "center", alignItems: "center", marginTop: 1, marginBottom: 30, marginLeft: 20 }}>
                            <Text style={{ color: '#C70909', fontSize: 25, padding: 10, fontWeight: 'bold' }}>{item.data.data.unNormal}</Text>
                            <Text style={{ color: '#9B9B9B', fontSize: 16 }}>异常天数</Text>
                        </View>

                    </View>

                    <View style={styles.showDetail}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View style={{ flexDirection: 'row' }}>
                                {item.data.data.lackNum > 0 && <Text style={{ fontSize: 15, color: '#9B9B9B' }}>缺卡{item.data.data.lackNum}次</Text>}
                                {item.data.data.late > 0 && <Text style={{ fontSize: 15, color: '#9B9B9B' }}> 迟到{item.data.data.late}次</Text>}
                                {item.data.data.early > 0 && <Text style={{ fontSize: 15, color: '#9B9B9B' }}> 早退{item.data.data.early}次</Text>}
                                 {item.data.data.outsite > 0 && <Text style={{ fontSize: 15, color: '#9B9B9B' }}> 范围外{item.data.data.outsite}次</Text>}
                            </View>

                            <Text style={{ fontFamily: "iconfont", color: "#8A8A8A", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text></View>
                    </View>

                </View>
                }



                {item.data.type == 'changeRule1' && <View style={styles.auditView}>
                    <Text style={styles.titleName}>审批消息</Text>
                    <View style={{ justifyContent: "center", alignItems: "center", marginTop: 1, marginBottom: 30 }}>
                        <Text style={{ color: '#101010', fontSize: 25, padding: 10, fontWeight: 'bold' }}>3</Text>
                        <Text style={{ color: '#9B9B9B', fontSize: 16 }}>待处理审批数</Text>
                    </View>
                    <Text style={{ marginBottom: 10, color: '#101010' }}>截止目前你共有3条审批，请及时处理！</Text>
                    <View style={styles.showDetail}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={{ fontSize: 15, color: '#9B9B9B' }}>前往审批</Text><Text style={{ fontFamily: "iconfont", color: "#8A8A8A", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text></View>
                    </View>
                </View>
                }
            </View>
        );
    }
    const toSearch = (queryTitle) => {
        let prevItems = param.query.map(item => {
            if (item.fieldName == 'content') {
                return { ...item, value: queryTitle }
            }
            return { ...item }
        }
        )
        console.log("cccccccc", prevItems)
        setParam({ ...param, query: prevItems }
        )
    }
    const [param, setParam] = useState({
        page: 1,
        size: 10,
        query: [{
            "operator": "EQ",
            "fieldName": "messageType",
            "value": 'kaoqitongji'
        },
        {
            "operator": "LIKE",
            "fieldName": "content",
            "value": null
        },
        {
            "operator": "EQ",
            "fieldName": "sendUserId",
            "value": userInfo.id
        }
        ],
        sorters: [
            {
                "property": "created",
                "direction": "DESC"
            }
        ],
    })
    const renderItem = ({ item, index }) => (
        <TouchableOpacity onPress={() => {
            if (item.data.type == 'clockIn') {
                navigation.navigate("AattendanceClockInTabs", {
                    screen: 'Statistics',
                    id: item.id,
                })
            }
            if (item.data.type == 'changeRule') {
                navigation.navigate("ClockInRule", {
                    id: item.data.clockRuleInfo.id,
                })
            }
            if (item.data.type == 'month') {
                navigation.navigate("AattendanceClockInTabs", {
                    screen: 'Statistics',
                    id: item.id,
                })
            }

        }} >
            <Item item={item} index={index} />
        </TouchableOpacity>

    );
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <SearchInput onSubmitEditing={() => {
                // toSearch();
            }}
                // setQuery({...query,value:inputValue})
                onChangeText={(inputValue) => { console.log(inputValue); toSearch(inputValue) }}></SearchInput>

            {isInit && <MyListView
                style={styles.flatListBox}
                separatorStyle={styles.separator}
                renderItem={renderItem}
                setParam={setParam}
                param={param}
                requsetUrl={Api.message.typeList}
            >
            </MyListView>}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    auditView: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 15
    },
    showDetail: {
        borderTopColor: '#EFEFEF',
        borderTopWidth: 1,
        width: "100%",
        height: 50,
        marginBottom: -20,
        justifyContent: 'center'

    },
    btnView: {
        flex: 1,
        paddingHorizontal: 10
    },
    btn: {
        fontSize: 15,
        paddingVertical: 10,
        alignItems: 'center'
    },
    titleName: {
        paddingBottom: 10,
        fontSize: 15,
        color: '#9B9B9B'
    },
    detail: {
        marginVertical: 2,
    },
    reads: {
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 15,
        paddingRight: 15,
        // flex: 1,
    },
    item: {
        marginHorizontal: 15,
        marginTop: 20,
    },
    image: {
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        width: '100%',
        aspectRatio: 2,
    },
    view: {
        marginTop: 15,
    },
    deptView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingBottom: 5
    },
    deptName: {
        color: "#999"
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    modalView: {
        margin: 10,
        width: '85%',
        height: "30%",
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    button: {
        borderRadius: 6,
        padding: 10,
        width: 100,
        elevation: 2,
    },
    buttonClose: {
        backgroundColor: '#2196F3',
    },
    buttonConfirm: {
        backgroundColor: '#007AF6',
        marginLeft: 10,
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    input: {
        fontSize: 16,
        flex: 1,
        borderWidth: 1,
        borderColor: 'white',
        borderRadius: 5,
        padding: 10,
        marginBottom: 20,
        width: '100%',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center'
    },
});
export default AttendNoticeList;
