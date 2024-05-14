import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import SpliteLine from '../../../component/SpliteLine'
import DetailItem from '../../../component/DetailItem'
import { apiGet } from '../../../../request/http'
import Api from '../../../../request/api/Api'
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict'
import { Image } from 'react-native-animatable'

export const getSurname = (str) => {
    let surname = str.substring(0, 1)
    return surname
}


export default function ContactInfo({ navigation, route }) {
    const [userName, setUserName] = useState('')
    const [info, setInfo] = useState({ user: {} })
    // 获取用户标签
    const [subject, setSubject] = useState('')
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
        { title: '手机号', detail: '' },
        { title: '角色', detail: '' },
        { title: '部门', detail: '' },
        { title: '职位', detail: '' },
        { title: '人员类型', detail: '' },
        { title: '政治面貌', detail: '' },
        { title: '性别', detail: '' },
    ])
    const updateValue = (data) => {
        let newData = [...detailListData]
        newData[0].detail = data.user.phone
        newData[1].detail = data.roleName
        newData[2].detail = data.departmentName

        // console.log('ddddd', dictList)
        // 职位
        newData[3].detail = getDictName(dictList['position'], data.position)

        // 人员类型
        newData[4].detail = getDictName(dictList['staffType'], data.staffType)

        // 政治面貌
        newData[5].detail = getDictName(dictList['politicalStatus'], data.politicalStatus)
        // 性别
        newData[6].detail = getDictName(dictList['sex'], data.sex)
        setDetailListData(newData)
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
        if(dictList['position']){
            getUserInfo(route.params.id)
        }
        
    }, [dictList])


    return (
        <ScrollView style={styles.contentBody}>
            <View style={styles.descTopBox}>
                <View style={styles.nameBox}>
                    <View style={styles.leftNameBox}>
                        {info.user.avatar ?
                            <View style={{ width: 30, height: 30, borderRadius: 3 }}>
                                <Image style={{ width: 30, height: 30, borderRadius: 3 }} source={{ uri: info.user.avatar }}></Image>
                            </View> : <View style={styles.surname}><Text style={{ color: 'white' }}>{getSurname(userName)}</Text></View>
                        }
                        <Text style={styles.name}>{userName}</Text>
                    </View>
                </View>
                <SpliteLine color='#eee'></SpliteLine>
                <View style={styles.flagBox}>
                    {subject && <View style={styles.flagItem}>
                        <Text style={styles.flagIcon} >{'\ue855'}</Text>
                        <Text style={styles.flagTitle}>{subject}</Text>
                    </View>}
                    {position && <View style={styles.flagItem}>
                        <Text style={styles.flagIcon} >{'\ue855'}</Text>
                        <Text style={styles.flagTitle}>{position}</Text>
                    </View>}
                </View>
            </View>
            <View style={styles.detailBox}>
                {
                    detailListData ? detailListData.map((item, index) => {
                        return <View style={styles.detailItemBox} key={index}>
                            <DetailItem title={item.title} detail={item.detail} style={{ fontSize: 16 }}></DetailItem>
                            {/* <SpliteLine color='#eee'></SpliteLine> */}
                        </View>
                    }) : ''
                }
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    contentBody: {

    },
    descTopBox: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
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
        alignItems: 'center'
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
        fontSize: 16,
        color: '#000',
        marginLeft: 10
    },
    editButton: {
        width: 80,
        height: 30,
        lineHeight: 30,
        verticalAlign: 'middle',
        borderWidth: 1,
        borderColor: '#007FFF',
        color: '#007FFF',
        textAlign: 'center',
        borderRadius: 4
    },
    flagBox: {
        paddingHorizontal: 15,
        paddingVertical: 7,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        flexWrap: 'wrap'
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
        marginVertical: 15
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
    }


})
