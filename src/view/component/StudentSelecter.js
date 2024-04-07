import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import StudentsCheckbox from './StudentsCheckbox'
import Button from './Button'
import { apiGet } from '../../request/http'
import Api from '../../request/api/Api'

const StudentSelecter = ({ route, navigation }) => {
    // 全选状态
    const [allCheck, setAllCheck] = useState(false);
    // 当前选中的年级班tab
    const [currentTab, setCurrentTab] = useState({});
    // 所有的选中数据
    const [selectKeys, setSelectKeys] = useState([]);
    // 用于判断学生是否选中
    const [selectKeyMap, setSelectKeyMap] = useState({});
    const [pageFrom, setPageFrom] = useState('');
    // 所有年级和班级
    const [gradeClass, setGradeClass] = useState([])
    // 当前年级班下的所有学生
    const [students, setStudents] = useState([])
    useEffect(() => {
        if (route.params.from) {
            setPageFrom(route.params.from)
        }
    }, []);
    useEffect(() => {
        if (route.params.from) {
            setPageFrom(route.params.from)
        }
        console.log('路由传参接收选中学生---：', route.params.data)
        if (route.params.data) { setSelectKeys(route.params.data); }
    }, [route.params]);
    // 单个学生选中/清除时，数据更改
    const onKeysCheck = (item) => {
        var obj = { ...selectKeyMap }
        obj[item.id] = !obj[item.id]
        setSelectKeyMap(obj)
        setSelectKeys((old) => {
            if (obj[item.id]) {
                // old.push(item);//push触发不了数据改变
                old = [...old, item]
                console.log('选中触发了。。。。。。。')
            } else {
                console.log('取消选中触发了。。。。。。。')
                let isPresent = old.some(it => it.id === item.id);
                if (isPresent) {
                    let newList = old.filter(obj => obj.id != item.id);
                    return newList;
                }
            }
            return old;
        })
    };
    // 获取所有年级和班级   
    useEffect(() => {
        apiGet(Api.edu.allGradeClass).then(res => {
            if (res.data.success) {
                // console.log('获取所有年级和班级:', JSON.stringify(res.data.data))
                setGradeClass(res.data.data);
                setCurrentTab(res.data.data[0]);
            }
        })
    }, []);
    // 切换年级班，获取年级班下所有学生
    useEffect(() => {
        let gradeId = currentTab.gradeId
        let classId = currentTab.classId
        apiGet(Api.edu.allStudentsByClass + "classId=" + classId + "&gradeId=" + gradeId).then(res => {
            if (res.data.success) {
                console.log('对应年班级下的学生：', res.data.data)
                setStudents(res.data.data)
            }

        })
    }, [currentTab]);
    // 学生改变时，全选、单个学生选中状态修改
    useEffect(() => {
        console.log(students.length, selectKeys.length)
        if (students.length > 0 && selectKeys.length > 0) {
            // 判断selectKeys是否包含当前所有的学生students
            const isAll = students.every(obj2 => {
                const found = selectKeys.find(obj1 => {
                    // 比较两个对象的所有属性和值是否都相等  
                    return Object.keys(obj2).every(key => obj1[key] === obj2[key]);
                });
                return found !== undefined; // 如果找到了匹配的对象，返回 true，否则返回 false  
            });
            setAllCheck(isAll)
            showSlectStudentKey()
            console.log('学生数据改变，学生数量：', students.length)
            console.log('学生数据改变，所有选中学生数量：', selectKeys)
            console.log('学生数据改变，是否全选学生：', isAll)
        } else {
            setAllCheck(false)
        }
    }, [students]);
    // 选中单个学生时，判断“全选状态”
    useEffect(() => {
        // 监听当前学生变化，判断是否全选状态
        console.log(students)
        if (students.length > 0 && selectKeys.length > 0) {
            console.log('selectKeys改变了：')
            // 判断selectKeys是否包含当前所有的学生students
            const isAll = students.every(obj2 => {
                // 在 array1 中查找具有相同属性和值的对象  
                const found = selectKeys.find(obj1 => {
                    // 比较两个对象的所有属性和值是否都相等  
                    return Object.keys(obj2).every(key => obj1[key] === obj2[key]);
                });
                return found !== undefined; // 如果找到了匹配的对象，返回 true，否则返回 false  
            });
            setAllCheck(isAll)
            console.log('isAll变化了：', isAll)
            // console.log('selectKeys变化了：-----',selectKeys)
        }
    }, [selectKeys])
    // 切换班级时，回显当前班级学生的选中状态
    const showSlectStudentKey = () => {
        if (students.length > 0) {
            console.log('监听学生变化：')
            // 监听到学生变化，筛选出selectKeys已选中的学生添加“选中”效果
            var keyMaps = {}
            students.forEach(item => {
                let isPresent = selectKeys.some(it1 => it1.id == item.id);
                if (isPresent) {
                    keyMaps[item.id] = true;
                } else {
                    keyMaps[item.id] = false;
                }
            })
            setSelectKeyMap({ ...keyMaps });
        }
    }
    // 全选/取消全选时,学生选中状态处理
    const initALLKeys = (status, isInit) => {
        var keyMaps = {}
        students.forEach(item => {
            // let isPresent = route.params.data.some(it1 => it1.id == item.id);
            // if (isPresent) {
            //     keyMaps[item.id] = isInit ? true : status;
            // } else {
            keyMaps[item.id] = status;
            // }
        })
        console.log('keyMaps', keyMaps)
        setSelectKeyMap({ ...keyMaps });
    };

    // 合并去重函数  
    const mergeAndUniqueById = (array1, array2) => {
        // 创建一个Set来存储已经见过的id  
        let ids = new Set();
        // 创建一个新数组来存储合并后的结果  
        let mergedArray = [];

        // 合并两个数组并去重  
        [...array1, ...array2].forEach(obj => {
            // 如果对象的id不在Set中，则添加到结果数组和Set中  
            if (!ids.has(obj.id)) {
                mergedArray.push(obj);
                ids.add(obj.id);
            }
        });

        return mergedArray;
    }
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }} >
            <View style={styles.titleContainer}>
                <Text style={{ fontSize: 16 }}>全选（{currentTab.grade}{currentTab.class}）</Text>
                <TouchableOpacity onPress={() => {
                    if (students.length > 0) {
                        setAllCheck((old) => !old)
                        if (!allCheck) {
                            console.log('全选----')
                            // ---------------------------
                            setSelectKeys((old) => {
                                // 根据id去重 
                                let mergedUniqueArray = mergeAndUniqueById(old,students)
                                return [...mergedUniqueArray]
                                // const uniqueArray = [...new Set([...old, ...students])]
                                // console.log('uniqueArray---------', uniqueArray)
                                // return [...uniqueArray];
                            })
                            initALLKeys(true, false);
                        } else {
                            console.log('取消全选了----')
                            // ----------------------
                            // 从selectKeys中筛选出当前选中的学生，移除
                            let newSelectKeys = []
                            newSelectKeys = selectKeys.filter(keyItem => {
                                return !students.some(stuItem => keyItem.id === stuItem.id)
                            })
                            console.log('newSelectKeys:', newSelectKeys)
                            setSelectKeys(newSelectKeys)
                            initALLKeys(false, false)
                        }
                    }
                }}>
                    <StudentsCheckbox label="" isChecked={allCheck} isSurname={false} />
                </TouchableOpacity>
            </View>

            <View style={styles.container}>
                <ScrollView style={{ backgroundColor: 'white', flex: 1 }}>
                    {
                        gradeClass.map((item) => {
                            return <View key={item.classId} style={{}}>
                                <TouchableOpacity onPress={() => { setCurrentTab(item) }}>
                                    <View style={styles.gradeNameContaner}>
                                        <View style={{ backgroundColor: currentTab.classId == item.classId ? '#007EFF' : 'white', width: 5, marginVertical: 10, marginLeft: 3, marginRight: 8 }} />
                                        <Text style={[styles.gradeName, { color: currentTab.classId == item.classId ? '#007EFF' : '#000' }]}>{item.grade}{item.class}</Text>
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
                            students.map((item) => {
                                return <View key={item.id} style={styles.classContainer}>
                                    <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-start' }}>
                                        <Text style={[styles.className, { color: selectKeyMap[item.id] ? '#007EFF' : '#000' }]}>{item.name}</Text>
                                        <Text style={[{ paddingHorizontal: 5, color: selectKeyMap[item.id] ? '#007EFF' : '#666' }]}>{item.code}</Text>
                                    </View>

                                    <TouchableOpacity onPress={() => {
                                        onKeysCheck(item)
                                    }}>
                                        <StudentsCheckbox label="" isChecked={selectKeyMap[item.id]} isSurname={false} />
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

                        navigation.navigate('CourseServicePublish', {
                            to: pageFrom,
                            from: 'CourseServicePublish',//从哪里来
                            data: {
                                studentList: selectKeys
                            }
                        });

                    }}></Button>
                </View>

            </View>

        </SafeAreaView>
    )
}

export default StudentSelecter

const styles = StyleSheet.create({
    className: {
        fontSize: 16,
        paddingLeft: 20,

    },
    classContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // marginRight: 14, 
    },
    gradeNameContaner: {
        flexDirection: 'row',
        flexWrap: 'wrap'
    },
    gradeName: {
        fontSize: 16,
        paddingHorizontal: 0,
        paddingVertical: 15,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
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
        paddingVertical: 15,
        paddingLeft: 15,
        paddingRight: 0
    }
})
