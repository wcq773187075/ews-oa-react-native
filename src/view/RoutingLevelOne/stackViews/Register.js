import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiGet, apiPost } from '../../../request/http';
import Api from '../../../request/api/Api';
import Toast from 'react-native-toast-hybrid';
import FormSelectItem from '../../component/FormSelectItem';
import { da } from 'date-fns/locale';

const Register = ({navigation}) => {

    const [data,setData] = useState({});
    const [user,setUser] = useState({});
    const [roleId,setRoleId] = useState('5ae89937-5418-424b-9daa-5690f14e72b9');
    useEffect(()=>{getRole()},[]);
    const  getRole= async ()=>{
        console.log('22222')
       apiGet(Api.my.role).then(res=>{
        console.log(res)
        if(res.data.success&&res.data.data){
            console.log('3333')
           const roles= res.data.data.filter(e=>e.nickname=='游客');
           if(roles){
            console.log(roles)
            setRoleId(roles[0].id);

           }
        }
       })
       
    }
    const handleSubmit = () => {
        Alert.alert("提示", "确认要保存?", [
            { text: '取消', onPress: () => console.log('取消') },
            { text: '确认', onPress: () => {
                user.roleId=roleId;
                data['user']=user;
                data['position']='游客';
                data['staffStatus']='service';
                // data['roleId']=roleId;
                console.log(data)
                apiPost(Api.my.register,data).then(res=>{
                    if(res.data.success){
                        // Alert.alert('提示','提交成功');
                        // Toast.info('提交成功');
                        Alert.alert('提示','提交成功,请等待管理员审核后进行使用',[{ text: '确定', onPress: () => { navigation.replace('Login'); } }]);
                        // Toast.loading("xx");
                        // navigation.navigate('ClassCheckList',{type:"upload"});
                       
                    }else{
                        Alert.alert('提示',res.data.msg);
                    }
                });
            } },
            
        ])
        // console.log(formData);  
        // 在这里处理表单提交逻辑，例如发送请求到服务器  
    };


    return (
        <SafeAreaView style={{flex:1}} edges={['bottom']}>


        <ScrollView style={styles.container}>
      
            <FormSelectItem type='text' require={true} label={"姓名"}   spliteLine={true} onChangeText={(text)=>{setUser({...user,username:text,name:text})}} placeholder={"请输入"} ></FormSelectItem>

            <FormSelectItem type='num' rightLabel={' '} require={true} label={"手机号"} spliteLine={true} onChangeText={(text)=>{setUser({...user,phone:text})}} placeholder={"请输入"}></FormSelectItem>
            <FormSelectItem type='text' require={true} label={"密码"} spliteLine={true} onChangeText={(text)=>{setUser({...user,password:text})}} placeholder={"大写+特殊字符+数字"}></FormSelectItem>
            <FormSelectItem type='text' require={true} label={"姓名"} spliteLine={true} ></FormSelectItem>
            <FormSelectItem type='text' require={false} label={"单位"} spliteLine={true}  ></FormSelectItem>
            <FormSelectItem type='text' require={false} label={"地址"} spliteLine={true}></FormSelectItem>
            <FormSelectItem type='text' require={false} label={"性别"} spliteLine={true}></FormSelectItem>
            {/* <FormSelectItem type='text' require={true} label={"职    位"}   spliteLine={true} onChangeText={(text)=>{setData({...data,position:text})}} placeholder={"请输入"} ></FormSelectItem> */}
           
        </ScrollView>

            <TouchableOpacity onPress={handleSubmit}>
                <View style={styles.editBtn}>
                    <Text style={styles.editBtnFont}>提交</Text>
                </View>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

export default Register

const styles = StyleSheet.create({

    container:{
     flex:1
    },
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
