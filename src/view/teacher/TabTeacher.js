import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import ClassFormItem from '../moralEdu/component/ClassFormItem'
import SpliteLine from '../component/SpliteLine'
import { format } from 'date-fns'
import { useFocusEffect } from '@react-navigation/native'
import ScanScreen from '../component/qrCode/ScanScreen'
import { tr } from 'date-fns/locale'
const TabTeacher = ({ route, navigation }) => {
    const [teacherInfo, setTeacherInfo] = useState({ basicInfo: {}, resume: [] });
    const [isQrcode,setIsQrCode] =useState(false);
    useFocusEffect(
        React.useCallback(() => {
          getInfo(route.params.id);
          // 返回一个清理函数，这里不需要所以返回空函数
          return () => { };
        }, []), // 依赖项数组为空，表示只在聚焦时执行一次
      );

    // 获取用户详情
    const getInfo = async (id) => {
        let url = Api.teacher.teacherInfo + id
        console.log(url)
        let res = await apiGet(url)
        console.log(res.data)
        if (res.data.success) {
            console.log('用户信息：', res.data.data)
            let infoData = res.data.data
            setTeacherInfo(infoData)
        } else {
            Alert.alert("提示", res.data.msg);
        }
    }
    // // 所用到的字典
    // const [dictList, setDictList] = useState([]);
    // const getDict = async () => {
    //     //职位、人员类型、性别、 民族、党务职位
    //     const dicts = await getDictValueList(["position", "staffType", "politicalStatus", "sex", "nation", "partyPosition"])
    //     setDictList(dicts);
    // }

    // if(isQrcode){return(<ScanScreen></ScanScreen>)}
    return (
        <View style={{ flex: 1 }}>
            <ScrollView>
                <View style={styles.title}>
                    <Text style={styles.titleFont}>基本信息</Text>
                    <TouchableOpacity onPress={() => { navigation.navigate('MyEdit', { id: route.params.id }) }}>
                        <Text style={styles.editBtn} >{'\ue692'}</Text>
                    </TouchableOpacity>

                </View>
                <TouchableOpacity onPress={()=>{
        navigation.navigate('ScanScreen');
        setIsQrCode(true)
       }}>
        <Text>扫码</Text>
       </TouchableOpacity>
                <ClassFormItem label="手机号" content={teacherInfo.basicInfo.phone} type='phone' />
                <ClassFormItem label="性别" content={teacherInfo.basicInfo.sex} />
                <ClassFormItem label="出生日期" content={teacherInfo.basicInfo.birthDay ? format(teacherInfo.basicInfo.birthDay, 'yyyy-MM-dd') : ''} />
                <ClassFormItem label="身份证号" content={teacherInfo.basicInfo.idCard} />
                <ClassFormItem label="籍贯" content={teacherInfo.basicInfo.birthPlace} />
                <ClassFormItem label="民族" content={teacherInfo.basicInfo.nation} />
                <ClassFormItem label="政治面貌" content={teacherInfo.basicInfo.politicalStatus} />
                <ClassFormItem label="入党时间" content={teacherInfo.basicInfo.joinPartyDate ? format(teacherInfo.basicInfo.joinPartyDate, 'yyyy-MM-dd') : ''} />
                <ClassFormItem label="毕业院校" content={teacherInfo.basicInfo.graduationSchool} />
                <ClassFormItem label="专业" content={teacherInfo.basicInfo.major} />
                <ClassFormItem label="学历" content={teacherInfo.basicInfo.education} />
                <ClassFormItem label="学位" content={teacherInfo.basicInfo.degree} />

                <View style={styles.title}>
                    <Text style={styles.titleFont}>工作经历</Text>
                    <TouchableOpacity onPress={() => { navigation.navigate('TeacherWorkExperience', { id: teacherInfo.id }) }}>
                        <Text style={styles.editBtn} >{'\ue6e4'}</Text>
                    </TouchableOpacity>

                </View>
                {
                    teacherInfo.resume && teacherInfo.resume.map((item, index) => {
                        if (item.startTime) {
                            return (<View key={index} style={{ padding: 20, paddingTop: 20, paddingBottom: 1, backgroundColor: 'white' }}>
                                <View style={{ flexDirection: "row", alignItems: 'center' }}>
                                    <Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 20, paddingRight: 10 }} >{'\ue605'}</Text>
                                    <Text style={{ fontSize: 16, color: "#666",paddingRight:20 }}>{item.startTime}~{item.endTime}</Text>

                                </View>
                                <Text style={{ fontSize: 16, lineHeight: 24, marginTop: 10, paddingBottom: 15 }}>{item.experience}</Text>
                                {index < (teacherInfo.resume.length - 1) && <SpliteLine></SpliteLine>}
                            </View>)
                        }
                    })
                }
                {
                    teacherInfo.resume && (<View style={{ height: 30 }}></View>)
                }

            </ScrollView>
        </View>
    )
}

export default TabTeacher

const styles = StyleSheet.create({
    title: {
        paddingLeft: 20,
        paddingBottom: 5,
        paddingTop: 5,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    titleFont: {
        fontSize: 13,
        color: '#909091'
    },
    editBtn: {
        fontFamily: "iconfont",
        color: "#007EFF",
        fontSize: 23,
        paddingRight: 20
    }
})
