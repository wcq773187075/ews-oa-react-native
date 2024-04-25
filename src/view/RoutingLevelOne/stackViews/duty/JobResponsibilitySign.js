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


    const imgWidth = Dimensions.get("screen").width;
    const imgHeight =Dimensions.get("screen").height-60;
    const style = `body,html {
        width: ${imgWidth}px; height: ${imgHeight}px;
        border:2px solid #000;
    }`;




    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }} >
            {/* webStyle={style}  */}
            {/* rotated={true} */}

            <View style={styles.container}>
                <View style={styles.row}>
                    <TouchableOpacity onPress={handleClear}>
                        <Text style={{ transform: [{ rotate: '90deg' }] }}>清除</Text></TouchableOpacity>
                    <TouchableOpacity onPress={handleConfirm}><Text style={{ transform: [{ rotate: '90deg' }] }}>保存</Text></TouchableOpacity>
                </View>
                <View style={styles.signatureScreenBox}>
                    <SignatureScreen ref={ref} onOK={handleOK}
                        backgroundColor="rgba(255,255,255,0)"  
                        descriptionText=""
                        confirmText=""
                        clearText=""
                        rotated={true}
                
                        webStyle={style}
                       
                    />
                </View>

            </View>
        </SafeAreaView>
    )
}

export default JobResponsibilitySign

const styles = StyleSheet.create({
    container: {
        // height:300,

        flex: 1,
        flexDirection: 'row',
        // alignItems: "center",
        // justifyContent: "center",
        height: Dimensions.get("screen").height,
        width: Dimensions.get("screen").width,
        // padding: 10,
        // backgroundColor: '#00ff00'
    },
    row: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-around",
        width: 60,
        alignItems: "center",
        // backgroundColor: '#ff0000'
    },
    signatureScreenBox: {
        flex: 1,
        width:'100%',
        backgroundColor:'#00ff00',
        borderWidth:3,
        borderColor:'#ff0000'
    },
    signatureCanvas: {
        // width:  Dimensions.get("screen").width-60, // 设置画布的宽度  
        // height: Dimensions.get("screen").height, // 设置画布的高度 
        // borderWidth:2, 
        // borderColor:'#0000ff'
    },
})
