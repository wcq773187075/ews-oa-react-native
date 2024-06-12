import React, { useRef, useState, useEffect } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import DatePicker from 'react-native-date-picker';
import Modal from 'react-native-modal';
import { format } from 'date-fns';

const MyDateHalfPicker = ({ value, placeholder, onConfirm, style, fontStyle, time='上午', formatt,disabled }) => {
    const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
    const [selectedDate, setSelectedDate] = useState(value ? new Date(value) : new Date());
    const [showDate, setShowDate] = useState(value);
    const [selectedTime, setSelectedTime] = useState(time);//上午 下午

    // 根据父组件传递过来的value，回显展示
    const getShowByValue = ()=>{
        if (value) {
            if (!formatt) {
                formatt = 'yyyy-MM-dd'
            }
            var date = value.split(" ");
            setShowDate(format(date[0], formatt));
            if(date[1]){
                setSelectedTime(date[1])
            }else{
                setSelectedTime('上午');
            };
        }else{
            setShowDate('')
            setShowDate('')
        }
    }

    useEffect(() => {
        getShowByValue()
    }, [value]);

    const showDatePicker = () => {
        if(disabled){return false}
        setIsDatePickerVisible(true);
    };

    const hideDatePicker = () => {
        getShowByValue()
        setIsDatePickerVisible(false);
    };

    const onDateChange = (newDate) => {
        setSelectedDate(newDate);
        // hideDatePicker();
    };
    const confirm = () => {
     
        if (!formatt) {
            formatt = 'yyyy-MM-dd'
        }
        const formattedDate = format(selectedDate, formatt);
        onConfirm(formattedDate+" "+selectedTime);
        setShowDate(formattedDate)
        hideDatePicker();
    };
    return (
        <View style={{ ...style }}>
            {/* 显示触发日期选择器的按钮 */}
            <TouchableOpacity onPress={showDatePicker}>
                {!showDate && <Text style={{ ...fontStyle, ...style, color: '#ccc' }}>{placeholder}</Text>}
                {showDate && <Text style={{ ...fontStyle, color: disabled?'#666666':'#101010' }}>{showDate} {selectedTime}</Text>}
            </TouchableOpacity>

            {/* 使用Modal包裹日期选择器 */}
            <Modal isVisible={isDatePickerVisible} onBackdropPress={hideDatePicker} style={{ margin: 0 }}>
                <View style={{ backgroundColor: '#fff', padding: 0, position: 'absolute', bottom: 0, right: 0, left: 0 }}>
                    <View style={{ flexDirection: "row", justifyContent: 'space-between'}}>
                        <TouchableOpacity onPress={hideDatePicker} style={{ padding: 15 }}><Text style={{ color: "#999", fontSize: 15 }}>取消</Text></TouchableOpacity>
                        <TouchableOpacity onPress={confirm} style={{ padding: 15 }}><Text style={{ color: '#007EFF', fontSize: 15 }}>确定</Text></TouchableOpacity>
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: 'space-between' ,alignItems:'center'}}>
                        <DatePicker
                            style={{ height: 260 ,flex:3}}
                            mode={'date'}
                            date={selectedDate}
                            locale='zh-CN'
                            androidVariant='nativeAndroid'
                            theme="light"
                            onDateChange={onDateChange}
                        />
                        <View style={{flex:1,marginRight:10}}>

                            <TouchableOpacity onPress={()=>{
                                setSelectedTime('上午');
                            }}>
                            <View style={{backgroundColor:selectedTime=='上午'?'#f2f2f2':"white",padding:8,borderRadius:10,alignItems:'center'}} ><Text style={{fontSize:20}}>上午</Text></View>
                            </TouchableOpacity>
                            
                            <View style={{height:20}}></View>
                            <TouchableOpacity onPress={()=>{setSelectedTime('下午')}}>
                            <View style={{backgroundColor:selectedTime=='下午'?'#f2f2f2':"white",padding:8,borderRadius:10,alignItems:'center'}} ><Text style={{fontSize:20}}>下午</Text></View>
                            </TouchableOpacity>
                            
                        </View>
                    </View>




                </View>
            </Modal>
        </View>
    );
}

export default MyDateHalfPicker
