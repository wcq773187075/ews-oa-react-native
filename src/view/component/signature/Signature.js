import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View, Image, Dimensions } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import SignatureScreen from "react-native-signature-canvas";
import Toast, { useToast } from 'react-native-toast-hybrid';
import { apiPost, apiUpLoad } from '../../../request/http';
import Api from '../../../request/api/Api';

const Signature = ({ route, navigation, getSignFile }) => {
    const toast = useToast();
    const [isSignTip,setIsSignTip] = useState(false)
    const ref = useRef();
    // useEffect(()=>{
    //     ref.current.setOptions({ strokeWidth: 10 })
    // },[])
    const handleOK = async (signature) => {
        console.log('1111111111111', signature);

        toast.loading('签名生成中')
        let filename = new Date().getTime()

        const formData = new FormData();
        formData.append('file', {
            uri: signature, // 根据你的文件类型更改 MIME 类型  
            name: `${filename}.png`, // 设置你想要的文件名  
            type: 'image/png', // 根据你的文件类型设置 MIME 类型  
        });

        const fileRes = await apiUpLoad(formData);
        toast.hide()
        if (fileRes.data.file) {
            console.log('fileRes.data.file===图片路径', fileRes.data.file)
            Toast.info('签名生成成功')
            getSignFile(fileRes.data.file)
        } else {
            Toast.error('生成签名失败')
        }
    };

    const handleClear = () => {
        ref.current.clearSignature();
    };

    const handleConfirm = () => {
        ref.current.readSignature()
    };
    const handleEmpty = () => {
        // Toast.error('请签字！')
        setIsSignTip(true)
        setTimeout(()=>{
            setIsSignTip(false)
        },2000)
    };


    const style = `.m-signature-pad--footer {display: none; margin: 0px;};body,html {
            box-sizing: border-box;
            border:2px solid #000;
        }`;

    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1,position:'relative' }} >
            <View style={styles.container}>
                <View style={styles.row}>
                    <TouchableOpacity onPress={handleClear}>
                        <View style={[{ backgroundColor: 'red', transform: [{ rotate: '90deg' }] }, styles.controlTextBox, styles.deleteBox]}>
                            <Text style={[styles.controlText, styles.delete]}>清除</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleConfirm}>
                        <View style={[{ backgroundColor: 'red', transform: [{ rotate: '90deg' }] }, styles.controlTextBox, , styles.saveBox]}>
                            <Text style={[styles.controlText, , styles.save]}>保存</Text>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={styles.signatureScreenBox}>
                    <SignatureScreen ref={ref} onOK={handleOK}
                        backgroundColor="rgba(255,255,255,0)"
                        rotated={true}
                        webStyle={style}
                        style={styles.signatureCanvas}
                        minWidth={2.5}
                        onEmpty={handleEmpty}
                    />
                </View>
            </View>
            {isSignTip&&<Text style={styles.signTip}>签名不能为空！</Text>}
        </SafeAreaView>
    )
}

export default Signature

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        paddingVertical: 10,
        paddingRight: 10,
        backgroundColor: "#fff"
        // height: Dimensions.get("screen").height,
        // width: Dimensions.get("screen").width,
    },
    row: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-around",
        width: 60,
        alignItems: "center",
        backgroundColor: '#fff'
    },
    signatureScreenBox: {
        flex: 1,
        width: '100%',
    },
    signatureCanvas: {
        width: Dimensions.get("screen").width - 72,
        height: Dimensions.get("screen").height,
        borderWidth: 2,
        borderStyle: "dashed",
        borderColor: '#999',
        borderRadius: 5
    },
    controlTextBox: {
        width: 70,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5
    },
    controlText: {
        color: "#000",
        fontSize: 16,
        // whiteSpace: 'nowrap'
    },
    saveBox: {
        backgroundColor: '#0000ff'
    },
    save: {
        color: "#ffffff"
    },
    deleteBox: {
        backgroundColor: '#ff0000'
    },
    delete: {
        color: '#ffffff'
    },
    signTip:{
        transform: [{rotate: '90deg'}],
        fontSize:18,
        color:"#ff0000",
        position:'absolute',
        left:'50%',
        top:"50%"
    }
})
