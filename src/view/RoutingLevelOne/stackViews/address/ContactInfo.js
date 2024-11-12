import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Alert, Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import SpliteLine from '../../../component/SpliteLine'
import DetailItem from '../../../component/DetailItem'
import { apiGet, apiGetChat, apiPostChat } from '../../../../request/http'
import Api from '../../../../request/api/Api'
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict'
import Surname from '../../../component/Surname'
import { Image } from 'react-native-animatable'
import Button from '../../../component/Button'

export const getSurname = (str) => {
    let surname = str.substring(0, 1)
    return surname
}


export default function ContactInfo({ navigation, route }) {
    const [userName, setUserName] = useState('')
    const [info, setInfo] = useState({ user: {} })
    const [isQuit, setIsQuit] = useState(false)
    const [position, setPosition] = useState('')

    // 所用到的字典
    const [dictList, setDictList] = useState({});
    const getDict = async () => {
        //职位、人员类型、性别、 民族、党务职位
        const dicts = await getDictValueList(["position", "staffType", "politicalStatus", "sex", "nation", "partyPosition"])
        setDictList(dicts);
        // console.log('获取字典：', dictList)
    }
    const [detailListData, setDetailListData] = useState([
        { title: '性别', detail: '' },
        { title: '手机号', detail: '' },
        { title: '地址', detail: '' },
        { title: '邮箱', detail: '' },
        { title: '部门', detail: '' },
        { title: '出生日期', detail: '' },
        { title: '毕业院校', detail: '' },

    ])
    const updateValue = (data) => {
        let isQuit = data.staffStatus == "quit" ? true : false
        setIsQuit(isQuit)

        let newData = [...detailListData]
        // 性别
        newData[0].detail = getDictName(dictList['sex'], data.sex)
        // 手机号
        newData[1].detail = data.user.phone
        // 地址
        newData[2].detail = data.user.address
        // 邮箱
        newData[3].detail = data.user.email
        // 部门
        newData[4].detail = data.departmentName
        // 出生日期
        newData[5].detail = data.birthDate
        // 毕业院校
        newData[6].detail = data.graduationSchool
        setDetailListData(newData)

        let positionName = getDictName(dictList['position'], data.position)
        setPosition(positionName)
    }
    const getUserInfo = (id) => {
        apiGet(Api.my.myInfo + id).then(res => {
            if (res.data.success) {
                // console.log('获取到的个人信息id：',id)
                console.log('获取到的个人信息：', res.data.data)
                setInfo(res.data.data)
                const data = res.data.data
                setUserName(data.user.name)
                updateValue(data)
            } else {
                Alert.alert('提示', '获取信息失败', [
                    {
                        text: '确定',
                        onPress: () => { },
                        style: 'default',
                    },
                ]);

            }
        })
    }

    useEffect(() => {
        getDict()
    }, [])
    useEffect(() => {
        // console.log('获取到的用户id:', route.params.id)
        console.log(dictList)
        if (dictList['position']) {
            getUserInfo(route.params.id)
        }

    }, [dictList])


    return (
        <ScrollView style={styles.contentBody}>
            <View style={styles.descTopBox}>
                <View style={styles.nameBox}>
                    <View style={styles.leftNameBox}>
                        <Surname name={userName} type='first' width={50} height={50} avatarUrl={info.user.avatar} fontSize={22}></Surname>
                        <View>
                            <View style={styles.nameTagBox}>
                                <Text style={styles.name}>{userName}</Text>
                                {isQuit && <View style={styles.quitTag}><Text style={styles.quitText}>离职</Text></View>}
                            </View>
                            <Text style={styles.companyPosition}>{position}</Text>
                        </View>
                    </View>
                </View>
                <SpliteLine color='#efefef'></SpliteLine>
                <View style={{ height: 1, backgroundColor: '#efefef' }}></View>
                <View style={styles.flagBox}>
                    <View style={{ display: 'flex', flexDirection: 'row' }}>
                        <Image style={{ height: 20, width: 20 }} source={require('../../../../assets/img/companyLeft.png')}></Image>
                        <Text style={{ color: '#101010', marginLeft: 10 }}>山东卓智软件股份有限公司</Text>

                    </View>
                </View>
            </View>
            <View style={styles.detailBox}>
                {
                    detailListData && detailListData.map((item, index) => {
                        return <View style={styles.detailItemBox} key={index}>
                            <DetailItem title={item.title} detail={item.detail ? item.detail : '--'} titleSize={16} detailSize={16}></DetailItem>
                        </View>
                    })
                }
            </View>
            <View style={{ marginHorizontal: 30 }}>
            <Button text="发消息" bgColor="#007EFF" style={{ paddingVertical: 15, fontSize: 16, justifyContent: 'center', alignItems: 'center' }} onPress={() => {

                    console.log("发消息")
                    // apiPostChat(Api.chat.viewGet,{toUserId:route.params.id});
                    navigation.replace("ChatInfo", { toUserId: route.params.id, title: userName, avatar: info.user.avatar })
                }}></Button>
            </View>

        </ScrollView>
    )
}

const styles = StyleSheet.create({
    contentBody: {
        padding: 10,
    },
    descTopBox: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        flex: 1,
        borderRadius: 4,
    },
    nameBox: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10
    },
    leftNameBox: {
        height: 70,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    surname: {
        width: 30,
        height: 30,
        lineHeight: 30,
        backgroundColor: '#007BF6',
        color: "#fff",
        borderRadius: 4,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
    },
    name: {
        fontSize: 18,
        color: '#000',
        fontWeight: 'bold',
        marginLeft: 10
    },
    companyPosition: {
        marginLeft: 10
    },
    editButton: {
        width: 80,
        height: 24,
        lineHeight: 24,
        verticalAlign: 'middle',
        borderWidth: 1,
        borderColor: '#e6e6e6',
        color: '#909090',
        textAlign: 'center',
        borderRadius: 4,
        fontSize: 12,
        fontFamily: 'iconfont',
    },
    flagBox: {
        paddingHorizontal: 15,
        paddingVertical: 7,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        height: 40,

    },
    flagItem: {
        paddingTop: 7,
        paddingBottom: 7,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginHorizontal: 10,
    },
    flagIcon: {
        fontFamily: "iconfont",
        color: "#007EFF",
        fontSize: 20,
    },
    flagTitle: {
        fontSize: 16,
        marginLeft: 5,
        color: '#000'
    },
    detailBox: {
        marginVertical: 10,
        borderRadius: 4,
        paddingHorizontal: 10,
        backgroundColor: 'white'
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
    outLoginBox: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20
    },
    outLoginText: {
        height: 40,
        lineHeight: 32,
        width: '80%',
        color: '#fff',
        backgroundColor: '#007FFF',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        borderRadius: 8,
    },
    nameTagBox: {
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: 'flex-start'
    },
    quitTag: {
        width: 45,
        height: 20,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFEFD6',
        marginLeft: 7
    },
    quitText: {
        color: '#FF7E01',
        fontSize: 12
    }


})

