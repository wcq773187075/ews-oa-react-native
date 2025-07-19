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
import { View,Text, TextInput, Button, Alert, StyleSheet, TouchableOpacity, ImageBackground,Modal, Image, TouchableWithoutFeedback, Keyboard, Dimensions } from 'react-native';
import axios from 'react-native-axios';
import { BASE_URL, apiGet, apiPost } from '../../../request/http'
import CryptoJS from "crypto-js"
import Storage from '../../../Storage';
import Api from '../../../request/api/Api';
import { StackActions, NavigationActions } from '@react-navigation/native';
import DeviceInfo from 'react-native-device-info';
import { getDictValueList } from '../../../request/api/dict';
import OaConfirm from '../../component/OaConfirm';
// import Ionicons from 'react-native-vector-icons/Ionicons'
const windowWidth = Dimensions.get('window').width;

export default function Login({ navigation }) {

    const [isRegister,setIsRegister] =useState(false);


    useEffect(()=>{
        getDict();
        // 获取是否同意阅读过隐私正常
        handleGetIsAgree(false)

    },[]);
    const getDict = async () => {
        //职位、人员类型、性别、 民族、党务职位
        const dicts = await getDictValueList(["sys_config"])

        if(!dicts){
            return;
        }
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
            // OaConfirm(true,"请输入用户名！","提示")
            // OaConfirm(true,"","");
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
        // 校验是否同意隐私正常
        if (!isAgree) {
            setModalVisible(true)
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
                const checkResult = await apiGet(Api.message.checkDevice, { code: deviceCode, name: DeviceInfo.getBrand() + "-" + DeviceInfo.getDeviceNameSync() });
               
                if(checkResult.data.success){
                    await Storage.set('userInfo',resData.userInfo)
                }else{
                    Alert.alert("注意",checkResult.data.msg);
                    toHome = false;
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

    const [isModalVisible, setModalVisible] = useState(false);
    let [isAgree, setIsAgree] = useState(false);
    useEffect(()=>{
        handleSetIsAgree()
    },[isAgree])


    const handleSetIsAgree = async()=>{
       await Storage.set('isAgreePrivacy',isAgree)

    }

    const handleGetIsAgree = async(isFirst)=>{
        const info  = await Storage.get('isAgreePrivacy')
        console.log('info',info);
        if(info){
            setIsAgree(true)
        }else{
            setIsAgree(false)
            if(!isFirst){
                setModalVisible(true)
            }
        }
    }

    /**
     * 关闭弹窗
     */
    const toggleModal = () => {
      setModalVisible(!isModalVisible);
    };

    const toggleAgree = () => {
        setIsAgree(!isAgree);
      };
    const handleAgreeAndGo = async()=>{
        setModalVisible(false)
      
        if(_username){
            handleLogin()
        }
        setIsAgree(true);
        await Storage.set('isAgreePrivacy',true)
        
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
                {/* 用户隐私说明 */}
                <View style={{display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center',marginTop:20}}>
                <TouchableOpacity  onPress={()=>{toggleAgree()}} >
                    {isAgree?(<Text style={styles.actived}>{'\ue6cc'}</Text>):(<View style={styles.notActive}></View>)}
                    
                </TouchableOpacity>
                <View style={{display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
                <Text >我已阅读同意 </Text>
                <TouchableOpacity  onPress={()=>{
                    navigation.navigate('AppPrivacy')
                }} ><Text  style={{color:'#007eff'}}>《App隐私保护指引》</Text></TouchableOpacity>
               
                </View>
                </View>

                <View style={styles.copyRightBox}>
                    <View style={styles.copyRight}>
                        {/* <Image source={require('../../../assets/img/logo.png')} style={styles.copyRightLogo}></Image> */}
                        <Text style={styles.copyRightName}>山东卓智软件股份有限公司</Text>
                    </View>
                    <View style={styles.recordBox}>
                       <Text style={styles.record}>备案号:鲁ICP备19058909号-3A</Text>
                    </View>
                </View>

                {/* 弹窗 */}
      <Modal
        // animationType="slide"
        visible={isModalVisible}
        onRequestClose={toggleModal}
        transparent={true}>
        <View style={stylesModal.modalContainer}>
          <View style={stylesModal.modalContent}>
            <View style={stylesModal.modalContentTop}>
              {/* <Text style={{ color: '#F67A00', fontFamily: "iconfont", fontSize: 50 }}>{'\ue7a7'}</Text> */}
            </View>
            <View style={stylesModal.modalContentMiddle}>
              <Text style={{ fontSize: 16,  lineHeight: 21 }}>
              登录前请您先阅读并同意
              </Text>
              <TouchableOpacity  onPress={()=>{
                setModalVisible(false)
                    navigation.navigate('AppPrivacy')
                }} >
              <Text style={{ fontSize: 16, color: '#007eff', lineHeight: 21 }}>《App隐私保护指引》</Text>

                </TouchableOpacity>
            </View>
            <View style={stylesModal.modalContentButtom}>
              <TouchableOpacity
                style={[
                  stylesModal.closeButton,
                  {
                    borderRightWidth: 1,
                    borderColor: '#ECECEC',
                  },
                ]}
                onPress={toggleModal}>
                <Text style={{ color: '#1882f1', fontSize: 15 }}>
                  不同意
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[stylesModal.closeButton]}
                onPress={()=>{handleAgreeAndGo()}}>
                <Text style={{ color: '#1882f1', fontSize: 15 }}>
                  同意并继续
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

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
    },
    // 拒绝或同意隐私政策按钮
    notActive:{
        width:16,
        height:16,
        backgroundColor:'#f9f9f9',
        borderWidth:2,
        borderColor:'#E2E2E2',
        marginRight:10,
    },
    actived:{
        width:16,
        height:16,
        backgroundColor:'#007cfd',
        marginRight:10,
        fontFamily: 'iconfont',
        color:'white',
        textAlignVertical:'center',
        textAlign:'center'
    },

})

const stylesModal = StyleSheet.create({
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    },
    modalContent: {
      height: 200,
      backgroundColor: 'white',
      borderRadius: 10,
      alignItems: 'center',
    },
    modalContentTop: {
  
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContentMiddle: {
      alignItems: 'center',
      flex: 1
    },
    modalContentButtom: {
      height: 60,
      width: windowWidth * 0.8,
      borderTopColor: '#ECECEC',
      borderTopWidth: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
    },
    closeButton: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
      height: 60,
    },
  });



