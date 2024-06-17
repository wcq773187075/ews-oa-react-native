import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Surname from '../../../component/Surname';
import { SafeAreaView } from 'react-native-safe-area-context';
import DetailItem from '../../../component/DetailItem';
import { getClockRule } from '../../../../request/api/attendanceClockIn';
import Storage from '../../../../Storage';

const ClockInRule = ({ route, navigation }) => {

    const [data, setData] = useState({ name: "xx", avatar: null, clockInRuleName: "xxxxx" });
    const [userInfo, setUserInfo] = useState({});

    useEffect(() => {
        getData();
        getUserInfo();
    }, []);
    // 获取用户信息
    const getUserInfo = async () => {
        let userInfo = await Storage.get('userInfo')
        console.log('userInfo:', userInfo)
        if (userInfo) {
            setUserInfo(userInfo)
        }
    }
    const getData = async () => {
        const res = await getClockRule(route.params.id);
        console.log(res)
        if (res.data.success) {
            console.log(res.data.data)
            setData(res.data.data);

        }
    }

    return (
        <SafeAreaView edges={['bottom']} >
            <View style={styles.container}>
                <ScrollView style={{}}>
                    <View style={styles.top}>
                        <View style={styles.topIcon}>
                            {/* <Text style={styles.topIconText}>{clockInfo.name}</Text> */}
                            <Surname width={50} borderRadius={50} height={50} fontSize={18} name={userInfo.name} avatarUrl={userInfo.avatar}></Surname>
                        </View>
                        <View style={{ flex: 1 }}>
                            <View >
                                <Text style={styles.topNameText}>{userInfo.name}</Text>

                            </View>
                            <View>
                                <Text style={styles.topPositionText}>
                                    {data.name}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.titleContainer}>
                        <View style={styles.title}>
                            <Text style={styles.titleFont}>打卡时间</Text>
                        </View>
                        <TimeItem title={"上下班打卡"} data={data.workDayConfigs} type={'workDays'}></TimeItem>
                        {data.necessaryClockInConfigs && data.necessaryClockInConfigs.length > 0 && <TimeItem title={"必须打卡日期"} type={'needs'} data={data.necessaryClockInConfigs}></TimeItem>}
                        {data.unnecessaryClockInConfigs && data.unnecessaryClockInConfigs.length > 0 && <TimeItem title={"无需打卡日期"} type={'unneeds'} data={data.unnecessaryClockInConfigs}></TimeItem>}

                    </View>
                    <View style={styles.titleContainer}>
                        <View style={styles.title}>
                            <Text style={styles.titleFont}>打卡范围</Text>
                        </View>
                        <TimeItem title={"打卡地点"} type={'locations'} data={data.clockInLocations}></TimeItem>

                    </View>
                    <View style={styles.titleContainer}>
                        <View style={styles.title}>
                            <Text style={styles.titleFont}>补卡规则</Text>
                        </View>
                        <TimeItem title={"补卡申请"} type="replace" data={[data.replaceLimit]}></TimeItem>
                    </View>

                </ScrollView>
            </View>
        </SafeAreaView>
    )
}

const TimeItem = ({ title, data, type }) => {
    return (<View style={{ padding: 10 }}>
        <Text style={{ fontSize: 15, paddingBottom: 10 }}>{title}</Text>
        {
            data && data.length > 0 && data.map((item,index) => {
                if (type == 'workDays') {
                    let title = item.type;
                    let detail = '';
                    const numberToChinese = { '1': '一', '2': '二', '3': '三', '4': '四', '5': '五', '6': '六', '7': '日' };
                    let times = item.commuteTimeConfigs.map(e => e.workTime).join();
                    title = "工作日:"
                    let days = item.days.split(',').sort((a, b) => a - b).map(element => {
                       return  "周" + numberToChinese[element]
                    });
                    detail=days.toString();
                    

                    // if (days == '1,2,3,4,5') { detail = "周一至周五" }
                    // if (days == '1,2,3,4,5,6') { detail = "周一至周六" }




                    return <View key={index}><DetailItem titleStyle={styles.detailTitle} title={title} titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} titleMarginRight={1} detail={detail} style={styles.detail} ></DetailItem>
                        <DetailItem title="打卡时间:" titleStyle={styles.detailTitle} titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} titleMarginRight={1} detail={times} style={styles.detail}></DetailItem>
                    </View>
                }
                if (type == 'needs') {
                    title = "日期:"
                    let times = item.commuteTimeConfigs.map(e => e.workTime).join();
                    let detail = item.mode == 'Single' ? item.singleDate : item.periodStartDate + "~" + item.periodEndDate;
                    return <View key={index}><DetailItem titleStyle={styles.detailTitle} title={title} titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} titleMarginRight={1} detail={detail} style={styles.detail} ></DetailItem>
                        <DetailItem title="打卡时间:" titleStyle={styles.detailTitle} titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} titleMarginRight={1} detail={times} style={styles.detail}></DetailItem>
                    </View>
                }
                if (type == 'unneeds') {
                    title = "日期:"
                    let detail = item.mode == 'Single' ? item.singleDate : item.periodStartDate + "~" + item.periodEndDate;
                    return <View key={index}><DetailItem titleStyle={styles.detailTitle} title={title} titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} titleMarginRight={1} detail={detail} style={styles.detail} ></DetailItem></View>
                }
                if (type == 'locations') {

                    return <View key={index} style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 5 }} >
                        <Text style={{ fontFamily: "iconfont", fontSize: 20, color: '#666' }}>{'\ue798'}</Text>
                        <Text style={{ color: '#666', fontSize: 15,lineHeight:20 }}>{item.address}</Text></View>
                }
                if (type = "replace") {
                    return <Text key={index} style={{ color: '#666', fontSize: 15 }}> 每月允许补卡次数：{item}次</Text>

                }
            }


            )
        }


    </View>)
}

export default ClockInRule

const styles = StyleSheet.create({

    detail: {
        marginVertical: 0,
    },
    detailTitle: {
        marginRight: 5,
        width: 'auto'
    },
    titleContainer: {
        backgroundColor: "white",
        marginHorizontal: 10,
        marginBottom: 10,
        padding: 10
    },
    titleFont: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#101010'
    },
    title: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ECECEC'
    },

    container: {
    },
    // 顶部
    top: {
        // height: 60,
        padding: 10,
        margin: 10,
        backgroundColor: 'white',
        display: 'flex',
        flexDirection: 'row',
    },
    topIcon: {
        marginLeft: 12,
        marginRight: 12,
    },
    topIconText: {
        textAlign: 'center',
        lineHeight: 42,
        color: 'white',
        fontSize: 16,
    },
    topNameText: {
        color: '#101010',
        fontSize: 16,
    },
    topPositionText: {
        color: '#848484',
        fontSize: 13,
        marginTop: 6,
    },
})