import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Dimensions, Alert,TextInput } from 'react-native'
import React, { useEffect, useState } from 'react'
import MyDatePicker from '../../component/MyDatePicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiGet, apiPost } from '../../../request/http';

import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict';
import Api from '../../../request/api/Api';
import EditInput from '../../component/picker/EditInput';
import EditPicker from '../../component/picker/EditPicker';
import NoEditLine from '../../component/picker/NoEditLine';
import SpliteLine from '../../component/SpliteLine';
import Toast, {useToast} from 'react-native-toast-hybrid';



export default function MyEdit({ navigation, route }) {
  


  const PassItem = (props)=>{
    const [password,setPassword] = useState('')
    useEffect(()=>{
      props.onChangeText(password)

    },[password])
    const [secureTextEntry,setSecureTextEntry] = useState(false)
    return (
      <View>
        <Text style={{fontSize:16,color:'black',marginLeft:8}}>{props.title}</Text>
        <View style={[styles.cellItem]}>
                    <TextInput style={[styles.inputBox]} placeholderTextColor={'#ccc'}
                        secureTextEntry={secureTextEntry}
                        placeholder={props.prompt}
                        onChangeText={password => {
                          setPassword(password)
                        }}
                        value={password}
                    />
                    <TouchableOpacity style={styles.passwordEyes} onPress={()=>{
                      setSecureTextEntry(!secureTextEntry)
                    }}>
                        {secureTextEntry ? (
                            <Text style={styles.iconfontImg} >{'\ue693'}</Text>) : (<Text style={styles.iconfontImgShow} >{'\ue66c'}</Text>)
                        }
                    </TouchableOpacity>
                </View>
      </View>
    )
  }

  // const [oldPassWord,setOldPassWord] = useState('')
  // const [newPassWord,setNewPassWord] = useState('')
  // const [reNewPassWord,setReNewPassWord] = useState('')

  let oldPassWord = ''
  let newPassWord = ''
  let reNewPassWord = ''

  const toast = useToast();


  const handleSubmit = async()=>{
    // 1、三个密码不能为空
    if(!oldPassWord || !newPassWord || !reNewPassWord){
      Toast.error('密码不能为空')
      return false
    }
    // 2、两个新密码要相同
    if(newPassWord != reNewPassWord){
      Toast.error('两次输入的密码不相同')
      return false
    }
    // 3、原密码和新密码不能相同
    if(newPassWord == oldPassWord){
      Toast.error('新密码不能和原密码相同')
      return false
    }
    // 4、新密码要校验正则规则
    let reg = /(?![A-Z]*$)(?![a-z]*$)(?![0-9]*$)(?![^a-zA-Z0-9]*$)/
    if(!reg.test(newPassWord)) {
      Toast.error('密码必须由大写字母、小写字母、数字、特殊符号中的2种及以上类型组成!')
      return false
    }
    // 5、密码要至少8个字符串
    if(newPassWord.length < 8){
      Toast.error('密码必须大于8位')
      return false

    }

    let params = {
        currentPassword: oldPassWord,
        newPassword: newPassWord,
        confirmPassword: reNewPassWord,
    }
    toast.loading('数据提交中');
    const res = await apiPost('framework/admin/user/current/resetPwd',params)
    toast.hide();
    if(res.data.success){
      Toast.info('修改成功')
      navigation.goBack()
    }else{
      Toast.error(res.data.msg)
    }
  }


  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.contentBody}>
        <View style={styles.passCard}>
        <Text style={styles.passCardTitle}>修改密码</Text>
          <PassItem title={'原密码'} prompt={'请输入原密码'} onChangeText={(value)=>{
            oldPassWord = value
          }
            }></PassItem>
          <PassItem title={'新密码'} prompt={'请输入新密码'} onChangeText={(value)=>{newPassWord = value}}></PassItem>
          <PassItem title={'确认密码'} prompt={'请输入确认密码'} onChangeText={(value)=>{reNewPassWord = value}}></PassItem>
          <Text style={{color:'#797979',paddingLeft:8}}>*请输入大于8位大小写字母、数字及特殊字符</Text>
          <TouchableOpacity onPress={()=>{handleSubmit()}} style={styles.outLoginBox}>
          <View style={styles.outLoginText}><Text style={{ color: 'white',fontSize:16 }} >确认修改</Text></View>
        </TouchableOpacity>
        <Text style={{color:'#797979',textAlign:'center'}}>忘记密码，请联系管理员进行修改</Text>

        </View>
      </ScrollView>

    </View>
  )
}

const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10
  },
  passCard:{
    minHeight:600,
    backgroundColor:'white',
    marginTop:10,
    padding:20,

  },
  passCardTitle:{
    color:'black',
    fontSize:24,
    fontWeight:'600',
    marginBottom:20,
    marginLeft:2,

  },
  // 
  cellItem: {
    // backgroundColor:'pink',
    height: 50,
    position: 'relative',
    marginBottom: 20,
    zIndex: 2
},
  iconfontImg: {
    fontFamily: "iconfont",
    color: "#999999",
    fontSize: 28,
    padding: 10
},
iconfontImgShow: {
    fontFamily: "iconfont",
    color: "#999999",
    fontSize: 28,
    padding: 10
},
passwordEyes: {
  position: 'absolute',
  right: 5
},
inputBox: {
  flex: 1,
  borderBottomWidth: 1,
  borderColor: '#F0F0F0',
  borderRadius: 10,
  paddingRight: 50,
  fontSize: 16,
  paddingLeft: 10,
  color: '#000'
},
// 提交
outLoginBox: {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 10,
  marginTop:20,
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
}
})
