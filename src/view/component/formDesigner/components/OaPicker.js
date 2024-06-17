import React, { useEffect, useState } from 'react'
import { View, Modal, FlatList, StyleSheet, Text, TextInput, Dimensions, TouchableOpacity} from 'react-native';
const { width, height } = Dimensions.get('window')
const OaPicker = ({ placeholder, items, onChangeText = () => {},position='center',value='',showIcon=true,style={},showRightIcon=false,isFlex=true,disabled}) => {
    const [pickerShow, setPickerShow] = useState(false)
    const [pickerContent, setPickerContent] = useState(placeholder)
    const [pickerColor, setPickerColor] = useState('#ccc')

    useEffect(()=>{
        if(value){
          setPickerColor('#101010');
          if(disabled == true){
            setPickerColor("#000")
          }
        //  console.log('value',value);
          if(items&&items.length>0){
            let data= items.filter(e=>{return e.value==value});
            if(data.length>0){
               value=data[0].name
            }
             setPickerContent(value);
          }else{
            setPickerContent(value);
          }
        }else{
            setPickerContent(placeholder);
            setPickerColor("#ccc")
        }
    },[value,items]);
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
        <View style={{flexDirection: 'column',flex:isFlex?1:0}}>
            <TouchableOpacity style={{ paddingVertical: 10,flexDirection:showRightIcon?'row':'column',alignItems:'center' }} onPress={() => {
                console.log(9999,JSON.stringify(disabled));
                if(disabled == true){

                }else{
                    setPickerShow(!pickerShow)
                }
            }}>
                <View style={[style,{ flexDirection: 'row', justifyContent: position, alignItems: position }]}>
                    <Text style={{ color:disabled?'#666666': pickerColor, fontSize: 16, textAlign: 'right' }} >{(disabled && pickerContent == placeholder)?'已禁用':pickerContent}</Text>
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
                                <View style={{ borderBottomWidth: 1, borderBottomColor: '#EAEAEA'}}>
                                    <TouchableOpacity style={{paddingTop:20,paddingLeft:30,borderTopLeftRadius:15,borderTopRightRadius:15 }} onPress={() => {
                                       
                                        setPickerContent(placeholder)
                                        setPickerShow(false)
                                        setPickerColor('#ccc')
                                        onChangeText(null)
                                    }}>
                                        <Text style={{ fontSize: 18, marginBottom: 10, color: '#ccc' }}>{placeholder}</Text>
                                    </TouchableOpacity>
                                </View>
                                <FlatList
                                    data={items}
                                    keyExtractor={item => item.name}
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
        paddingTop: 0,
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
