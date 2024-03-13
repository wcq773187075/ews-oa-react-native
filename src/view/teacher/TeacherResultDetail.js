import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DetailItem from '../component/DetailItem'
import SpliteLine from '../component/SpliteLine'
import UploadFileView from '../component/UploadFileView'

const TeacherResultDetail = ({navigation,route}) => {
  return (
    <ScrollView>
        <View style={{backgroundColor:'white',paddingHorizontal:20,paddingTop:0}}>
        <DetailItem style={styles.item} title={'成果标题'} detail={'dddd'} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        <DetailItem style={styles.item} title={'成果类型'} detail={'dddss'} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        <DetailItem style={styles.item} title={'成果日期'} detail={'2022-01-01'} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        <DetailItem style={styles.item} title={'成果内容'} detail={'这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容'} titleSize={16} detailSize={16}></DetailItem>
        <SpliteLine></SpliteLine>
        <UploadFileView type='detail' data={['http://sssss.com/test.docx']}></UploadFileView>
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