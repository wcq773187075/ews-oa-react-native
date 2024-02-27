import { Text, StyleSheet, View, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'

class StagItemEdit extends Component {

    render() {

        let { img, name, menuColor, isEdit, editType, menuId, menuIcon, routerPath, onAddChange, onRemoveChange, onToNavigation } = this.props

        return (
            //
            <View style={styles.commonUseItem}>
                {/* 删除 */}
                {isEdit && editType === 'subtract' ? (
                    <TouchableOpacity style={styles.control} onPress={() => {
                        console.log('移除：', menuId);
                        let obj = {
                            menuId: menuId,
                            name: name,
                            routerPath: routerPath,
                            menuIcon: menuIcon,
                            menuColor: menuColor,
                            mobileApp: true
                        }
                        console.log('移除抛出对象', obj)
                        onRemoveChange(obj)
                    }}>
                        <View style={[styles.appModuleControlBox]}>
                            <Text style={[styles.appModuleControl, styles.appModuleControlRemove]} >{'\ue6e9'}</Text>
                        </View>
                    </TouchableOpacity>
                ) : (
                    <View></View>
                )}
                {/* 添加 */}
                {isEdit && editType === 'add' ? (
                    <TouchableOpacity style={styles.control} onPress={() => {
                        console.log('添加：', menuId);
                        let obj = {
                            menuId: menuId,
                            name: name,
                            routerPath: routerPath,
                            menuIcon: menuIcon,
                            menuColor: menuColor,
                            mobileApp: true
                        }
                        console.log('添加抛出对象', obj)
                        onAddChange(obj)
                    }}>
                        <View style={[styles.appModuleControlBox]}>
                            <Text style={[styles.appModuleControl, styles.appModuleControlAdd]} >{'\ue6e4'}</Text>
                        </View>
                    </TouchableOpacity>
                ) : (
                    <View></View>
                )}

                <TouchableOpacity onPress={() => {
                    if (isEdit && editType === 'add') {
                        console.log('添加：', menuId);
                        let obj = {
                            menuId: menuId,
                            name: name,
                            routerPath: routerPath,
                            menuIcon: menuIcon,
                            menuColor: menuColor,
                            mobileApp: true
                        }
                        console.log('添加抛出对象', obj)
                        onAddChange(obj)
                    } else if (isEdit && editType === 'subtract') {
                        console.log('移除：', menuId);
                        let obj = {
                            menuId: menuId,
                            name: name,
                            routerPath: routerPath,
                            menuIcon: menuIcon,
                            menuColor: menuColor,
                            mobileApp: true
                        }
                        console.log('移除抛出对象', obj)
                        onRemoveChange(obj)
                    } else if (!isEdit) {
                        console.log(routerPath);
                        onToNavigation(routerPath)
                    }
                }} style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <View style={[styles.appModuleLogo, { backgroundColor: menuColor }]} >
                        <Text style={styles.appModuleImg} >{img}</Text>
                    </View>
                    <View>
                        <Text style={styles.appModuleTitle}>{name}</Text>
                    </View>

                </TouchableOpacity>
            </View>
        )
    }
}
StagItemEdit.defaultProps = {
    img: '\ue70b',
    name: '应用',
    menuColor: 'blue',
    menuIcon: 'e66f',
    isEdit: false,
    editType: '',
    menuId: '',
    routerPath: ''
}
export default StagItemEdit





const styles = StyleSheet.create({
    commonUseItem: {
        width: '25%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        marginBottom: 25,
        position: 'relative',
        flexWrap: 'wrap'
    },
    control: {
        position: 'absolute',
        right: 10,
        top: -10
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
        width: '100%',
        fontSize: 13,
        color: '#000000',
        marginTop: 7
    },
    appModuleControlBox: {
        borderRadius: 20,
        backgroundColor: 'red',
        overflow: 'hidden'
    },
    appModuleControl: {
        fontFamily: "iconfont",
        color: '#fff',
        fontSize: 13,
        padding: 2,
        textAlign: 'center'
    },
    appModuleControlRemove: {
        backgroundColor: 'rgb(255, 119, 127)'
    },
    appModuleControlAdd: {
        backgroundColor: 'rgb(79, 233, 251)'
    }
})
