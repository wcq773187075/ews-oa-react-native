import { Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiGet } from '../../request/http';
import Api from '../../request/api/Api';

export default function HomeMaterialTabs({ navigation }) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [allList, setAllList] = useState([{ children: [] }])
    const getAllApplication = async () => {
        await apiGet(Api.application.allApp).then((res) => {
            if (res.data.success) {
                setAllList(res.data.data)
               // console.log('全部', JSON.stringify(res.data.data))
                // 获取所有标题
                // let data = [...res.data.data]
            } else {
                Alert.alert(res.data.msg)
            }
        })
    }
    useEffect(() => {
        getAllApplication()
    }, [])
    const [scrollEnabled, setScrollEnabled] = useState(false);
    useEffect(() => {
       if(allList&&allList.length>0){

        if(allList.length*65>Dimensions.get('screen').width-16){
            setScrollEnabled(true)
        }

       }
    }, [allList.length])
    return (
        <View style={{ marginBottom: 20 }}>
            <ScrollView  scrollEnabled={scrollEnabled} horizontal={true} showsHorizontalScrollIndicator={false} style={{ backgroundColor: '#fff', height: 44, borderBottomWidth: 1, borderBottomColor: '#eeeeee'}}>
                {allList && allList.map((item, index) => {
                    return <TouchableOpacity key={index} onPress={() => { setSelectedIndex(index) }}>
                        <View style={[{ height: 43, width: 65, justifyContent: "center" }, selectedIndex == index ? { borderBottomWidth: 2, borderBottomColor: '#007BF6' } : {}]}>
                            <Text style={{ textAlign: 'center', color: '#333' }}>{item.title}</Text>
                        </View>
                    </TouchableOpacity>
                })}
            </ScrollView>

            <View style={styles.content}>
                <View style={styles.commonUseContent}>
                    {
                        allList[selectedIndex]&&allList[selectedIndex].children ? allList[selectedIndex].children.map(item => {
                            return (<TouchableOpacity key={item.routerPath} onPress={() => { navigation.navigate(item.routerPath) }} style={styles.commonUseItem}>
                            {/* return (<TouchableOpacity key={item.routerPath} onPress={() => { navigation.navigate('ApplyAddFinance') }} style={styles.commonUseItem}> */}
                                <View style={[styles.appModuleLogo, { backgroundColor: item.menuColor }]}>
                                    <Text style={styles.appModuleImg} >{String.fromCharCode(parseInt(item.menuIcon, 16))}</Text>
                                </View>
                                <Text style={styles.appModuleTitle}>{item.title}</Text>
                            </TouchableOpacity>)
                        }) : <View style={{ textAlign: 'center' }}>
                            <Text style={{ color: '#999' }}>暂无数据</Text>
                        </View>
                    }
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    content: {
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
