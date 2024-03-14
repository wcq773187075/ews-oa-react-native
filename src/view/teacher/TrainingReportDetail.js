import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import SearchInput from '../component/SearchInput'
import MyListView from '../component/MyListView'
import Api from '../../request/api/Api'
import { SafeAreaView } from 'react-native-safe-area-context'
import { format } from 'date-fns'
import { apiGet } from '../../request/http'
import MyHtml from '../component/MyHtml'
import UploadFileView from '../component/UploadFileView'
import SpliteLine from '../component/SpliteLine'
import { da } from 'date-fns/locale'

const TrainingReportDetail = ({ route }) => {

    const [data, setData] = useState({});

    useEffect(() => {

        // apiGet(Api.teacher.trainingReportDetail+route.params.id).then(res=>{
        //     console.log(res.data)
        //     if(res.data.success){
        //         setData(res.data.data);
        //     }else{
        //         Alert.alert("提示",res.data.msg);
        //     }
        // })
        setData(route.params.item)
    }, []);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' ,paddingHorizontal:10}} edges={['bottom']}>
            <View style={{ padding: 10, marginTop: 10 }}>
                <Text style={{ fontSize: 16, fontWeight: 'bold', lineHeight: 24 }}>{data.title}</Text>
                <Text style={{ fontSize: 14, paddingTop: 10, color: '#ababab' }}>报告时间：{data.created}</Text>
            </View>
            <View style={{ backgroundColor: '#f7f7f7', margin: 10 }}>
                <Text style={{ fontSize: 14, color: "#007DF6", fontWeight: 'bold', padding: 10, lineHeight: 22 }}>关联培训：{data.trainingApplyName}</Text>
            </View>
            <View style={{ flex: 1}}>
                <MyHtml data={data.content}></MyHtml>
            </View>
            <SpliteLine></SpliteLine>
            <View style={{ padding: 10 }}>
                {data.files && <UploadFileView detailTitle='附件' type='detail' data={JSON.parse(data.files)}></UploadFileView>}
            </View>



        </SafeAreaView>
    )
}

export default TrainingReportDetail

const styles = StyleSheet.create({

})