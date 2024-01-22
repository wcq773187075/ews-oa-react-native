import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Surname from '../../../component/Surname'

const studentItem = () => {

}
export default function CourseServiceStudent() {
    const [data, setData] = useState([
        { name: '董大海' },
        { name: '马冬冬' },
        { name: '任祥虎' },
        { name: '张可欣' },
    ])
    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <ScrollView style={{ flex: 1 }}>
                {
                    data ? data.map((item, index) => {
                        return <View key={index}>
                            <Surname name={item.name}></Surname>
                            <Text>{item.name}</Text>
                        </View>
                    }) : ''
                }
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
