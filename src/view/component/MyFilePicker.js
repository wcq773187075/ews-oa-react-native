import React, { useRef, useState, useEffect} from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import Modal from 'react-native-modal';
const MyFilePicker = ({value,placeholder,onConfirm,style,fontStyle,items=[]}) => {
    const [isPickerVisible, setIsPickerVisible] = useState(false);
    const [selectValue, setSelectValue] = useState(value);

    const showDatePicker = () => {
        setIsPickerVisible(true);
    };

    const hideDatePicker = () => {
        setIsPickerVisible(false);
    };

    const confirm = () => {
        onConfirm(selectValue);
     }; 
    return (
        <View style={{...style}}>
            {/* 显示触发日期选择器的按钮 */}
            <TouchableOpacity onPress={showDatePicker}>
               {!selectValue&& <Text style={{...fontStyle,...style,color:'#ccc'}}>{placeholder}</Text>}
               {selectValue&& <Text style={{...fontStyle,color:'#101010'}}></Text>}
            </TouchableOpacity>

            {/* 使用Modal包裹日期选择器 */}
            <Modal isVisible={isPickerVisible} onBackdropPress={hideDatePicker} style={{ margin: 0 }}>
                <View style={{ backgroundColor: '#fff', padding: 0, position: 'absolute', bottom: 0, right: 0, left: 0 }}>
                    <View style={{height:300,alignItems:"center",justifyContent:'center'}} >
                    {
                        items.length>0&&items.map(item=>{
                            return<TouchableOpacity key={item.value} style={{padding:10,margin:10}} onPress={()=>{
                                // setIsDatePickerVisible(false)
                                onConfirm(item.value,setIsPickerVisible)}
                                } >

                              <Text style={{fontSize:18}}>{item.label}</Text>

                            </TouchableOpacity>
                        }
                        )

                    }
                    </View>
                </View>
            </Modal>
        </View>
    );
}

export default MyFilePicker
