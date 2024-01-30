import { Alert, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import StudentItem from './component/StudentItem'
import { useNavigation } from '@react-navigation/native'
import { apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import { getDictName, getDictValueList } from '../../request/api/dict'
import { it } from 'date-fns/locale'
const TabStudent = ({}) => {
    const navigation=useNavigation();
    const [dataList,setDataList]=useState([]);
    const [dictList,setDictList]=useState([]);
    const getDict= async ()=>{
        const dicts=  await getDictValueList(['studentPosition'])
        // console.log(dicts)
          setDictList(dicts);
    }
    useEffect(()=>{
     getDict();
    //   console.log(dictList)
        apiPost(Api.moralEdu.studentInfo,{page:1,size:30}).then(res=>{
            if(res.data.success){
               setDataList(res.data.data.result);
            }else{
                Alert.alert('提示',res.data.msg);
            }
        });
    },[]);

    return (
        <View>

            <View style={{marginTop:10}}>
                {
                
                    dataList.map((item, index) => {
                        return (<View key={index}><StudentItem no={item.code} id={item.id} name={item.name} job={getDictName(dictList['studentPosition'],item.position)} navigation={navigation} /></View>)
                        // return (<View key={index}><StudentItem no={item.code} id={item.id} name={item.name} job={item.position} navigation={navigation} /></View>)
                    })
                }
            </View>
        </View>
    )
}

export default TabStudent

const styles = StyleSheet.create({
  
})
