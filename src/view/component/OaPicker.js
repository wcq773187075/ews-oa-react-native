import React, {useState} from 'react'
import {TouchableWithoutFeedback, View,Modal, FlatList, StyleSheet, Text, TextInput,Dimensions,TouchableOpacity } from 'react-native';
const {width,height} = Dimensions.get('window')
const OaPicker = ({placeholder,items, onChangeText=()=>{}}) =>{
    const [pickerShow,setPickerShow]=useState(false)
    const [pickerContent,setPickerContent]=useState(placeholder)
    const [pickerColor,setPickerColor] = useState('#9EA0A4')
    const renderItemPicker = ({ item }) => (
        <TouchableOpacity onPress={()=>{
            onChangeText(item.value)
            setPickerShow(false)
            setPickerContent(item.name)
            setPickerColor('#101010')}}>
            <View>
                <Text style={{fontSize:16,marginTop:20,color:'#101010',width:width*0.7}}>{item.name}</Text>
            </View>
        </TouchableOpacity>
  );
    return (
        <View style={{flexDirection:'column',flex:1}}>
            <TouchableOpacity onPress={()=>{setPickerShow(!pickerShow)}}>
                <View style={{flexDirection:'row'}}>
                    <TextInput editable={false} style={{color:pickerColor,fontSize:16,textAlign:'right',width:width/4}} value={pickerContent}></TextInput>
                    <Text style={{fontFamily: "iconfont",color:'#999',paddingTop:17}}>&#xe669;</Text>
                </View>
            </TouchableOpacity>
            <Modal
                animationType="none"
                transparent={true}
                visible={pickerShow}
                onRequestClose={() => {
                    setPickerShow(!pickerShow);
                }}>
                <View style={{width,height,position:'relative'}}>
                    <TouchableWithoutFeedback onPress={()=>{setPickerShow(false)}}>
                        <View  style={{position:'absolute',width,height,top:0,left:0,backgroundColor:'rgba(0,0,0,.5)'}}/>
                    </TouchableWithoutFeedback>
                    <View style={[pickerStyles.centeredView]}>
                    <View style={pickerStyles.modalView}>
                        <View style={{ borderBottomWidth:1,borderBottomColor:'#EAEAEA',width:width*0.6}}>
                            <TouchableOpacity onPress={()=>{
                                onChangeText(null)
                                setPickerContent(placeholder)
                                setPickerShow(false)
                                setPickerColor('#9EA0A4')}}>
                                <Text style={{fontSize:18,marginBottom:10}}>{placeholder}</Text>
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
      width:width*0.8,
      minHeight:height*0.2,
      maxHeight:height*0.8,
      margin: 1,
      backgroundColor: "white",
      borderRadius: 20,
      paddingTop:20,
      paddingLeft:28,
      paddingBottom:20,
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