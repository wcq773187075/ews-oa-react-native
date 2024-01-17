import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ClassFormItem from './component/ClassFormItem'
const dataList=["dd1","2dd3","3dd","dfdfdfd","dfdf"]
const TabClass = () => {
    return (
        <View style={{flex:1}}>
        <ScrollView>
            <Text style={[styles.title]}>基本信息</Text>
            <ClassFormItem label="班级号" content="202301" />
            <ClassFormItem label="班级人数" content="40人" />
            <ClassFormItem label="联系电话" content="202301" />
            <ClassFormItem label="班主任助理" content="202301" />
            <ClassFormItem label="联系电话" content="202301" />

            <Text style={[styles.title]}>任课教师</Text>
            {
              dataList.map((item,index)=>{
                    return (<View key={index}><ClassFormItem  label={item} content={index+""} /></View>)
                })
              
            }

        </ScrollView>
        </View>
    )
}

export default TabClass

const styles = StyleSheet.create({
    title: {
        paddingLeft: 20,
        paddingBottom: 5,
        paddingTop: 5,
        fontSize: 12,
        color: '#909091'
    }
})
