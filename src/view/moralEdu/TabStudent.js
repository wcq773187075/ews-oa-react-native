import { Alert, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import StudentItem from './StudentItem'
const dataList = [{ name: "孙长林", num: "20201132", job: "班长" }, { name: "秦小二", num: "20201132", job: "班长" }, { name: "米小圈", num: "20201132", job: "" }, { name: "张小娥", num: "20201132", job: "学习委员" }]
const TabStudent = () => {
    return (
        <View>

            <View style={{marginTop:10}}>
                {
                    dataList.map((item, index) => {

                        return (<StudentItem no={item.num} id={index + ""} name={item.name} job={item.job} />)
                    })
                }
            </View>
        </View>
    )
}

export default TabStudent

const styles = StyleSheet.create({
    title: {
        paddingLeft: 20,
        paddingBottom: 5,
        paddingTop: 5,
        fontSize: 12,
        color: '#909091'
    }
})