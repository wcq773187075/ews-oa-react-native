import React, { useState, useEffect } from 'react'
import { Dimensions, View, FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';

import MyListView from '../../../component/MyListView';
import SearchInput from '../../../component/SearchInput';
import Api from '../../../../request/api/Api';
import { SafeAreaView } from 'react-native-safe-area-context';

const JobResponsibilityList = ({ route, navigation }) => {

    const Item = ({ title }) => {
        return (
            <View style={styles.item}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start',overflow:'hidden' }}>
                    {/* {title.ifTop && <View style={{backgroundColor: "#bf030e", paddingHorizontal: 6, paddingVertical: 3, marginRight: 10, borderRadius: 3, overflow: 'hidden' }}>
                        <Text style={{ color: '#fff',fontStyle:'italic' }}>置顶</Text>
                    </View>} */}
                    <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
                </View>
                <View style={styles.view}>
                    <Text style={styles.word}>发布：{title.publishDept} {title.publishPerson}  {title.created}</Text>
                </View>
            </View>
        );
    }
    const toSearch = (queryTitle) => {
        console.log('传入参数：', queryTitle)
        console.log('传入参数：', param.query)
        let prevItems =param.query.map(item => {
                return { ...item, value: queryTitle }
            }
        )
        console.log(prevItems)
        setParam({...param,query:prevItems}
        )
    }


    const [param, setParam] = useState({
        page: 1,
        size: 10,
        query:[{
            "operator": "LIKE",
            "fieldName": "title",
            "value": ''
        }],
        sorters: [
            {
                "property": "ifTop",
                "direction": "DESC"
            },
            {
                "property": "created",
                "direction": "DESC"
            }
        ],
    })
    const renderItem = ({ item }) => (
        // <TouchableOpacity onPress={() => onItemPress(item)}>
        //   <Item title={item} />
        // </TouchableOpacity>

        <TouchableOpacity onPress={() => {
            navigation.navigate('NoticeDetail', {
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
                requsetUrl={Api.notice.noticeList}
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
        height: 90
    },
    title: {
        flex: 1,
        fontSize: 16,
        color: '#101010'
    },
    view: {
        marginTop: 15,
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
        height:1,
        marginRight: 20
    },
    search: {
        backgroundColor: 'white',
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',

    }
});
export default JobResponsibilityList;
