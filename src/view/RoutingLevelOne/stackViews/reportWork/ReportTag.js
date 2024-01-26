import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Button } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';



export default function ReportTag({navigation}) {


    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <ScrollView style={styles.container}>
                <View style={styles.listBox}>
                    <TouchableOpacity style={styles.typeBtnTouch} onPress={() => {navigation.navigate('ReportWrite',{type:'day'}) }}>
                        <View style={styles.itemBox}>
                            <Text style={styles.title}>日报</Text>
                            <Text style={styles.otherTip}>今日工作小结</Text>
                            <Text style={styles.otherTip}>明日工作计划</Text>
                            <Text style={styles.otherTip}>其他事项</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.typeBtnTouch} onPress={() => {navigation.navigate('ReportWrite',{type:'week'}) }}>
                        <View style={styles.itemBox}>
                            <Text style={styles.title}>周报</Text>
                            <Text style={styles.otherTip}>本周工作小结</Text>
                            <Text style={styles.otherTip}>下周工作计划</Text>
                            <Text style={styles.otherTip}>其他事项</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.typeBtnTouch} onPress={() => { navigation.navigate('ReportWrite',{type:'month'})}}>
                        <View style={styles.itemBox}>
                            <Text style={styles.title}>月报</Text>
                            <Text style={styles.otherTip}>本月工作小结</Text>
                            <Text style={styles.otherTip}>下月工作计划</Text>
                            <Text style={styles.otherTip}>其他事项</Text>
                        </View>
                    </TouchableOpacity>

                </View>



            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal:15,
        paddingVertical:21
    },

    listBox: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        flexWrap: 'wrap'
    },
    typeBtnTouch: {
        width: 105,
        height: 146,
        borderRadius:3,
        shadowColor: 'rgba(0,0,0,0.3)',
        shadowOffset: {
          width: 5,
          height: 5,
        },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 2,
    },
    itemBox: {
        display: 'flex',
        flex: 1,
        justifyContent: 'space-around',
        padding: 10,        
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold'
    },
    otherTip: {
        fontSize: 12,
        color: '#999'
    }

})
