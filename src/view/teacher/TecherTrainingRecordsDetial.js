import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import DetailItem from '../component/DetailItem';
import SpliteLine from '../component/SpliteLine';
import UploadFileView from '../component/UploadFileView';

const TecherTrainingRecordsDetial = ({route,navigation}) => {

    const [data,setData] =useState({});

    useEffect(()=>{
        setData(route.params.item);
    },[]);

  return (
    <SafeAreaView edges={['bottom']}>
        <ScrollView style={{backgroundColor:'white',paddingHorizontal:20,paddingTop:0}}>
        <DetailItem style={styles.item} title={'培训标题'} detail={data.title} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        <DetailItem style={styles.item} title={'培训类型'} detail={data.type} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        <DetailItem style={styles.item} title={'培训时间'} detail={data.date} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        <DetailItem style={styles.item} title={'培训内容'} detail={data.content} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        {route.params.files&&<UploadFileView type='detail' detailTitle={'说明附件'} data={JSON.parse(route.params.files)}></UploadFileView>}

        </ScrollView>
     </SafeAreaView>
  )
}

export default TecherTrainingRecordsDetial

const styles = StyleSheet.create({
    item:{
        paddingVertical:2
    }
})