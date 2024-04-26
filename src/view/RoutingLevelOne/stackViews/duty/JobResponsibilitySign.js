import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View, Image, Dimensions } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import SignatureScreen from "react-native-signature-canvas";
import { Base64 } from "js-base64"
import RNFS from 'react-native-fs'
import { apiPost, apiUpLoad } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import Storage from '../../../../Storage';
import Toast, { useToast } from 'react-native-toast-hybrid';
import Signature from '../../../component/signature/Signature';


const JobResponsibilitySign = ({ route, navigation }) => {
    const toast = useToast();
    const [signId,setSignId] = useState('')
    useEffect(()=>{
        setSignId(route.params.id)
    },[])

    const toGetSignFile = (signFile) => {
        console.log('父页面接收', signFile)
        let params = {
            signFile: signFile,
            id: signId,
        }
        apiPost(Api.duty.jobDutyAdd, params).then(res => {
            console.log('---------------', res.data)
            if (res.data.success) {
                Toast.info('签名提交成功')
                navigation.navigate('JobResponsibilityDetail', { id: signId })
            } else {
                Toast.error(res.data.msg)
            }
        })
    }
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }} >
            <Signature getSignFile={toGetSignFile} ></Signature>        
        </SafeAreaView>
    )
}



export default JobResponsibilitySign

const styles = StyleSheet.create({
})
