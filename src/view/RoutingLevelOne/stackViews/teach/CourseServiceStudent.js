import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Surname from '../../../component/Surname'


export default function CourseServiceStudent() {
    const [data, setData] = useState([
        { name: '董大海' },
        { name: '马冬冬' },
        { name: '任祥虎' },
        { name: '张可欣' },
    ])
    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <ScrollView style={[{ flex: 1 },styles.bodyContent]}>
                {
                    data ? data.map((item, index) => {
                        return <View key={index} style={styles.studentItem}>
                            <Surname name={item.name} type={'last'}></Surname>
                            <Text style={styles.name}>{item.name}</Text>
                        </View>
                    }) : ''
                }
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    bodyContent:{
        backgroundColor:'#fff'
    },
    studentItem: {
        height: 63,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal:20,
        paddingVertical:14,
        
    },
    name:{
        height: 63,
        lineHeight:63,
        marginLeft:20,
        color:'#000',
        fontSize:16,
        flex:1,
        borderBottomWidth:1,
        borderBottomColor:'#eee'
    }
})
