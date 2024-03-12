import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import ClassFormItem from '../moralEdu/component/ClassFormItem'
import SpliteLine from '../component/SpliteLine'
import Storage from '../../Storage'
import { getDictName, getDictValueList } from '../../request/api/dict'
const TabTeacher = ({ route,navigation }) => {

    const [dataObj, setDataObj] = useState({ mainTeacher: {}, assistant: {}, classSubjectTeacherList: [], works: [{ time: "2018.9.1~2020.3.1", content: '的点点滴滴点点滴滴点点滴滴的' }, { time: "2018.9.1~2020.3.1", content: '的点点滴滴点点滴滴点点滴滴的' }] });

    const [userInfo,setUserInfo]=useState({id:''});
    const [userData,setUserData]=useState({id:'',user:{}});
    useEffect(() => {
        //   apiGet(Api.moralEdu.classInfo).then((res)=>{
        //     if(res.data.success){
        //        setDataObj(res.data.data);

        //     }else{
        //         Alert.alert('提示',res.data.msg);
        //     }
        //   });
        // setDataObj(route.params)
        getDict();
        getUserInfo();
    }, []);
      // 获取用户信息
  const getUserInfo = async () => {
    let userInfo = await Storage.get('userInfo')
    // console.log('userInfo:', userInfo)
    if(userInfo){
      setUserInfo(userInfo)
      getInfo(userInfo.id);
    }else{
      Storage.clear().then(()=>{
        navigation.navigate('Login')
      })
    }    
  }
    // 获取用户详情
    const getInfo = async (id) => {
        let url = Api.my.myInfo + '/' + id
        console.log(url)
        let res = await apiGet(url)
        if (res.data.success) {
          console.log('用户信息：', res.data.data)
          let infoData = res.data.data
         setUserData(infoData)
        }
      }
        // 所用到的字典
  const [dictList, setDictList] = useState([]);
  const getDict = async () => {
    //职位、人员类型、性别、 民族、党务职位
    const dicts = await getDictValueList(["position", "staffType", "politicalStatus", "sex", "nation", "partyPosition"])
    setDictList(dicts);
  }

    return (
        <View style={{ flex: 1 }}>
            <ScrollView>
                <View style={styles.title}>
                    <Text style={styles.titleFont}>基本信息</Text>
                    <TouchableOpacity onPress={()=>{navigation.navigate('MyEdit',{ id: userInfo.id })}}>
                    <Text style={styles.editBtn} >{'\ue692'}</Text>
                    </TouchableOpacity>
                    
                </View>
                <ClassFormItem label="手机号" content={userData.user.phone} type='phone' />
                <ClassFormItem label="性别" content={getDictName(dictList['sex'], userData.sex)} />
                <ClassFormItem label="出生日期" content={userData.birthDate} />
                <ClassFormItem label="身份证号" content={userData.idCard} />
                <ClassFormItem label="籍贯" content={userData.birthPlace} />
                <ClassFormItem label="民族" content={getDictName(dictList['nation'],userData.nation)} />
                <ClassFormItem label="政治面貌" content={getDictName(dictList['politicalStatus'],userData.politicalStatus)} />
                {/* <ClassFormItem label="入党时间" content={'女'} /> */}
                <ClassFormItem label="毕业院校" content={userData.graduationSchool} />
                <ClassFormItem label="专业" content={userData.major} />
                <ClassFormItem label="学历" content={userData.education} />
                <ClassFormItem label="学位" content={userData.degree} />

                <View style={styles.title}>
                    <Text style={styles.titleFont}>工作经历</Text>
                    <Text style={styles.editBtn} >{'\ue692'}</Text>
                </View>
                {
                    dataObj.works && dataObj.works.map((item, index) => {
                        if (item.time) {
                            return (<View key={index} style={{ padding: 20, paddingTop: 20, paddingBottom: 1, backgroundColor: 'white' }}>
                                <View style={{ flexDirection: "row", alignItems: 'center' }}>
                                    <Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 20, paddingRight: 10 }} >{'\ue605'}</Text>
                                    <Text style={{ fontSize: 16, color: "#666" }}>{item.time}</Text>

                                </View>
                                <Text style={{ fontSize: 16, lineHeight: 24, marginTop: 10, paddingBottom: 15 }}>{item.content}</Text>
                                {index < (dataObj.works.length - 1) && <SpliteLine></SpliteLine>}
                            </View>)
                        }
                    })
                }
                {
                    dataObj.works && (<View style={{ height: 30 }}></View>)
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
