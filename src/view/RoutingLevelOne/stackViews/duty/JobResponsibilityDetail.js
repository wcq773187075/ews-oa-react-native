import { Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React, { useEffect, useState } from 'react';
import SpliteLine from '../../../component/SpliteLine';
import MyHtml from '../../../component/MyHtml';
import { apiGet } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import UploadFileView from '../../../component/UploadFileView';
import HTML, { HTMLContentModel, HTMLElementModel } from 'react-native-render-html';
import { SafeAreaView } from 'react-native-safe-area-context';
import Storage from '../../../../Storage';
import { useFocusEffect } from '@react-navigation/native';


const JobResponsibilityDetail = ({ route, navigation }) => {
    let [infoData, setInfoData] = useState({ noticeContent: '' })
    let id = route.params.id
    console.log('结果', id)
    const getNewNoticeDetail = () => {
        apiGet(Api.duty.jobDutyInfo + id).then(res => {
            console.log(res.data)
            if (res.data.success) {
                let data = res.data.data
                setInfoData(data)
            } else {
                Alert.alert('提示', res.data.msg);
            }
        })
    }

    useFocusEffect(
        React.useCallback(() => {
            getNewNoticeDetail()
            // getUser()
            // 返回一个清理函数，这里不需要所以返回空函数
            return () => { };
        }, [])
    )
    const renderersProps = {
        img: {
            enableExperimentalPercentWidth: true
        }
    };
    const customHTMLElementModels = {
        'img': HTMLElementModel.fromCustomModel({
            tagName: 'img',
            mixedUAStyles: {
                width: Dimensions.get('window').width * 0.9,
                alignSelf: 'center',
            },
            contentModel: HTMLContentModel.block
        })
    };
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <View style={styles.title}>
                <Text style={styles.titleFont}>{infoData.dutyModalTitle}</Text>
            </View>
            <SpliteLine style={{ paddingLeft: 10, paddingRight: 10 }}></SpliteLine>
            <ScrollView style={{ backgroundColor: "#fff" }}>
                <View style={styles.detail}>
                    {/* <HTML contentWidth={Dimensions.get('window').width} source={htmlContent} /> */}
                    <MyHtml data={infoData.dutyContent} height={0}></MyHtml>

                    <View>
                        {infoData.filePath && <UploadFileView type='detail' data={infoData.filePath.split(',')}></UploadFileView>}
                    </View>
                    {infoData.status == "已签字" && <View style={{ padding: 8 }}>
                        <View style={styles.signItem}><Text style={styles.signItemText}>教师姓名：</Text><Text style={styles.signInfo}>{infoData.realName}</Text></View>
                        <View style={styles.signItem}><Text style={styles.signItemText}>签字日期：</Text><Text style={styles.signInfo}>{infoData.signTime}</Text></View>
                        <View style={styles.signItem}>
                            <Text style={styles.signItemText}>教师签字：</Text>
                        </View>
                        <View style={styles.signImgBox}>
                            <Image style={{ width: '90%', height: "80%"}} source={{
                                uri: infoData.signFile,
                            }}></Image>
                        </View>
                    </View>}
                </View>
            </ScrollView>
            {infoData.status == "待签字" && <TouchableOpacity onPress={() => {
                navigation.navigate('JobResponsibilitySign', {
                    id: infoData.id
                });
            }}>
                <View style={styles.signBox}>
                    <Text style={styles.sign}>签 字</Text>
                </View>
            </TouchableOpacity>}
        </SafeAreaView>
    )
}

export default JobResponsibilityDetail

const styles = StyleSheet.create({
    icon: {
        fontFamily: "iconfont",
        color: "#8a8a8a",
        fontSize: 16,
        paddingBottom: 10
    },
    reads: {
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 15,
        paddingRight: 15,
        // flex: 1,
    },
    autorInfo: {
        flexDirection: 'row',
        // justifyContent: "space-around",
        justifyContent: "space-between",
        alignItems: 'center',
        flexWrap: 'wrap'
    },
    detail: {
        backgroundColor: 'white',
        padding: 15,
    },
    title: {
        backgroundColor: 'white',
        textAlign: "center",
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleFont: {
        color: '#000',
        paddingLeft: 15,
        paddingTop: 15,
        paddingBottom: 15,
        paddingRight: 15,
        fontSize: 16,
        fontWeight: 'bold'
    },
    titleName: {
        paddingBottom: 10,
        fontSize: 13,
        color: '#8a8a8a'
    },
    signBox: {
        height: 50,
        width: "100%",
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: "center",
        borderTopWidth: 2,
        borderTopColor: "#eee"
    },
    sign: {
        fontSize: 16,
        color: "#007BF6"
    },
    signItem: {
        marginVertical: 10,
        flexDirection: "row",
        justifyContent: "flex-start"
    },
    signItemText: {
        color: "#000",
        fontSize: 14,
        fontWeight: "bold"
    },
    signInfo: {
        color: "#000",
        fontSize: 15
    },
    signImgBox: {
        borderWidth: 1,
         borderColor: "#999", 
         borderStyle: "dashed", 
         borderRadius: 5,
         width: Dimensions.get("screen").width - 40,
          height: (Dimensions.get("screen").width - 40) / 2, 
          justifyContent: 'center', 
          alignItems: 'center'
    }
})
