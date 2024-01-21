import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import SpliteLine from '../../../component/SpliteLine'
import DetailItem from '../../../component/DetailItem'

export const getSurname = (str) => {
    let surname = str.substring(0, 1)
    return surname
}


export default function ContactInfo({navigation}) {
    const [detailListData, setDetailListData] = useState([
        { title: '手机号', detail: '15066037939' },
        { title: '角色', detail: '15066037939' },
        { title: '部门', detail: '15066037939' },
        { title: '职位', detail: '2021级1班班主任2021级1班班主任2021级1班班主任2021级1班班主任2021级1班班主任' },
        { title: '人员类型', detail: '15066037939' },
        { title: '政治面貌', detail: '15066037939' },
        { title: '籍贯', detail: '15066037939' },
        { title: '性别', detail: '15066037939' },
        { title: '出生日期', detail: '15066037939' },
        { title: '身份证号', detail: '15066037939' },
        { title: '民族', detail: '15066037939' },
        { title: '毕业院校', detail: '15066037939' },
        { title: '专业', detail: '15066037939' },
        { title: '学历', detail: '15066037939' },
        { title: '学位', detail: '15066037939' },
    ])
    // 跳转编辑页面
    const toEditContact=()=>{
        navigation.navigate('ContactEdit',{id:'123456'})
    }

    return (
        <ScrollView style={styles.contentBody}>
            <View style={styles.descTopBox}>
                <View style={styles.nameBox}>
                    <View style={styles.leftNameBox}>
                        <Text style={styles.surname}>{getSurname('张可欣')}</Text>
                        <Text style={styles.name}>张可欣</Text>
                    </View>
                    <TouchableOpacity onPress={()=>{toEditContact()}}>
                        <Text style={styles.editButton}>编辑资料</Text>
                    </TouchableOpacity>
                </View>
                <SpliteLine color='#eee'></SpliteLine>
                <View style={styles.flagBox}>
                    <View style={styles.flagItem}>
                        <Text style={styles.flagIcon} >{'\ue855'}</Text>
                        <Text style={styles.flagTitle}>2021级1班班主任</Text>
                    </View>
                </View>
            </View>
            <View  style={styles.detailBox}>
            {
                detailListData ? detailListData.map((item, index) => {
                    return <View style={styles.detailItemBox} key={index}>
                        <DetailItem title={item.title} detail={item.detail} style={{fontSize:16}}></DetailItem>
                        {/* <SpliteLine color='#eee'></SpliteLine> */}
                    </View>
                }) : ''
            }
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    contentBody: {

    },
    descTopBox: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
    },
    nameBox: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10
    },
    leftNameBox: {
        height: 70,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    surname: {
        width: 30,
        height: 30,
        lineHeight: 30,
        backgroundColor: '#007BF6',
        color: "#fff",
        borderRadius: 4,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
    },
    name: {
        fontSize: 16,
        color: '#000',
        marginLeft: 10
    },
    editButton: {
        width: 80,
        height: 30,
        lineHeight: 30,
        verticalAlign: 'middle',
        borderWidth: 1,
        borderColor: '#007FFF',
        color: '#007FFF',
        textAlign: 'center',
        borderRadius: 4
    },
    flagBox: {
        paddingHorizontal: 15,
        paddingVertical: 7,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        flexWrap: 'wrap'
    },
    flagItem: {
        paddingTop: 7,
        paddingBottom: 7,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginHorizontal: 10,
    },
    flagIcon: {
        fontFamily: "iconfont",
        color: "#007EFF",
        fontSize: 20,
    },
    flagTitle: {
        fontSize: 16,
        marginLeft: 5,
        color: '#000'
    },
    detailBox:{
       marginVertical:15
    },
    detailItemBox:{
        backgroundColor:'#fff',
        minHeight:53,
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        paddingHorizontal:15,
        borderBottomWidth:1,
        borderBottomColor:'#eee',
    }


})