// 周月-统计
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Storage from '../../../../Storage'
import Api from '../../../../request/api/Api'
import { apiPost } from '../../../../request/http'
import { format } from 'date-fns'

const DutyStatistics = ({ route, navigation }) => {
    const [userId, setUserId] = useState()
    const [dutyDate,setDutyDate] = useState('')
    const [listData,setListData] = useState([])
    const getDayClockRecord = async (date,userId) => {
        let param = {
            page: 1,
            size: 99,
            query: [{
                fieldName: 'dutyDate',
                operator: 'BT',
                value: date
            },{
                fieldName: 'dutyPersonId',
                operator: 'EQ',
                value: userId
            },],
            sorters: [
                {
                  "property": "dutyShiftStart",
                  "direction": "ASC"
                },
                {
                    "property": "dutyDate",
                    "direction": "ASC"
                },
              ]
        }
        let res = await apiPost(Api.duty.dutyRecord, param)
        return res
    }
    const fetchData = async () => {
        let userInfo = await Storage.get('userInfo')
        let userId = userInfo.id
        setUserId(userId)
        setDutyDate(route.params.dutyDate)
        console.log(userInfo.id)
        let paramDate = route.params.dutyDate.replace(/\//g, '~')
        console.log('paramDate===',paramDate)
        let res= await getDayClockRecord(route.params.dutyDate,userId)
        console.log('结果：-------',res.data.data.result)
        let resData = [...res.data.data.result]
        setListData([...resData])
    }
    useEffect(() => {
        fetchData()
    }, [])
    return (
        <ScrollView style={styles.container}>
            <View style={styles.titleBox}>
                <Text style={styles.title}>{dutyDate}</Text>
            </View>
            {listData.length>0&&listData.map((item,index)=>{
                return (<View style={styles.cellBox} key={index}>
                <Text style={styles.date}>{format(item.dutyDate,'M年d日')}  {item.dutyShiftStart}-{item.dutyShiftEnd}  </Text>
                {item.signTime?<Text style={[styles.sign]}>值班正常</Text>:<Text style={[styles.noSign]}>值班缺卡</Text>}
                </View>)
            })}            
        </ScrollView>
    )
}

export default DutyStatistics

const styles = StyleSheet.create({
    container:{
     
    },
    titleBox:{
       height:50 ,
       backgroundColor:'#fff',
       borderBottomWidth:1,
       borderBottomColor:'#eee',
       flexDirection:'row',
       justifyContent:'flex-start',
       alignItems:'center',
       paddingHorizontal:20
    },
    title:{
        fontSize:15 
    },
    cellBox:{
        flexDirection:'row',
        justifyContent:'flex-start',
        alignItems:'center',
        height:50,
        backgroundColor:'#fff',
        borderBlockColor:'#eee',
        borderBottomWidth:1,
        paddingHorizontal:20
    },
    date:{
        color:'#000',
        fontSize:16
    },
    sign:{
        color:'#000',
        fontSize:16
    },
    noSign:{
        color:'#FF0000',
        fontSize:16
    }
})