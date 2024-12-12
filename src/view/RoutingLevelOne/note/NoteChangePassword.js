import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Dimensions, Alert,TextInput } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../../../request/http';
import Toast, {useToast} from 'react-native-toast-hybrid';
import SpliteLine from '../../component/SpliteLine';



export default function NoteChangePassword({ navigation, route }) {
  


  const PassItem = (props)=>{
    const [password,setPassword] = useState('')
    useEffect(()=>{
      props.onChangeText(password)

    },[password])
    const [secureTextEntry,setSecureTextEntry] = useState(true)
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
    if(!newPassWord || !reNewPassWord){
      Toast.error('密钥不能为空')
      return false
    }
    // 2、两个新密码要相同
    if(newPassWord != reNewPassWord){
      Toast.error('两次输入的密钥不相同')
      return false
    }

    let params = {
        currentPassword: oldPassWord,
        newPassword: newPassWord,
        confirmPassword: reNewPassWord,
    }
    toast.loading('数据提交中');
    const res = await apiPost('/user/add/resetPwd',params)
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
        
          <View style={{flexDirection:'row',margin:8,paddingBottom:15,justifyContent:'space-between', borderBottomWidth: 1,
  borderColor: '#F0F0F0',}}>
            <Text style={{fontSize:16,color:'#101010'}}>默认密钥</Text>
            <Text style={{color:"#666"}}>1234</Text>
          </View>
          <PassItem title={'新密钥'} prompt={'请输入新密钥'} onChangeText={(value)=>{newPassWord = value}}></PassItem>
          <PassItem title={'确认密钥'} prompt={'请输入确认密钥'} onChangeText={(value)=>{reNewPassWord = value}}></PassItem>
          <TouchableOpacity onPress={()=>{handleSubmit()}} style={styles.outLoginBox}>
          <View style={styles.outLoginText}><Text style={{ color: 'white',fontSize:16 }} >确认修改</Text></View>
        </TouchableOpacity>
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
    backgroundColor:'white',
    marginHorizontal:20,
    marginTop:30,
    borderRadius:10,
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
