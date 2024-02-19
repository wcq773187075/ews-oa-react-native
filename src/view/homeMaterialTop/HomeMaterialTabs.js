import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();

export function PartyTab({ navigation }) {
    return (
        <View style={styles.content} >
            <View style={styles.commonUseContent}>
                <TouchableOpacity onPress={() => navigation.navigate('OrganizationalLifeTabs')} style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>组织生活</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate('VolunteerTabs')} style={styles.commonUseItem}>
                    <View style={[styles.appModuleLogo, { backgroundColor: '#F3B852' }]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>志愿服务</Text>
                </TouchableOpacity>


                <TouchableOpacity onPress={() => navigation.navigate('PartyPublicTabs')} style={styles.commonUseItem}>
                    <View style={[styles.appModuleLogo, { backgroundColor: '#E85752' }]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>党务公开</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate('PartyStudyTabs')} style={styles.commonUseItem}>
                    <View style={[styles.appModuleLogo, { backgroundColor: '#68CB61' }]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>党务学习</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('PartyOrgApplyTabs')} style={styles.commonUseItem}>
                    <View style={[styles.appModuleLogo, { backgroundColor: '#6F61F2' }]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>活动申请</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export function MoralEducationTab({ navigation }) {
    return (

        <View style={styles.content}>
            <View style={styles.commonUseContent}>
                <TouchableOpacity onPress={() => navigation.navigate('ClassWork')} style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>班级工作</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('ClassCheckList')} style={styles.commonUseItem}>
                    <View style={[styles.appModuleLogo, { backgroundColor: '#68CB61' }]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>班级检查</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('MEActiveList')} style={styles.commonUseItem}>
                    <View style={[styles.appModuleLogo, { backgroundColor: '#444332' }]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>德育活动</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('StudentOrgList')} style={styles.commonUseItem}>

                    <View style={[styles.appModuleLogo, { backgroundColor: '#ee4455' }]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>学生社团</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('NoonBreakTabs')} style={styles.commonUseItem}>

                    <View style={[styles.appModuleLogo,{backgroundColor:'#664ee5'}]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>午休午餐</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('GraduateList')} style={styles.commonUseItem}>

                    <View style={[styles.appModuleLogo,{backgroundColor:'#F3B852'}]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>毕业生风采</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('MembersApplyTabs')} style={styles.commonUseItem}>

                    <View style={[styles.appModuleLogo,{backgroundColor:'green'}]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>团员管理</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('FundApplyTabs')} style={styles.commonUseItem}>

                    <View style={[styles.appModuleLogo,{backgroundColor:'blue'}]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>学生资助</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('SchoolStatusApplyTabs')} style={styles.commonUseItem}>

                    <View style={[styles.appModuleLogo,{backgroundColor:'gray'}]}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>学籍管理</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export function TeachTab({ navigation }) {
    return (
        <View style={styles.content} >
            <View style={styles.commonUseContent}>
                <TouchableOpacity onPress={() => navigation.navigate('DelayService')} style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>延时服务</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export function TeacherTab({navigation}) {
    return (
        <View style={styles.content}>
            <View style={styles.commonUseContent}>
                <TouchableOpacity onPress={() => navigation.navigate('')} style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>教师</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
export function SecureTab({navigation}) {
    return (
        <View style={styles.content}>
            <View style={styles.commonUseContent}>
                <TouchableOpacity onPress={() => navigation.navigate('')} style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>安全</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export function GeneralAffairsTab({navigation}) {
    return (
        <View style={styles.content}>
            <View style={styles.commonUseContent}>
                <TouchableOpacity onPress={() => navigation.navigate('')} style={styles.commonUseItem}>
                    <View style={styles.appModuleLogo}>
                        <Text style={styles.appModuleImg} >{'\ue70b'}</Text>
                    </View>
                    <Text style={styles.appModuleTitle}>总务</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}


export default function HomeMaterialTabs({ navigation }) {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarScrollEnabled: true,
                tabBarItemStyle: { width: 100 },
                tabBarActiveTintColor: '#007EFF',
                tabBarInactiveTintColor: "#999",
                tabStyle: { with: 30 }
            }}
        >
            <Tab.Screen name="党务" component={PartyTab} />
            <Tab.Screen name="德育" component={MoralEducationTab} />
            <Tab.Screen name="教学" component={TeachTab} />
            <Tab.Screen name="教师" component={TeacherTab} />
            <Tab.Screen name="安全" component={SecureTab} />
            <Tab.Screen name="总务" component={GeneralAffairsTab} />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    content: {
        // flex:1,
        minHeight: 250,
        backgroundColor: '#fff',
        borderRadius: 5,
        marginBottom: 10,
        paddingTop: 10,
        paddingBottom: 10,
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
