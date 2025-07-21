import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import MyListView from '../../../component/formDesigner/components/MyListView';
import SearchInput from '../../../component/SearchInput';
import Api from '../../../../request/api/Api';
import Surname from '../../../component/Surname';

const GroupList = ({ navigation, route }) => {
    useEffect(() => {

    }, []);

    const Item = ({ it }) => {
        console.log('-----------------------------', it)
        return (
            <View><View style={{ padding: 15, backgroundColor: 'white', flexDirection: "row" }}>

                <Surname name={'群'} avatarUrl={it.avatar} type='first' width={45} height={45} fontSize={18} backgroundColor={'#17CA6B'}></Surname>

                <View style={{ marginLeft: 10, justifyContent: 'center', flex: 1 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 16, maxWidth: 200, color: '#101010' }} numberOfLines={1} >{it.groupName}</Text>

                        {/* {it.latestMessageSendDate && <Text style={{ color: '#CDCDCD' }}>{format(it.latestMessageSendDate, 'MM/dd HH:mm')}</Text>} */}
                    </View>

                </View>

            </View>
                <View style={styles.separator}></View>
            </View>
        );
    }
    const toSearch = (queryTitle) => {
        let prevItems = param.query.map(item => {
            return { ...item, value: queryTitle }
        }
        )
        setParam({ ...param, query: prevItems }
        )
    }


    const [param, setParam] = useState({
        page: 1,
        size: 10,
        query: [{
            "operator": "LIKE",
            "fieldName": "group.groupName",
            "value": ''
        }],
        sorters: [
            {
                "property": "created",
                "direction": "DESC"
            }
        ],
    })
    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => {
            navigation.navigate(route.params.from, {
                ...route.params,
                to: route.params.from,
                from: 'GroupList',//从哪里来
                data:item.id,
            });
        }} >
            <Item it={item} />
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
                requsetUrl={Api.chat.groupList}
            >
            </MyListView>
            {/* <View style={styles.btn_container}>
                <TouchableOpacity style={styles.button} onPress={() => { props.toSubmit() }}>
                    <Text style={styles.buttonText}>确定</Text>
                </TouchableOpacity>
            </View> */}

        </SafeAreaView>
    )
}

export default GroupList

const styles = StyleSheet.create({
    flatListBox: {
        paddingBottom: 30
    },
    separator: {
        height: 1,
        marginHorizontal: 20,
        backgroundColor: '#EAEAEA'
    },
    button: {
        backgroundColor: '#007eff',
        paddingVertical: 13,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center'
    },
    btn_container: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: 'white',
    },
    radioNoActive: {
        width: 24,
        height: 24,
        borderWidth: 1,
        borderColor: '#BBBBBB',
        borderRadius: 12,
        marginRight: 10,
    },
    radioOnActive: {
        width: 24,
        height: 24,
        borderColor: '#BBBBBB',
        borderRadius: 12,
        marginRight: 10,
        backgroundColor: '#287eee',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
})