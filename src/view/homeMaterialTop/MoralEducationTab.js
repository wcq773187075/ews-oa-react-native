import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function MoralEducationTab() {
    return (
        <View style={styles.commonUseContent}>
            <View style={styles.commonUseItem}>
                <View style={styles.appModuleLogo}>
                    <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                </View>
                <Text style={styles.appModuleTitle}>德育</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    commonUseContent: {
        paddingLeft: 10,
        paddingRight: 10,
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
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