import React, { useEffect, useState } from 'react'
import { View, Modal, FlatList, StyleSheet, Text, TextInput, Dimensions, TouchableOpacity } from 'react-native';
const { width, height } = Dimensions.get('window')
const OaPicker = ({ placeholder, items, onChangeText = () => {},position='center',value='',showIcon=true,style={},showRightIcon=false,isFlex=true}) => {
    const [pickerShow, setPickerShow] = useState(false)
    const [pickerContent, setPickerContent] = useState(placeholder)
    const [pickerColor, setPickerColor] = useState('#9EA0A4')

    useEffect(()=>{
        if(value){
          setPickerColor('#101010');
        //   console.log('value',value);
          console.log(items)
         let data= items.filter(e=>{return e.value==value});
        //  console.log('data:::',data)
         if(data.length>0){
            value=data[0].label
         }
          setPickerContent(value);

        }
    },[value]);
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
        <View style={{flexDirection: 'column',flex:isFlex?1:undefined}}>
            <TouchableOpacity style={{ paddingVertical: 10,flexDirection:showRightIcon?'row':undefined }} onPress={() => {
                setPickerShow(!pickerShow)
            }}>
                <View style={[style,{ flexDirection: 'row', justifyContent: position, alignItems: position }]}>
                    <Text style={{ color: pickerColor, fontSize: 16, textAlign: 'right' }} >{pickerContent}</Text>
                   {showIcon&&<Text style={{ fontFamily: "iconfont", color: '#999', fontSize: 17 }}>&#xe669;</Text>}
                </View>
                {showRightIcon&& <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>}
            </TouchableOpacity>
            <Modal
                animationType="none"
                transparent={true}
                visible={pickerShow}
                onRequestClose={() => {
                    setPickerShow(!pickerShow);
                }}>
                <TouchableOpacity onPress={() => {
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
    },
    modalView: {
        width: width * 0.8,
        minHeight: height * 0.15,
        maxHeight: height * 0.8,
        margin: 1,
        backgroundColor: "white",
        borderRadius: 15,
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