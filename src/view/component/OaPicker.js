import React, { useState } from 'react'
import { TouchableWithoutFeedback, View, Modal, FlatList, StyleSheet, Text, TextInput, Dimensions, TouchableOpacity } from 'react-native';
const { width, height } = Dimensions.get('window')
const OaPicker = ({ placeholder, items, onChangeText = () => { } }) => {
    const [pickerShow, setPickerShow] = useState(false)
    const [pickerContent, setPickerContent] = useState(placeholder)
    const [pickerColor, setPickerColor] = useState('#9EA0A4')
    const renderItemPicker = ({ item, index }) => (
        <TouchableOpacity onPress={() => {
            onChangeText(item.value)
            setPickerShow(false)
            setPickerContent(item.name)
            setPickerColor('#101010')
        }}>
            <View style={{ justifyContent: 'center', alignItems: 'left', paddingLeft: 10, borderBottomWidth: (items.length > 0 && index == items.length - 1) ? 0 : 1, marginHorizontal: 20, borderBottomColor: '#EAEAEA' }}>
                <Text style={{ fontSize: 16, paddingVertical: 15, color: '#101010' }}>{item.name}</Text>
            </View>
        </TouchableOpacity>
    );
    return (
        <View style={{ flexDirection: 'column', flex: 1 }}>
            <TouchableOpacity style={{ paddingVertical: 10, }} onPress={() => {
                console.log('11111111')
                setPickerShow(!pickerShow)
            }}>
                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: pickerColor, fontSize: 16, textAlign: 'right' }} >{pickerContent}</Text>
                    <Text style={{ fontFamily: "iconfont", color: '#999', fontSize: 17 }}>&#xe669;</Text>
                </View>
            </TouchableOpacity>
            <Modal
                animationType="none"
                transparent={true}
                visible={pickerShow}
                onRequestClose={() => {
                    setPickerShow(!pickerShow);
                }}>
                <TouchableOpacity onPress={() => {
                    console.log(1111122222)
                    setPickerShow(false)
                }}>
                    <View style={{ width, height, position: 'relative' }}>

                        <View style={{ position: 'absolute', width, height, backgroundColor: 'rgba(0,0,0,.5)' }} />
                        <View style={[pickerStyles.centeredView]}>
                            <View style={pickerStyles.modalView}>
                                <View style={{ borderBottomWidth: 1, borderBottomColor: '#EAEAEA', paddingLeft: 30 }}>
                                    <TouchableOpacity onPress={() => {
                                        onChangeText(null)
                                        setPickerContent(placeholder)
                                        setPickerShow(false)
                                        setPickerColor('#9EA0A4')
                                    }}>
                                        <Text style={{ fontSize: 18, marginBottom: 10, color: '#9EA0A4' }}>{placeholder}</Text>
                                    </TouchableOpacity>
                                </View>
                                <FlatList
                                    data={items}
                                    keyExtractor={item => item.id}
                                    renderItem={renderItemPicker}
                                />
                            </View>

                        </View>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>)
}
const pickerStyles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        //   backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalView: {
        width: width * 0.8,
        minHeight: height * 0.2,
        maxHeight: height * 0.8,
        margin: 1,
        backgroundColor: "white",
        borderRadius: 20,
        paddingTop: 20,
        paddingBottom: 20,
        //   alignItems: 'flex-start',
        //   shadowColor: "#000",
        //   shadowOffset: {
        //     width: 0,
        //     height: 2
        //   },
        //   shadowOpacity: 0.25,
        //   shadowRadius: 3.84,
        //   elevation: 5
    },
})
export default OaPicker