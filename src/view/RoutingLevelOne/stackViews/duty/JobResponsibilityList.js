import React, { useState, useEffect } from 'react'
import { Dimensions, View, FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';

import MyListView from '../../../component/MyListView';
import SearchInput from '../../../component/SearchInput';
import Api from '../../../../request/api/Api';
import { SafeAreaView } from 'react-native-safe-area-context';
import Storage from '../../../../Storage';
import { useFocusEffect } from '@react-navigation/native';


const JobResponsibilityList = ({ route, navigation }) => {
    const [userId, setUserId] = useState('')
    const getUser = async () => {
        let userInfo = await Storage.get('userInfo');
        console.log('userInfo---', userInfo.id)
        setUserId(userInfo.id)
    }

    useFocusEffect(
        React.useCallback(() => {
            Storage.get('userInfo').then(userInfo => {
                console.log('userInfo---', userInfo.id)
                setUserId(userInfo.id)
                let prevItems = param.query.map((item, index) => {
                    if (index == 0) {
                        item.value = userInfo.id
                    }
                    return { ...item }
                }
                )
                // console.log(prevItems)
                setParam({ ...param, query: prevItems })
                console.log({ ...param, query: prevItems })
            })
            // 返回一个清理函数，这里不需要所以返回空函数
            return () => { };
        }, [])
    )

    const Item = ({ title }) => {
        return (
            <View style={styles.item}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', overflow: 'hidden' }}>
                    <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.dutyModalTitle}</Text>
                </View>
                <View style={styles.view}>
                    <Text style={styles.word}>发布：{title.publishPerson}  {title.created}</Text>
                    {title.status=="已签字" ? <Text style={styles.sign}>已签字</Text> : <Text style={styles.noSign}>待签字</Text>}
                </View>
            </View>
        );
    }
    const toSearch = async (queryTitle) => {
        console.log('传入参数：', queryTitle)
        console.log('传入参数：', param.query)

        let prevItems = param.query.map((item, index) => {
            if (index == 1) {
                item.value = queryTitle
            }
            return { ...item }
        }
        )
        // console.log(prevItems)
        setParam({ ...param, query: prevItems })
        console.log({ ...param, query: prevItems })
    }


    const [param, setParam] = useState({
        page: 1,
        size: 10,
        query: [{
            "fieldName": "userId",
            "operator": "EQ",
            "value": userId
        },
        {
            "operator": "LIKE",
            "fieldName": "dutyModalTitle",
            "value": ''
        }],
        sorters: [
            {
                "property": "created",
                "direction": "DESC"
            },
            {
                "property": "status",
                "direction": "DESC"
            }
        ],
    })
    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => {
            navigation.navigate('JobResponsibilityDetail', {
                id: item.id,
            })
        }} >
            <Item title={item} />
        </TouchableOpacity>

    );
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <SearchInput onSubmitEditing={() => {
                // toSearch();
            }}
                // setQuery({...query,value:inputValue})
                onChangeText={(inputValue) => { console.log(inputValue); toSearch(inputValue) }}></SearchInput>

            <MyListView
                style={styles.flatListBox}
                separatorStyle={styles.separator}
                renderItem={renderItem}
                setParam={setParam}
                param={param}
                requsetUrl={Api.duty.jobDutyList}
            >
            </MyListView>
        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
    search: {
        backgroundColor: 'white',
        marginBottom: 5,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    input: {
        height: 45,
        borderColor: '#F0F0F0',
        borderWidth: 2,
        padding: 5,
        margin: 16,
        fontSize: 16,
        flex: 1,
    },
    flatListBox: {
        flex: 1,
        marginBottom: 10
    },
    item: {
        backgroundColor: 'white',
        padding: 20,
        minHeight: 90
    },
    title: {
        flex: 1,
        fontSize: 16,
        color: '#101010'
    },
    view: {
        marginTop: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap'
    },
    word: {
        color: '#7B7B7B',
        fontSize: 14
    },
    content: {
        marginTop: 8,
        fontSize: 15,
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    state: {
        textAlign: 'right',
        color: 'red'
    },
    icon: {
        padding: 10,
        marginLeft: 100
    },
    input: {
        height: 45,
        borderColor: '#F0F0F0',
        borderWidth: 2,
        padding: 5,
        margin: 16,
        fontSize: 16,
        flex: 1
    },
    separator: {
        marginLeft: 20,
        height: 1,
        marginRight: 20
    },
    search: {
        backgroundColor: 'white',
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',

    },
    sign: {
        color: "#007CF6"
    },
    noSign: {
        color: "#FF9900"
    }
});
export default JobResponsibilityList;
