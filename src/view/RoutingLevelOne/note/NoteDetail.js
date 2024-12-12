import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import SpliteLine from '../../component/SpliteLine'

const NoteDetail = () => {
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1, backgroundColor: 'white' }} >
                <Text style={{ color: '#101010', fontSize: 16, margin: 20 }}>组内每日工时汇报提醒</Text>
                <SpliteLine></SpliteLine>
                <Text style={{ color: '#101010', fontSize: 14, margin: 20 }}>组内每日工时汇报提醒
                    dsfs </Text>
                <SpliteLine></SpliteLine>
                <View style={styles.item}>
                    <Text style={styles.label}>是否紧急</Text>
                    <Switch color="#007BF6" disabled onValueChange={() => { }} value={0} />
                </View>
                <SpliteLine></SpliteLine>
                <View style={styles.item}>
                    <Text style={styles.label}>提醒时间</Text>
                    <Text style={{color:"#101010",marginRight:10}}>每周</Text>
                </View>
                <View style={{ flexDirection: 'row', paddingHorizontal: 20, marginBottom: 10, paddingVertical: 5 }}>
                    <View style={{ flexDirection: 'row',flexWrap:'wrap',backgroundColor: '#f3f3f6',paddingHorizontal: 20,paddingVertical: 5,}}>
                        <Text style={{ fontFamily: "iconfont", fontSize: 20, paddingRight: 10, color: '#101010' }} >{'\ue6b4'}</Text>
                        <Text style={{color:'#101010'}}>周一 周二 周四</Text>
                        <Text style={{color:'#101010'}} >   18:00</Text>
                    </View></View>
                <SpliteLine></SpliteLine>
                <View style={styles.item}>
                    <Text style={styles.label}>被提醒人</Text>
                </View>
                <View>
                    
                </View>
            </ScrollView>

        </SafeAreaView>
    )
}

export default NoteDetail

const styles = StyleSheet.create({
    label: { color: '#101010', fontSize: 14 },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: 'white',
    },
})