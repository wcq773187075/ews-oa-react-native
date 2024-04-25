import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View, Image, Dimensions } from 'react-native'
import React, { useRef } from 'react'
import SignatureScreen from "react-native-signature-canvas";
import { Base64 } from "js-base64"
import RNFS from 'react-native-fs'
import { apiUpLoad } from '../../../../request/http';


const JobResponsibilitySign = () => {

    const ref = useRef();

    const convertBase64ToPng = async (base64Data, fileName) => {
        try {
            // 去除Base64字符串的前缀（data:image/png;base64,）  
            const base64Prefix = 'data:image/png;base64,';
            const imageData = base64Data.replace(base64Prefix, '');

            // 获取保存文件的路径  
            const path = `${RNFS.DocumentDirectoryPath}/${fileName}.png`;

            // 将Base64字符串写入文件  
            await RNFS.writeFile(path, imageData, 'base64');

            // 返回文件路径  
            //   console.log(`Image saved to ${path}`);  
            return path;
        } catch (error) {
            console.error('Error converting Base64 to PNG:', error);
            throw error;
        }
    };

    const handleOK = async (signature) => {
        console.log(signature);
        let filename = new Date().getTime()

        const formData = new FormData();
        formData.append('file', {
            uri: signature, // 根据你的文件类型更改 MIME 类型  
            name: `${filename}.png`, // 设置你想要的文件名  
            type: 'image/png', // 根据你的文件类型设置 MIME 类型  
        });

        const fileRes = await apiUpLoad(formData);
        console.log('fileRes', fileRes)
        console.log('fileRes', fileRes.data.file)
        if (fileRes.data.file) {
            console.log('fileRes.data.file===图片路径', fileRes.data.file)
        }
    };

    const handleClear = () => {
        ref.current.clearSignature();
    };

    const handleConfirm = () => {
        console.log("end");
        ref.current.readSignature();
    };


    const style = `.m-signature-pad--footer {display: none; margin: 0px;};body,html {
            box-sizing: border-box;
            border:2px solid #000;
        }`;

    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }} >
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
                    />
                </View>

            </View>
        </SafeAreaView>
    )
}



export default JobResponsibilitySign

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
        whiteSpace: 'nowrap'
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
    }
})
