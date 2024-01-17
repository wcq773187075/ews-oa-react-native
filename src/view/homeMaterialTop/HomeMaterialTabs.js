import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();

export function PartyTab({navigation}) {
    return (
        <View style={styles.content} onPress={() => navigation.navigate('OrganizationalLifeTabs')}>
            <View style={styles.commonUseContent}>
                <View style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>组织生活</Text>
                </View>
            </View>
        </View>
    )
}

export function MoralEducationTab({navigation}) {
    return (
        <TouchableOpacity onPress={() => navigation.navigate('ClassWork')}>
        <View style={styles.content}>
            <View style={styles.commonUseContent}>
                <View style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>德育</Text>
                </View>
            </View>
        </View>
        </TouchableOpacity>
    )
}

export function TeachTab() {
    return (
        <View style={styles.content} >
            <View style={styles.commonUseContent}>
                <View style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>教学</Text>
                </View>
            </View>
        </View>
    )
}

export function TeacherTab() {
    return (
        <View style={styles.content}>
            <View style={styles.commonUseContent}>
                <View style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>教师</Text>
                </View>
            </View>
        </View>
    )
}
export function SecureTab() {
    return (
        <View style={styles.content}>
            <View style={styles.commonUseContent}>
                <View style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>安全</Text>
                </View>
            </View>
        </View>
    )
}

export function GeneralAffairsTab() {
    return (
        <View style={styles.content}>
            <View style={styles.commonUseContent}>
                <View style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>总务</Text>
                </View>
            </View>
        </View>
    )
}

export function OtherTab1() {
    return (
        <View style={styles.content}>
            <View style={styles.commonUseContent}>
                <View style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>总务</Text>
                </View>
            </View>
        </View>
    )
}
export function OtherTab2() {
    return (
        <View style={styles.content}>
            <View style={styles.commonUseContent}>
                <View style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>总务</Text>
                </View>
            </View>
        </View>
    )
}

export default function HomeMaterialTabs({navigation}) {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarScrollEnabled: true,
                tabBarItemStyle: { width: 100 },
            }}
            tabBarOptions={{
                activeTintColor: '#007EFF',
                inactiveTintColor: '#999',
                tabStyle: { with: 30 }
            }}
        >
            <Tab.Screen name="党务" component={PartyTab} />
            <Tab.Screen name="德育" component={MoralEducationTab} />
            <Tab.Screen name="教学" component={TeachTab} />
            <Tab.Screen name="教师" component={TeacherTab} />
            <Tab.Screen name="安全" component={SecureTab} />
            <Tab.Screen name="总务" component={GeneralAffairsTab} />
            <Tab.Screen name="其它1" component={OtherTab1} />
            <Tab.Screen name="其它2" component={OtherTab2} />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    content: {
        minHeight: 195,
        backgroundColor: '#fff',
        borderRadius: 5,
        marginBottom: 10,
        paddingTop: 10,
        paddingBottom: 10
    },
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
