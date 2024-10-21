import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Surname from '../../../component/Surname'
import { SafeAreaView } from 'react-native-safe-area-context'

const ChatInfoDetail = ({navigation}) => {
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1 }}>
                <View style={styles.head}>

                    <View style={styles.surname}>
                        <TouchableOpacity onPress={()=>{
                            navigation.navigate('ContactInfo', { id: '1a1339dc-5544-4199-b7b4-f7647cd71a9a'})
                        }}>
                        <Surname name={"张科学"} type='first' width={50} height={50} fontSize={18} backgroundColor={'#007BF6'}></Surname>
                        </TouchableOpacity>
                        
                    </View>
                    {/* <View style={styles.surname}>
                        <Surname name={"张科学"} type='first' width={50} height={50} fontSize={18} backgroundColor={'#007BF6'}></Surname>
                    </View>
                  
                    <View style={styles.surname}>
                        <Surname name={"张科学"} type='first' width={50} height={50} fontSize={18} backgroundColor={'#007BF6'}></Surname>
                    </View>
                    <View style={styles.surname}>
                        <Surname name={"张科学"} type='first' width={50} height={50} fontSize={18} backgroundColor={'#007BF6'}></Surname>
                    </View>
                    <View style={styles.surname}>
                        <Surname name={"张科学"} type='first' width={50} height={50} fontSize={18} backgroundColor={'#007BF6'}></Surname>
                    </View> */}
                    <View style={styles.surname}>
                        <View style={styles.add}>
                            <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 30, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue664'}</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.item}>

                    <Text style={{ color: '#101010', fontSize: 18 }}>查找聊天记录</Text>
                    <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 25, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue66b'}</Text>
                </View>

                <View style={styles.item}>

                    <Text style={{ color: '#101010', fontSize: 18 }}>消息免打扰</Text>
                    <Switch color="#007BF6" onValueChange={() => { }} value={1}
                    />
                </View>

                <View style={[styles.item, { marginTop: -9 }]}>

                    <Text style={{ color: '#101010', fontSize: 18 }}>置顶聊天</Text>
                    <Switch color="#007BF6" onValueChange={() => { }} value={1}></Switch>
                </View>

                <View style={styles.item}>

                    <Text style={{ color: '#101010', fontSize: 18 }}>清空聊天记录</Text>
                    <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 25, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue66b'}</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default ChatInfoDetail

const styles = StyleSheet.create({
    head: {
        backgroundColor: 'white',
        flexDirection: 'row',
        padding: 10,
        flexWrap: 'wrap', // 允许子元素换行
        marginBottom: 10

    },
    surname: {
        padding: 10,
    },
    add: {
        borderRadius: 6,
        borderWidth: 1,
        borderColor:'#9A9A9A',
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
        width: 50,
        height: 50
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: 'white',
        marginBottom: 10
    }
})