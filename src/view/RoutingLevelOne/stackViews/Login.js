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

import React, { useState } from 'react';
import { SafeAreaView,View, Text, TextInput, Button, Alert, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import axios from 'react-native-axios';
import { BASE_URL } from '../../../request/http'
import CryptoJS from "crypto-js"
import Storage from '../../../Storage';
import { Image } from 'react-native-animatable';
// import Ionicons from 'react-native-vector-icons/Ionicons'

export default function Login({navigation}){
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
        console.log(_username.trim())

        if (!_username.trim()) {
            Alert.alert(
                '提示',
                '请输入用户名！',
                [
                    {
                        text: "确定",
                        onPress: () => {},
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
            url: `${BASE_URL}/${url}`,
            data,
            headers: headersConfig,
        });
        console.log(res)
        const resData = res.data
        if (resData.success) {
            Storage.set('EWS_Token_RN', resData.data)
            navigation.navigate('RoutingLevelOneTabs')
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
        <SafeAreaView style={styles.bodyBox} >
            <Text style={styles.tipTitle}>用户名</Text>
            <View style={[styles.cellItem]}>
                <Text style={styles.iconfontImg} >{'\ue70b'}</Text>
                <TextInput style={[styles.inputBox]}
                    placeholder="请输入用户名"
                    onChangeText={_username => setUsername(_username)}
                    value={_username}
                />
            </View>
            <Text style={styles.tipTitle}>密码</Text>
            <View style={[styles.cellItem]}>
                <Text style={styles.iconfontImg} >{'\ue70b'}</Text>

                <TextInput style={[styles.inputBox]}
                    secureTextEntry={_secureTextEntry}
                    placeholder="请输入密码"
                    onChangeText={_password => setPassword(_password)}
                    value={_password}
                />
                <TouchableWithoutFeedback style={{ marginRight: 10 }} onPress={onSecureTextEntryChang}>
                    {_secureTextEntry ? (
                        <Text style={styles.iconfontImg} >{'\ue70b'}</Text>) : (<Text style={styles.iconfontImg} >{'\ue70b'}</Text>)
                    }
                </TouchableWithoutFeedback>
            </View>
            <View style={styles.loginButton}>
                <Button
                    onPress={handleLogin}
                    title="登录"
                    color="#2B579A"
                />
            </View>

        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    bodyBox: {
        flex: 1,
        padding: 20,
        justifyContent: "center"
    },
    cellItem: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20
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
    inputBox: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#aaaaaa',
        borderRadius: 10,
        paddingLeft: 10,
        paddingRight: 10
    },
    loginButton: {
        marginTop: 40,
    }
})