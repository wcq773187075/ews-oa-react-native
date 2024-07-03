import React, { useRef, useState, useEffect} from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import DatePicker from 'react-native-date-picker';
import Modal from 'react-native-modal';
import { format } from 'date-fns';

const MyDatePicker = ({value,placeholder,onConfirm,style,fontStyle,mode,formatt,showRightIcon=false,maximumDate,minimumDate,disabled}) => {
    const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
    const [selectedDate, setSelectedDate] = useState(value?new Date(value):new Date());
    const [showDate, setShowDate] = useState(value);

    useEffect(() => {
        if(value){
            if(!formatt){
                formatt='yyyy-MM-dd HH:mm'
            }
            setShowDate(format(value, formatt));
        }
      }, [value]);

    const showDatePicker = () => {
        if(disabled){return false}
        setIsDatePickerVisible(true);
    };

    const hideDatePicker = () => {
        setIsDatePickerVisible(false);
    };

    const onDateChange = (newDate) => {
        console.log('newDate',newDate)
        setSelectedDate(newDate);
       // hideDatePicker();
    };
    const confirm = () => {
        if(!formatt){
            formatt='yyyy-MM-dd HH:mm'
        }
        const formattedDate = format(selectedDate, formatt);  
        onConfirm(formattedDate);
        setShowDate(formattedDate)
        hideDatePicker();
     }; 
    return (
        <View style={{...style}}>
            {/* 显示触发日期选择器的按钮 */}
            <TouchableOpacity onPress={showDatePicker} style={{flexDirection:showRightIcon?"row":'column',alignItems:'center'}}>
               {!showDate&& <Text style={{...fontStyle,...style,color:'#ccc',flex:1}}>{placeholder}</Text>}
               {showDate&& <Text style={{...fontStyle,color:disabled?'#666666':'#101010',flex:1}}>{showDate}</Text>}

               {showRightIcon&&<Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>}
            </TouchableOpacity>

            {/* 使用Modal包裹日期选择器 */}
            <Modal isVisible={isDatePickerVisible} onBackdropPress={hideDatePicker} style={{ margin: 0 }}>
                <View style={{ backgroundColor: '#fff', padding: 0, position: 'absolute', bottom: 0, right: 0, left: 0 }}>
                    <View style={{ flexDirection: "row", justifyContent: 'space-between' }}>
                        <TouchableOpacity onPress={hideDatePicker} style={{ padding: 15 }}><Text style={{ color: "#999", fontSize: 15 }}>取消</Text></TouchableOpacity>
                        <TouchableOpacity onPress={confirm} style={{ padding: 15 }}><Text style={{ color: '#007EFF', fontSize: 15 }}>确定</Text></TouchableOpacity>
                    </View>
                    <View style={{alignItems:'center'}}>
                    <DatePicker
                        style={{ height: 260,justifyContent:'center',alignItems:'center' }}
                        mode={mode?mode:'datetime'}
                        maximumDate={maximumDate}
                        // minimumDate={minimumDate?minimumDate:new Date()}
                        date={selectedDate}
                        locale='zh-CN'
                        androidVariant='nativeAndroid'
                        theme="light"
                        is24hourSource='device'
                       onDateChange={onDateChange}
                    />
                    </View>
                   
                </View>
            </Modal>
        </View>
    );
}

export default MyDatePicker
