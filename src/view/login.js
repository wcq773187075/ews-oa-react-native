import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import axios from 'react-native-axios';
import { BASE_URL } from '../request/http'
import CryptoJS from "crypto-js"

const Login = () => {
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
    const handleLogin = async () => {
        console.log({ _username })
        console.log({ _password })
        console.log(encryptPassword(_password))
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
        if (res.success) {

        } else {

        }
    }
    return (
        <View >
            <Text >用户名</Text>
            <TextInput
                placeholder="请输入用户名"
                onChangeText={_username => setUsername(_username)}
                value={_username}
            />
            <Text >密码</Text>
            <TextInput
                secureTextEntry={true}
                placeholder="请输入密码"
                onChangeText={_password => setPassword(_password)}
                value={_password}
            />
            <Button
                onPress={handleLogin}
                title="提交"
                color="#841584"
            />

        </View>
    );
};

export default Login;