// 登录页
// import { Text, View,Button } from 'react-native';
// export default function Login({navigation}) {
//     return (
//         <View ><Text>登录页面内容</Text>
//         <Button
//                 title="Go to 主页"
//                 onPress={() => navigation.navigate('RoutingLevelOneTabs')}
//               />
//         </View>
//     );
//   }
// import RoutingLevelOneTabs from

import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, TouchableOpacity, ImageBackground, Image, TouchableWithoutFeedback, Keyboard, Dimensions } from 'react-native';
import axios from 'react-native-axios';
import { BASE_URL, apiGet, apiPost } from '../../../request/http'
import CryptoJS from "crypto-js"
import Storage from '../../../Storage';
import Api from '../../../request/api/Api';
import { StackActions, NavigationActions } from '@react-navigation/native';
import DeviceInfo from 'react-native-device-info';
import { getDictValueList } from '../../../request/api/dict';
// import Ionicons from 'react-native-vector-icons/Ionicons'

export default function Login({ navigation }) {

    const [isRegister,setIsRegister] =useState(false);


    useEffect(()=>{
        getDict();
    },[]);
    const getDict = async () => {
        //职位、人员类型、性别、 民族、党务职位
        const dicts = await getDictValueList(["sys_config"])

        console.log(dicts)
        const registerDict = dicts['sys_config'].filter(e=>e.dictKey=='is_register');
       
        console.log(registerDict)
        if(registerDict&&registerDict[0].value=='1'){
            setIsRegister(true);
        }
    
      }

    const encryptPassword = (password) => {
        const str = CryptoJS.enc.Utf8.parse(password)
        const encryptedData = CryptoJS.AES.encrypt(str, CryptoJS.enc.Utf8.parse('abcdefgabcdeqwer'), {
            iv: CryptoJS.enc.Utf8.parse('fc6cb28893f45bww'),
            mode: CryptoJS.mode.CBC, // AES加密模式
            padding: CryptoJS.pad.Pkcs7 // 填充方式
        })
        return CryptoJS.enc.Base64.stringify(encryptedData.ciphertext) // 返回base64格式密文
    }

    // 设置公共的请求头信息
    const headersConfig = {
        'Content-Type': 'application/json;charset=UTF-8',
    };
    const [_username, setUsername] = useState('');
    const [_password, setPassword] = useState('');
    const [_secureTextEntry, setSecureTextEntry] = useState(true)

    const onSecureTextEntryChang = () => {
        setSecureTextEntry(!_secureTextEntry)
    }



    const handleLogin = async () => {
        if (!_username.trim()) {
            Alert.alert(
                '提示',
                '请输入用户名！',
                [
                    {
                        text: "确定",
                        onPress: () => { },
                        style: 'default'
                    }
                ]
            )
            return
        }
        if (!_password.trim()) {
            Alert.alert(
                '提示',
                '请输入密码！',
                [
                    {
                        text: "确定",
                        onPress: () => { },
                        style: 'default'
                    }
                ]
            )
            return
        }

        let url = 'framework/boot/user/login'
        const data = {
            _username: _username,
            _password: encryptPassword(_password)
        }
        // 在这里处理用户名密码验证等操作
        const res = await axios({
            method: 'POST',
            url: `https://${BASE_URL}/${url}`,
            data,
            headers: headersConfig,
        });
        const resData = res.data
        if (resData.success) {
            await Storage.set('EWS_Token_RN', resData.data)
            // let token = await Storage.get('EWS_Token_RN');

            const userRes = await apiGet(Api.my.myUserInfo, {})

            if (userRes.data.success) {
                let resData = userRes.data.data
                console.log('结果：', resData.userInfo);
                let toHome = true;
                const deviceCode = DeviceInfo.getUniqueIdSync();
                if (resData.userInfo.deviceCode) {
                    if (resData.userInfo.deviceCode != deviceCode) {
                        Alert.alert("注意", "您的账号已在" + resData.userInfo.deviceName + "设备上绑定，请在原设备上进行解绑或联系管理员解绑！");
                        toHome = false;
                    } else {
                        await Storage.set('userInfo', resData.userInfo)
                    }
                } else {
                    await Storage.set('userInfo', resData.userInfo)
                    //bind
                    const bindResult = await apiPost(Api.message.bindDevice, { code: deviceCode, name: DeviceInfo.getBrand() + "-" + DeviceInfo.getDeviceNameSync() });
                }


                if (toHome) {

                    // navigation.navigate('RoutingLevelOneTabs')
                    // navigation.navigate('RoutingLevelOneTabs', { screen: 'Home' })
                    // 在你的组件中
                    const resetAction = StackActions.replace('RoutingLevelOneTabs', { screen: 'Home' });
                    navigation.dispatch(resetAction);
                }

            }
        } else {
            Alert.alert(
                '提示',
                resData.msg,
                [
                    {
                        text: "确定",
                        onPress: () => { },
                        style: 'default'
                    }
                ]
            )
        }
    }
    return (
        <TouchableWithoutFeedback style={styles.bodyBox} onPress={() => { Keyboard.dismiss(); }} >
            <ImageBackground source={require('../../../assets/img/beijing.jpg')} style={{ flex: 1, padding: 20, justifyContent: "center" }}>

                <View style={styles.titleBox}>
                    <Text style={styles.title}></Text>
                    <Text style={styles.title}>欢迎使用卓智协同办公平台！</Text>
                </View>

                <View style={[styles.cellItem]}>
                    <TextInput style={[styles.inputBox]} placeholderTextColor={'#ccc'}
                        placeholder="请输入用户名"
                        onChangeText={_username => setUsername(_username)}
                        value={_username}
                    />
                </View>
                {/* <Text style={styles.tipTitle}>密码</Text> */}
                <View style={[styles.cellItem]}>
                    <TextInput style={[styles.inputBox]} placeholderTextColor={'#ccc'}
                        secureTextEntry={_secureTextEntry}
                        placeholder="请输入密码"
                        onChangeText={_password => setPassword(_password)}
                        value={_password}
                    />
                    <TouchableOpacity style={styles.passwordEyes} onPress={onSecureTextEntryChang}>
                        {_secureTextEntry ? (
                            <Text style={styles.iconfontImg} >{'\ue693'}</Text>) : (<Text style={styles.iconfontImgShow} >{'\ue66c'}</Text>)
                        }
                    </TouchableOpacity>
                </View>
                {
                    isRegister&&<TouchableOpacity style={styles.register} onPress={()=>{
                        navigation.navigate('Register');
                    }}><Text style={{color:"blue"}}>用户注册</Text></TouchableOpacity>
                }
                
                <TouchableOpacity style={styles.loginButtonBox} onPress={handleLogin} >
                    <View style={styles.loginButton}>
                        <Text style={{ color: 'white', fontSize: 16 }}>
                            登录
                        </Text>
                    </View>

                </TouchableOpacity>
                <View style={styles.copyRightBox}>
                    <View style={styles.copyRight}>
                        {/* <Image source={require('../../../assets/img/logo.png')} style={styles.copyRightLogo}></Image> */}
                        <Text style={styles.copyRightName}>山东卓智软件股份有限公司</Text>
                    </View>
                    <View style={styles.recordBox}>
                       <Text style={styles.record}>备案号:鲁ICP备19058909号-3A</Text>
                    </View>                   
                </View>

            </ImageBackground>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    register:{alignContent:"flex-end",alignItems:"flex-end"},
    bodyBox: {
        flex: 1,
    },
    titleBox: {
        marginBottom: 30,
        alignItems: 'center'
    },
    title: {
        fontSize: 18,
        color: '#666',
        fontWeight: 'bold',
        marginBottom: 10
    },
    cellItem: {
        // display: 'flex',
        // flexDirection: 'row',
        // justifyContent: 'space-between',
        // alignItems: 'center',
        // marginBottom: 20,
        height: 50,
        position: 'relative',
        marginBottom: 20,
        zIndex: 2
    },
    tipTitle: {
        fontSize: 18,
        marginBottom: 10
    },
    iconfontImg: {
        fontFamily: "iconfont",
        color: "#999999",
        fontSize: 28,
        padding: 10
    },
    iconfontImgShow: {
        fontFamily: "iconfont",
        color: "#007EFF",
        fontSize: 28,
        padding: 10
    },
    inputBox: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#aaaaaa',
        borderRadius: 10,
        paddingLeft: 28,
        paddingRight: 50,
        borderRadius: 40,
        fontSize: 16,
        color: '#000'
    },
    loginButtonBox: {
        marginTop: 40,
        zIndex: 2
    },
    loginButton: {
        fontSize: 16,
        borderRadius: 30,
        height: 44,
        lineHeight: 44,
        backgroundColor: '#007EFF',
        color: "#ffffff",
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

    },
    passwordEyes: {
        position: 'absolute',
        right: 5
    },
    copyRightBox: {
        position: 'absolute',
        bottom: 10,
        zIndex: 1,
        width: Dimensions.get('screen').width,
    },
    copyRight: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        // position: 'absolute',
        // bottom: 30,
        // zIndex: 1
    },
    copyRightLogo: {

    },
    copyRightName: {
        marginLeft: 5,
        fontSize: 12,
        color:'#999'
    },
    recordBox:{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        marginBottom:10,
        marginTop:5
    },
    record:{
        fontSize:12,
        color:'#999'
    }

})
