import React, { useRef, useState, useEffect } from 'react';
import { View, TouchableOpacity, Text, Dimensions } from 'react-native';
import Modal from 'react-native-modal';
import SpliteLine from './SpliteLine';
import Toast from 'react-native-toast-hybrid';
const MyFilePicker = ({ value, placeholder, onConfirm, style, fontStyle, items = [], disabled, imageBtn = false }) => {
    const [isPickerVisible, setIsPickerVisible] = useState(false);
    const [selectValue, setSelectValue] = useState(value);

    const showDatePicker = () => {
        // 如果禁用，就没有点击效果
        if (disabled) {
            return
        }
        setIsPickerVisible(true);
    };

    const hideDatePicker = () => {
        setIsPickerVisible(false);
    };

    const confirm = () => {
        onConfirm(selectValue);
    };
    return (
        <View style={{ ...style }}>
            {/* 显示触发日期选择器的按钮 */}
            {!imageBtn && <TouchableOpacity onPress={() => {
                // Toast.info('键盘');
                showDatePicker()
            }}>
                {!selectValue && <Text style={{ ...fontStyle, ...style, color: '#ccc' }}>{placeholder}</Text>}
                {selectValue && <Text style={{ ...fontStyle, color: '#101010' }}></Text>}
            </TouchableOpacity>}
            {imageBtn && <TouchableOpacity onPress={showDatePicker}>
                <Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 30, }}>{'\ue665'}</Text>
            </TouchableOpacity>}

            {/* 使用Modal包裹日期选择器 */}
            <Modal isVisible={isPickerVisible} onBackdropPress={hideDatePicker} style={{ margin: 0 }}>
                <View style={{ backgroundColor: '#fff',borderRadius:8, padding: 0, position: 'absolute', bottom: 0, right: 0, left: 0 }}>
                    <View style={{ alignItems: "center", justifyContent: 'center',marginHorizontal:30, paddingBottom: 20 }} >
                        {
                            items.length > 0 && items.map(item => {
                                return <TouchableOpacity style={{ width: Dimensions.get('window').width-60, 
                                    alignItems: 'center', justifyContent: 'center', borderStyle:'dashed',
                                    borderBottomColor: "#eee", borderBottomWidth: 1, padding: 15 }} key={item.value} onPress={() => {
                                    // setIsDatePickerVisible(false)
                                    onConfirm(item.value, setIsPickerVisible)
                                }
                                } >

                                    <Text style={{ fontSize: 16, color: '#101010', textAlign: 'center' }}>{item.label}</Text>


                                </TouchableOpacity>

                            }
                            )

                        }
                        <TouchableOpacity style={{ width: Dimensions.get('window').width-60, 
                                    alignItems: 'center', justifyContent: 'center', borderStyle:'dashed',
                                    borderBottomColor: "#eee", borderBottomWidth: 1, padding: 15 }} key={'cancel'} onPress={() => {
                                    // setIsDatePickerVisible(false)
                                  hideDatePicker();
                                }
                                } >
                                    <Text style={{ fontSize: 16, color: '#007EFF', textAlign: 'center' }}>取消</Text>


                                </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

export default MyFilePicker
