import { Alert, Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react';
import SpliteLine from '../../../component/SpliteLine';
import MyHtml from '../../../component/MyHtml';
import { apiGet } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import UploadFileView from '../../../component/UploadFileView';
import HTML, { HTMLContentModel, HTMLElementModel } from 'react-native-render-html';
const NoticeDetail = ({ route }) => {
    let [infoData, setInfoData] = useState({})
    let id = route.params.id
    console.log('结果', id)
    const getNewNoticeDetail = () => {
        apiGet(Api.notice.noticeInfo + id).then(res => {
            console.log(res)
            if (res.data.success) {
                let data = res.data.data
                setInfoData(data)
            } else {
                Alert.alert('提示', res.data.msg);
            }
        })
    }
    useEffect(() => {
        getNewNoticeDetail()
    }, [])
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
        <View style={{ flex: 1 }}>
            <View style={styles.title}>
                <Text style={styles.titleFont}>{infoData.title}</Text>
                <View style={styles.autorInfo}>
                    <Text style={[styles.titleName, { paddingLeft: 15 }]}>发布：{infoData.publishDept} {infoData.publishPerson}  {infoData.updated}</Text>
                    <View style={styles.reads}>
                        <Text style={styles.icon} >{'\ue66c'}</Text>
                        <Text style={[styles.titleName, { paddingLeft: 5 }]}>{infoData.clickNumber}</Text>
                    </View>
                </View>
            </View>
            <SpliteLine style={{ paddingLeft: 10, paddingRight: 10 }}></SpliteLine>
            <ScrollView style={{ marginBottom: 0, backgroundColor: 'white' }}>
                <View style={styles.detail}>
                    {/* <HTML contentWidth={Dimensions.get('window').width} source={htmlContent} /> */}
                    {
                        infoData.noticeContent ? (<View style={{ paddingHorizontal: 10 }}><HTML renderersProps={renderersProps} customHTMLElementModels={customHTMLElementModels} contentWidth={Dimensions.get('window').width} source={{ html: infoData.noticeContent }} /></View>) : ('')
                    }
                    <View>
                        {infoData.filePath && <UploadFileView type='detail' data={infoData.filePath.split(',')}></UploadFileView>}
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}

export default NoticeDetail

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
        flex: 1,
    },
    autorInfo: {
        flexDirection: 'row',
        justifyContent: "space-around",
        alignItems: 'center'
    },
    detail: {
        backgroundColor: 'white',
        padding: 15,
    },
    title: {
        backgroundColor: 'white'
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
    }
})
