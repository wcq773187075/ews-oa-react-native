import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Button from '../../component/Button'
import Toast from 'react-native-toast-hybrid'
import { apiGet } from '../../../request/http'
import Api from '../../../request/api/Api'
import Storage from '../../../Storage'
import { Image } from 'react-native-animatable'
import { check } from 'react-native-permissions'

const ScanLogin = ({navigation,route}) => {

    const [isScan,setIsSacan]  = useState(false);
    
    useEffect(() => {
        if (route.params && route.params.data &&route.params.data.value) {
          qrCodeSign(route.params.data.value);
        }
      }, [route.params])

    const qrCodeSign = async(value)=>{

        const res =  await  apiGet(Api.my.scanLogin.scan+value);
        console.log(res.data)
        if(res.data.success){
            setIsSacan(true);
        console.log("扫码成功");
        }

    }
    const authorize = async()=>{
        let userInfo = await Storage.get('userInfo');
        const res =  await  apiGet(Api.my.scanLogin.authorize+route.params.data.value+'/'+userInfo.username);
        console.log("authorize",res.data)
        if(res.data.success){
        Toast.info("授权成功");
        navigation.goBack();
        }else{
            Toast.error(res.data.msg);
        }

    }
    const cancel = async()=>{
        const res =  await  apiGet(Api.my.scanLogin.cancel+route.params.data.value);
        console.log("cancel",res.data)
        if(res.data.success){
        console.log("qx成功");
        navigation.goBack();
        }

    }

  return (
    <View style={{backgroundColor:'white',flex:1}}>
        <View   style={{backgroundColor:'white',justifyContent:'space-between',alignItems:'center',flex:1}}>

        
        <View style={{justifyContent:'center',alignItems:'center',marginTop:100}}>
        <Image style={styles.checkImg} source={require('../../../assets/img/scanlogin.png')}></Image>
        <Text style={{fontSize:18,color:"#101010",marginTop:10}}>协同办公系统电脑端登录确认</Text>
        </View>

        <View style={{justifyContent:'center',alignItems:'center',marginBottom:100}}>
      { isScan&&
      <View style={{paddingHorizontal:10,justifyContent:'center',alignItems:'center',marginTop:90}}><Button style={{ paddingHorizontal: 80, paddingVertical: 10,justifyContent:'center',alignItems:'center' }} text="登录" onPress={()=>{authorize()}}></Button>
      </View>
      }
      <View style={{marginTop:30}}>
        <TouchableOpacity onPress={()=>{cancel()}}>
            <Text>取消登录</Text>
        </TouchableOpacity>
        </View>
     
      </View>
      </View>
    </View>
  )
}

export default ScanLogin

const styles = StyleSheet.create({
    checkImg:{
        width:300,
        height:150,
        resizeMode: 'contain',
    }
})
