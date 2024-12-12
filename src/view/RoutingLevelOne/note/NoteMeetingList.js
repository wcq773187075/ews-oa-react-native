import { FlatList, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import SearchInput from '../../component/SearchInput'
import { SafeAreaView } from 'react-native-safe-area-context'
import { stylesModal } from '../../component/OaConfirm'
import SpliteLine from '../../component/SpliteLine'

const NoteMeetingList = ({ navigation, route }) => {



    const RenderItem = ({ item, index }) => {
        return (
            <TouchableOpacity onPress={() => {

                setVisible(true);

            }}>
                <View style={{ backgroundColor: 'white', marginHorizontal: 10, marginBottom: 10, borderRadius: 10 }}>
                    <View style={{ flexDirection: 'row', alignItems: "center", justifyContent: 'space-between', flex: 1, marginBottom: 20 }}>

                        <View style={{ flexDirection: 'row', backgroundColor: '#eceefd', paddingHorizontal: 10, paddingVertical: 2, borderTopLeftRadius: 10 }}>
                            <Text style={{ fontFamily: "iconfont", fontSize: 20, paddingRight: 2, paddingLeft: 2, color: '#6a6cdb' }} >{'\ue799'}</Text>
                            <Text style={{ color: '#6a6cdb', fontSize: 14 }}>提醒事项</Text>
                        </View>
                        {item.status==0&&<Text style={{ color: '#f2a755', paddingRight: 10 }}>即将到期</Text>}
                        {item.status==1&&<Text style={{ color: '#999999', paddingRight: 10 }}>已完成</Text>}
                        {item.status==2&&<Text style={{ color: 'red', paddingRight: 10 }}>已过期</Text>}
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: "center", paddingLeft: 10 }}>
                        {item.status ? (<View style={[styles.radioOnActive]}><Text style={{ fontFamily: "iconfont", fontSize: 20, paddingRight: 2, paddingLeft: 2, color: 'white' }} >{'\ue6cc'}</Text></View>) :
                            (<View style={[styles.radioNoActive]}></View>)
                        }
                        <View style={{ flex: 1,paddingBottom:5}}>
                            <Text style={{ color: '#101010', fontSize: 16, fontWeight: 'bold' }}>
                                {item.title}
                            </Text>
                            <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 10, paddingRight: 10 }}>
                                <Text>
                                    {item.user}
                                </Text>
                                <Text>
                                    {item.date}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>);

    }

    const data = [
        { id: "1", "title": '组内每日工时汇报提醒', status: 1, user: 'renxh', date: '2024-12-01 16:09:22', },
        { id: "2", "title": '组内每日工时汇报提醒', status: 0, user: 'renxh', date: '2024-12-01 16:09:22' },
        { id: "3", "title": '组内每日工时汇报提醒', status: 2, user: 'renxh', date: '2024-12-01 16:09:22' }]

        const [visible,setVisible] =useState(false);
        // const [title,setTitle] =useState(title);
        const [message,setMessage] =useState('');
      
        // constructor(props) {  
        //   super(props);  
        //   this.show = this.show.bind(this); // 手动绑定this  
        //   this.hide = this.hide.bind(this); // 手动绑定this  
        // }
        const hide = () => {
         setVisible(false)
          // this.forceUpdate();
        };
    return (
        <View style={{ flex: 1 }}>

<View style={{backgroundColor:'white',paddingTop:5,paddingHorizontal:20}}>
<Text style={{color:'#101010',fontSize:24}}>会议</Text>
</View>
            
            <SearchInput placeholder={"请输入搜索关键词"}></SearchInput>
            <ScrollView style={{ flex: 1 }}>
                {/* <FlatList
                    data={data}
                    keyExtractor={item => item.id}
                    renderItem={renderItem}
                    ListFooterComponent={<View></View>}
                /> */}
                {
                    data.map(item => {
                        return <RenderItem key={item.id} item={item} />
                    })
                }
                <Text style={styles.label}>已完成未过期</Text>
                {
                    data.map(item => {
                        return <RenderItem key={item.id} item={item} />
                    })
                }
                  <Text style={styles.label}>已过期</Text>
                {
                    data.map(item => {
                        return <RenderItem key={item.id} item={item} />
                    })
                }
            </ScrollView>
            {/* 添加新项目 */}
            <SafeAreaView
                edges={['bottom']}
                style={{
                    position: 'absolute',
                    right: 0,
                    bottom: 60,
                }}>
                <TouchableOpacity
                    onPress={() => {
                        // addNewHour();
                        navigation.navigate('NoteAdd');

                    }}
                    style={{
                        width: 48,
                        height: 48,
                        backgroundColor: '#007EFF',
                        borderRadius: 24,
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: 20,
                        marginBottom: 20,
                    }}>
                    <Text
                        style={{
                            fontSize: 38,
                            color: 'white',
                            textAlign: 'center',
                            alignItems: 'center',
                            marginTop: -4,
                        }}>
                        +
                    </Text>
                </TouchableOpacity>
            </SafeAreaView>
            <Modal
            visible={visible}
            onRequestClose={hide}
            transparent={true}>
            <View style={stylesModal.modalContainer}>
            <View style={stylesModal.modalContent}>
                <View style={stylesModal.modalContentTop}><Text style={{ fontSize: 18, color: '#000', lineHeight: 21, fontWeight: 'bold' }}>{'输入密钥(默认密钥)'}</Text></View>
                <View style={stylesModal.modalContentMiddle}>
                    <TextInput secureTextEntry={true} style={{ fontSize: 16, color: '#555', lineHeight: 21 }} placeholder='请输入密钥'>
                    </TextInput>
                    <SpliteLine></SpliteLine>
                    <Text style={{color:"red",fontSize:12}}>*如密钥不知，请点击右上角修改默认密钥</Text>
                </View>
                <View style={stylesModal.modalContentButtom}>
                <TouchableOpacity
                    style={[
                    stylesModal.closeButton,
                    {borderRightWidth: 1,borderColor: '#ECECEC'},
                    ]}
                    onPress={()=>{hide();}}>
                    <Text style={{ color: '#777', fontSize: 15 }}>取消</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[stylesModal.closeButton]} onPress={() => {

                    navigation.navigate('NoteDetail',{id:'id'});
                    }}>
                    <Text style={{ color: '#1882f1', fontSize: 15 }}>确认</Text>
                </TouchableOpacity>
                </View>
            </View>
            </View>
        </Modal>
        </View>
    )
}

export default NoteMeetingList

const styles = StyleSheet.create({

    label: {
        marginLeft: 15,
        color: '#666',
        fontSize: 15,
        marginBottom: 5

    },

    radioNoActive: {
        width: 24,
        height: 24,
        borderWidth: 1,
        borderColor: '#BBBBBB',
        borderRadius: 40,
        marginRight: 10,
    },
    radioOnActive: {
        width: 24,
        height: 24,
        borderColor: '#BBBBBB',
        borderRadius: 40,
        marginRight: 10,
        backgroundColor: '#287eee',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
})