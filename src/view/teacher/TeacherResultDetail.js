import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DetailItem from '../component/DetailItem'
import SpliteLine from '../component/SpliteLine'
import UploadFileView from '../component/UploadFileView'

const TeacherResultDetail = ({navigation,route}) => {

  return (
    <ScrollView>
        <View style={{backgroundColor:'white',paddingHorizontal:20,paddingTop:0}}>
        <DetailItem style={styles.item} title={'成果标题'} detail={route.params.title} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        <DetailItem style={styles.item} title={'成果类型'} detail={route.params.type} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        <DetailItem style={styles.item} title={'成果日期'} detail={route.params.date} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        <DetailItem style={styles.item} title={'成果内容'} detail={route.params.content} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        {route.params.files&&<UploadFileView type='detail' data={JSON.parse(route.params.files)}></UploadFileView>}
        </View>
    </ScrollView>
  )
}

export default TeacherResultDetail

const styles = StyleSheet.create({
    item:{
        paddingVertical:2
    }
})