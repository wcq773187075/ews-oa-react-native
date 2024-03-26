import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import FormSelectItem from '../component/FormSelectItem'
import DetailItem from '../component/DetailItem'
import SpliteLine from '../component/SpliteLine'
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import { SafeAreaView } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-hybrid'

const ChangeCourse = ({ route, navigation }) => {

    const [subjects, setSubjects] = useState([]);
    const [item, setItem] = useState({});

    useEffect(() => {
        console.log("route", route.params)
        
        if(route.params.item.modify){
            setItem({...route.params.item.modify,originTeacher:route.params.item.teacher,
                subject:route.params.item.subject,teacher:route.params.item.teacher});
        }else{
            setItem({...route.params.item,id:null,originTeacher:route.params.item.teacher,});
        }

        apiGet(Api.teacher.subjects).then(res => {
            if (res.data.success) {

                setSubjects(res.data.data);
            }

        })
    }, []);

    useEffect(() => {
        if (route.params.data && route.params.data.userList.length > 0) {
            setItem({ ...item, teacherId: route.params.data.userList[0].id, teacher: route.params.data.userList[0].title });
        }


    }, [route.params]);
    const handleSubmit = () => {

        Alert.alert("提示", "确认要保存?", [
            {
                text: '确认', onPress: () => {
                    let subjectName = subjects.filter(e=>e.value==item.subjectId);
                    if(subjectName.length>0){
                        item.subjectName=subjectName[0].name
                    }
                    item.week=item.weekDay
                    apiPost(Api.teacher.courseChange, item).then(res => {
                        if (res.data.success) {
                            // Alert.alert('提示','提交成功');
                            Toast.info('提交成功');
                            // Toast.loading("xx");
                            navigation.navigate('TeacherWork',{id:new Date().getTime()+""});

                        } else {
                            Alert.alert('提示', res.data.msg);
                        }
                    });
                }
            },
            { text: '取消', onPress: () => console.log('取消') },
        ])
        // console.log(formData);  
        // 在这里处理表单提交逻辑，例如发送请求到服务器  
    };
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1 }}>
                {/* <Text>{JSON.stringify(item)}</Text> */}
                <DetailItem style={{ paddingLeft: 15, marginVertical: 0, paddingVertical: 10, backgroundColor: 'white' }} detailStyle={{ paddingLeft: 15, }} titleSize={16} detailSize={16} title={"目前科目"} detail={item.subject} ></DetailItem>
                <SpliteLine></SpliteLine>
                <FormSelectItem label='修改科目' type='select' spliteLine={true} items={subjects} data={item.subjectId}
                 onChangeText={(text) => { setItem({ ...item, subjectId: text }) }}></FormSelectItem>
                <DetailItem style={{ paddingLeft: 15, marginVertical: 0, paddingVertical: 10, backgroundColor: 'white' }} titleSize={16} detailSize={16} detailStyle={{ paddingLeft: 15, }} title={"目前老师"} detail={item.originTeacher} ></DetailItem>
                <SpliteLine></SpliteLine>
                <FormSelectItem label='修改老师' type='navigate' routePath={'SelectPersonnelCommon'} navigation={navigation}
                    routeParams={{ item: route.params.item, from: 'ChangeCourse' }} spliteLine={true} data={item.teacher}></FormSelectItem>

            </ScrollView>
            <TouchableOpacity onPress={handleSubmit}>
                <View style={styles.editBtn}>
                    <Text style={styles.editBtnFont}>提交</Text>
                </View>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

export default ChangeCourse

const styles = StyleSheet.create({
    // 底部按钮
    editBtn: {
        height: 50,
        backgroundColor: 'white',
        shadowOpacity: 0.1,
        justifyContent: 'center',
        alignItems: 'center',
        color: '#007EFF',
        elevation: 5,
        shadowOffset: -1,
        shadowOpacity: 0.1
    },
    editBtnFont: {
        color: '#007EFF',
        fontSize: 15
    },
})