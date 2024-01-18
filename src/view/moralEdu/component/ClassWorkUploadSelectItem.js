import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import Picker from 'react-native-picker-select';

const ClassWorkUploadSelectItem = ({ data, items, label, require, type }) => {
    return (
        <View>
            <View style={[styles.background]}>
                <View style={[styles.label]}>
                    <View style={{ flex: 1, flexDirection: "row", }}>
                        <Text>{label}</Text><Text style={{ color: "red" }}>{require ? '*' : ''}</Text>
                    </View>
                    {

                        type == 'select' && <View style={styles.picker}>
                            <Picker placeholder={{
                                label: '请选择',
                                value: null,
                                color: '#888888',
                            }}
                                value={data.type}
                                onValueChange={() => { }}
                                items={items}
                                textInputProps={{ fontSize: 16 }}
                            />
                            <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
                        </View>
                    }
                    {
                        type == 'num' && <View style={styles.picker}>
                            <TextInput placeholder='请填写'  keyboardType={"default"|"number-pad"|"decimal-pad"|
      "numeric"|"email-address"|"phone-pad"}></TextInput>
                            <Text style={{ fontSize: 16, paddingRight: 10,paddingLeft:10}} >分</Text>
                        </View>
                    }

                </View>
            </View>
        </View>
    )
}

export default ClassWorkUploadSelectItem
const styles = StyleSheet.create({
    label: {
        flexDirection: "row", alignItems: 'center', padding: 15, flex: 1
    },
    picker: {
        flexDirection: "row", alignItems: 'center'
    },

    background: {
        backgroundColor: 'white'
    },
    container: {
        flex: 1
    }
})