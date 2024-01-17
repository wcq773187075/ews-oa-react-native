import { Text, StyleSheet, View, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'

class StagItem extends Component {

    render() {
        let { navUrl, img, title, bgcolor } = this.props
        return (
            // 
            <TouchableOpacity onPress={() =>{ if(navUrl){navigation.navigate(navUrl)}}} style={styles.commonUseItem}>
                <View style={[styles.appModuleLogo, { backgroundColor: bgcolor }]} >
                    <Text style={styles.appModuleImg} >{img}</Text>
                </View>
                <Text style={styles.appModuleTitle}>{title}</Text>
            </TouchableOpacity>
        )
    }
}
StagItem.defaultProps = {
    navUrl: '',
    img: '\ue70b',
    title: '',
    bgcolor: 'blue'
}
export default StagItem

const styles = StyleSheet.create({
    commonUseItem: {
        width: '25%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 25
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
    }
})
