import React, { useRef, useState, useEffect } from 'react';
import { View, TouchableOpacity, Text, Dimensions, StyleSheet, ScrollView } from 'react-native';
import Modal from 'react-native-modal';
import SpliteLine from './SpliteLine';
import Toast from 'react-native-toast-hybrid';
import { SafeAreaView } from 'react-native-safe-area-context';
import { da } from 'date-fns/locale';
const MyMultiPicker = ({ value, placeholder, onConfirm, style, fontStyle, items = [], disabled, imageBtn = false,placeholderColor='#ccc' }) => {
    const [isPickerVisible, setIsPickerVisible] = useState(false);
    const [selectValue, setSelectValue] = useState([]);

    const [data, setData] = useState([])
    useEffect(() => {
        setData(items);
    }, [items]);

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

    return (
        <View style={{ ...style }}>
            {/* 显示触发日期选择器的按钮 */}
            {!imageBtn && <TouchableOpacity onPress={() => {
                // Toast.info('键盘');
                showDatePicker()
            }}>
                {selectValue.length==0&& <Text style={{ ...fontStyle, ...style, color:placeholderColor }}>{placeholder}</Text>}
                {selectValue.length>0&&<View style={{flexDirection:'row',flexWrap: 'wrap',}}>{selectValue.map(s=>(<Text key={s} style={{ ...fontStyle, color: '#101010' }}>{s.label}  </Text>))}</View>}
                
            </TouchableOpacity>}
            {imageBtn && <TouchableOpacity onPress={showDatePicker}>
                <Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 30, }}>{'\ue665'}</Text>
            </TouchableOpacity>}

            {/* 使用Modal包裹日期选择器 */}
            <Modal isVisible={isPickerVisible} onBackdropPress={hideDatePicker} style={{ margin: 0 }}>
                <View style={{ backgroundColor: '#fff', padding: 0, position: 'absolute', bottom: 0, right: 0, left: 0 }}>
                    <SafeAreaView edges={['bottom']} style={{ height: 380, alignItems: "center", justifyContent: 'center', paddingBottom: 10 }} >
                        <ScrollView>
                            {
                                data.length > 0 && data.map(item => {
                                    return <TouchableOpacity style={{ width: Dimensions.get('window').width, alignItems: 'center', justifyContent: 'center', borderBottomColor: "#eee", borderBottomWidth: 1, padding: 15 }} key={item.value} onPress={() => {
                                        // setIsDatePickerVisible(false)
                                        // onConfirm(item.value, setIsPickerVisible)
                                        // data.filter(e=>e.value!=item.value)
                                        let newData = data.map(it => {

                                            if (it.value == item.value) {
                                                it.status = !it.status;
                                            }
                                            return it;
                                        });
                                        setData([...newData]);
                                    }
                                    } >
                                        <View style={{ flexDirection: 'row', width: Dimensions.get('screen').width, paddingLeft: 20 }}>
                                            {item.status ? (<View style={[styles.radioOnActive]}><Text style={{ fontFamily: "iconfont", fontSize: 20, paddingRight: 2, paddingLeft: 2, color: 'white' }} >{'\ue6cc'}</Text></View>) :
                                                (<View style={[styles.radioNoActive]}></View>)
                                            }
                                            <Text style={{ fontSize: 18, color: '#101010', textAlign: 'center', paddingLeft: 10 }}>{item.label}</Text>
                                        </View>
                                    </TouchableOpacity>


                                }
                                )

                            }
                        </ScrollView>
                        <View style={{ flexDirection: 'row', height: 40, borderTopColor: "#ccc", justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, width: Dimensions.get('screen').width }}>
                            <TouchableOpacity onPress={() => {
                                hideDatePicker();
                            }}>
                                <Text style={{ color: '#007BF6', fontSize: 16 }}>取消</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => {
                                hideDatePicker();
                                let confirmData = data.filter(e => e.status);
                                setSelectValue(confirmData);
                            }}>
                                <Text style={{ color: '#007BF6', fontSize: 16 }}>确定</Text>
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>
                </View>
            </Modal>
        </View>
    );
}

export default MyMultiPicker
const styles = StyleSheet.create({


    radioNoActive: {
        width: 24,
        height: 24,
        borderWidth: 1,
        borderColor: '#BBBBBB',
        borderRadius: 4,
        marginRight: 10,
    },
    radioOnActive: {
        width: 24,
        height: 24,
        borderColor: '#BBBBBB',
        borderRadius: 4,
        marginRight: 10,
        backgroundColor: '#287eee',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
})
