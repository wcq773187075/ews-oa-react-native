import { Text, StyleSheet, View, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'

class StagItemEdit extends Component {

    render() {
        let { img, title, bgcolor, isEdit, editType,id } = this.props
        return (
            // 
            <View style={styles.commonUseItem}>
                {/* 删除 */}
                {isEdit && editType === 'subtract' ? (
                    <TouchableOpacity style={styles.control} onPress={()=>{
                        console.log(id);
                    }}>
                        <Text style={styles.appModuleControl} >{img}</Text>
                    </TouchableOpacity>
                ) : (
                    <View></View>
                )}
                {/* 添加 */}
                {isEdit && editType === 'add' ? (
                    <TouchableOpacity style={styles.control} onPress={()=>{
                        console.log(id);
                    }}>
                        <Text style={styles.appModuleControl} >{img}</Text>
                    </TouchableOpacity>
                ) : (
                    <View></View>
                )}

                <View style={[styles.appModuleLogo, { backgroundColor: bgcolor }]} >
                    <Text style={styles.appModuleImg} >{img}</Text>
                </View>
                <Text style={styles.appModuleTitle}>{title}</Text>
            </View>
        )
    }
}
StagItemEdit.defaultProps = {
    img: '\ue70b',
    title: '应用',
    bgcolor: 'blue',
    isEdit: false,
    editType: '',
    id:''
}
export default StagItemEdit





const styles = StyleSheet.create({
    commonUseItem: {
        width: '25%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 25,
        position: 'relative'
    },
    control: {
        position: 'absolute',
        right: 0,
        top: 0
    },
    appModuleLogo: {
        width: 40,
        height: 40,
        backgroundColor: 'rgba(0,122,246,1)',
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    appModuleImg: {
        fontFamily: "iconfont",
        color: '#ffffff',
        fontSize: 20,
    },
    appModuleTitle: {
        fontSize: 13,
        color: '#000000',
        marginTop: 7
    },
    appModuleControl: {
        fontFamily: "iconfont",
        color: '#000000',
        fontSize: 20,
    }
})
