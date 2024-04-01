import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import SpliteLine from '../component/SpliteLine';
import { apiPost } from '../../request/http';
import Api from '../../request/api/Api';
import { format } from 'date-fns';
import { SafeAreaView } from 'react-native-safe-area-context';
import MyHtml from '../component/MyHtml';
import UploadFileView from '../component/UploadFileView';
const htmlContent = {

    html: '<h1>Hello, world!</h1> <h1>Hello World</h1><p>This is a <strong>rich</strong> text example.</p>',

};
const StudentOrgDetail = ({route}) => {

    const [data, setData] = useState({ created: '2024-01-01', content: '',studentClub:{} });
    useEffect(() => {
       // console.log('You ddd :', route.params);
        //setData(route.params.item);

        
        apiPost(Api.moralEdu.clubDetail+route.params.item.id, {}).then((res)=>{
            if(res.data.success){
                setData(res.data.data);
            } else{
                Alert.alert('提示',"信息获取异常")
            }
          })  

    }, []);

    return (
        <SafeAreaView edges={['bottom']}>
            
            <View style={styles.title}>
                <Text style={styles.titleFont}>{data.title}</Text>
                <View style={styles.autorInfo}>
                    <Text style={[styles.titleName,{paddingLeft:15}]}>{format(data.created,'yyyy-MM-dd HH:mm')}</Text>
                    <View style={styles.reads}>
                        <Text style={styles.icon} >{'\ue66c'}</Text>
                        <Text style={[styles.titleName,{paddingLeft:5}]}>{data.viewCount}</Text>
                    </View>
                </View>
            </View>
            <SpliteLine style={{ paddingLeft: 10, paddingRight: 10 }}></SpliteLine>
            <Text style={styles.stuName}>学生社团：{data.studentClub.name}</Text>
            <Text style={styles.stuName} >指导老师：{data.mentor}</Text>
            <ScrollView>
            <View style={styles.detail}>
                <MyHtml data={data.content} height={0}></MyHtml>
            </View>
                   {/* todo 附件预览 */}
                   <View style={{backgroundColor:'white',paddingBottom:10,paddingHorizontal:10,marginBottom:150}}>
                    {/* <Text>{data.files}</Text> */}
               {data.files&&<UploadFileView detailTitle='附件' type='detail' data={data.files.split(",")} ></UploadFileView>}
               </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default StudentOrgDetail

const styles = StyleSheet.create({
    stuName:{
        fontSize:15,
        fontWeight:'bold',
        backgroundColor:"white",
        padding:10,
        color:'#000'
    },
    icon:{ 
        fontFamily: "iconfont",
        color: "#8a8a8a",
        fontSize: 16,
        paddingBottom:10 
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
        alignItems:'center'
    },
    detail: {
        backgroundColor: 'white',
        padding: 15  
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
