import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Checkbox } from 'react-native-paper'
import StudentCheckbox from './StudentCheckbox'
import Button from './Button'
import { apiGet } from '../../request/http'
import Api from '../../request/api/Api'

const ClassSelecter = ({ route, navigation }) => {
    const [allCheck, setAllCheck] = useState(false);

    // const grades = [
    //     {
    //         id: '2dfg2', name: '2021级', classes: [{ id: '3dfg04', name: '1班' }, { id: '30dfgsf4445', name: '2班' }, { id: '30dfddddwg6', name: '3班' }, { id: '30dfg7', name: '4班' },
    //         { id: '1304', name: '5班' }, { id: '1305', name: '6班' }, { id: '1306', name: '7班' }, { id: '1307', name: '8班' }, { id: '230dfg4', name: '11班' }, { id: '30dfg25', name: '22班' }, { id: '3206', name: '23班' }, { id: '317ddfg', name: '4班' },
    //         { id: '13024', name: '5班' }, { id: '13205', name: '6班' }, { id: '13206', name: '7班' }, { id: '13207', name: '8班' }]
    //     },
    //     {
    //         id: '2ff3', name: '2022级', classes: [{ id: '30sdfsdfsdfsd4', name: '1班' }, { id: '30f5', name: '2班' }, { id: '3d06', name: '3班' }, { id: '3d07', name: '4班' },
    //         { id: '13dfgdg04', name: '5班' }, { id: '13dfg05', name: '6班' }]
    //     },
    //     { id: '2ff4', name: '2023级', classes: [{ id: '3cc04', name: '1班' }, { id: '30er5', name: '2班' }] },
    //     {
    //         id: '2er5', name: '2024级', classes: [{ id: '3rres04', name: '1班' },
    //         { id: '30asdfsdfg5', name: '2班' }, { id: '30dfg6', name: '3班' }]
    //     }]
    const [grades, setGrades] = useState([]);
    const [currentTab, setCurrentTab] = useState({classes:[]});
    const [selectKeys, setSelectKeys] = useState([]);
    const [selectKeyMap, setSelectKeyMap] = useState({});
    const [classNum, setClassNum] = useState(0);
    const [pageFrom, setPageFrom] = useState('');
    useEffect(() => {
        if (route.params.from) {
            setPageFrom(route.params.from)
        }
        
    }, []);
    useEffect(() => {
        if (route.params.from) {
            setPageFrom(route.params.from)
        }
        if (route.params.data) { setSelectKeys(route.params.data); }
       
        console.log('路由传参');
    }, [route.params]);

    useEffect(() => {
        apiGet(Api.moralEdu.classSelector).then(res=>{
            if(res.data.success){
                setGrades(res.data.data);
                setCurrentTab(res.data.data[0]);
            }
        })
        
    }, []);
    useEffect(() => {
        if (grades.length>0) {
            initKeys(false,true)
        }
        
    }, [grades.length]);

    const initKeys = (status,isInit) => {
        var keyMaps = {}
        var count = 0;
        grades.forEach(item => {
            item.classes.forEach(it => {
                count++;
                let isPresent = route.params.data.some(it1 => it1.id == it.id);
                console.log('==',isPresent)
                if (isPresent) {
                    console.log(isPresent, it.id)
                    keyMaps[it.id] = isInit?true:status;
                    // isAll=true;
                } else {
                    // isAll=false;
                    keyMaps[it.id] = status;
                }

            })
        })
        setClassNum(count)
       if(isInit&&count) setAllCheck(route.params.data.length == count)
        setSelectKeyMap({ ...keyMaps });
        console.log(keyMaps);
        console.log(grades);
        console.log(route.params.data.length,count);

    };
    const onKeysCheck = (item) => {
        var obj = { ...selectKeyMap }
        obj[item.id] = !obj[item.id]
        setSelectKeyMap(obj)
        setSelectKeys((old) => {

            if (obj[item.id]) {
                old.push(item);
            } else {
                let isPresent = old.some(it => it.id === item.id);
                if (isPresent) {
                    let newList = old.filter(obj => obj.id != item.id);
                    setAllCheck(newList.length == classNum)
                    return newList;
                }
            }
            setAllCheck(old.length == classNum)
            console.log(old.length, classNum)
            return old;
        })
    };
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }} >

            <View style={styles.titleContainer}>
                <Text style={{ fontSize: 16 }}>全选</Text>
                <TouchableOpacity onPress={() => {
                    setAllCheck((old) => !old)
                    if (!allCheck) {
                        var selectList = [];
                        grades.forEach(item => {
                            item.classes.forEach(it => {
                                selectList.push(it);
                            })
                        })
                        setSelectKeys((old) => {
                            return selectList;
                        })
                        initKeys(true,false);
                    } else {
                        setSelectKeys((old) => {
                            return [];
                        })
                        initKeys(false,false)
                    }

                }}>
                    <StudentCheckbox label="" isChecked={allCheck} isSurname={false} />
                </TouchableOpacity>
            </View>

            <View style={styles.container}>

                <ScrollView style={{ backgroundColor: 'white', flex: 1 }}>

                    {
                        grades.map((item) => {
                            return <View key={item.id} style={{}}>
                                <TouchableOpacity onPress={() => { setCurrentTab(item) }}>
                                    <View style={styles.gradeNameContaner}>
                                        <View style={{ backgroundColor: currentTab.id == item.id ? '#007EFF' : 'white', width: 5, marginVertical: 20, marginLeft: 8, marginRight: 20 }} />
                                        <Text style={[styles.gradeName, { color: currentTab.id == item.id ? '#007EFF' : '#000' }]}>{item.name}</Text>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        })
                    }


                </ScrollView>
                <View style={{ backgroundColor: '#f0f0f0', width: 1 }}></View>
                <View style={{ flex: 2 }}>
                    <ScrollView>
                        {
                            currentTab.classes.map((item) => {
                                return <View key={item.id} style={styles.classContainer}>
                                    <Text style={[styles.className, { color: selectKeyMap[item.id] ? '#007EFF' : '#000' }]}>{item.name}</Text>
                                    <TouchableOpacity onPress={() => {

                                        // selectKeyMap[item.id] = !selectKeyMap[item.id]

                                        onKeysCheck(item)
                                        // console.log("dd",selectKeyMap)
                                    }}>
                                        <StudentCheckbox label="" isChecked={selectKeyMap[item.id]} isSurname={false} />
                                    </TouchableOpacity>
                                </View>
                            })
                        }
                    </ScrollView>
                </View>

            </View>
            <View style={styles.foot}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingRight: 35 }} >
                    <Text style={{ marginLeft: 20, fontWeight: 'bold', color: '#007EFF', fontSize: 16 }}>已选择 {selectKeys.length} 个</Text>
                    <Button style={{ paddingHorizontal: 18, paddingVertical: 6 }} text="确认" onPress={() => {

                        navigation.navigate(pageFrom, {
                            to: pageFrom,
                            from: 'ClassSelecter',//从哪里来
                            data: {
                                classList: selectKeys
                            }
                        });

                    }}></Button>
                </View>

            </View>

        </SafeAreaView>
    )
}

export default ClassSelecter

const styles = StyleSheet.create({
    className: {
        fontSize: 16,
        paddingLeft: 30,
        paddingVertical: 15
    },
    classContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginRight: 14,

    },
    gradeNameContaner: {
        flexDirection: 'row'
    },
    gradeName: {
        fontSize: 16,
        paddingHorizontal: 10,
        paddingVertical: 20,
        justifyContent: 'flex-end',
        alignItems: 'flex-end'
    },
    foot: {
        backgroundColor: 'white',
        height: 50,
        elevation: 5,
        marginTop: 1,
        shadowOffset: -1,
        shadowOpacity: 0.1,
        justifyContent: 'center'
    },
    container: {
        marginTop: 10,
        flex: 1,
        backgroundColor: 'white',
        flexDirection: 'row'
    },
    titleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        alignItems: 'center',
        padding: 15
    }
})
