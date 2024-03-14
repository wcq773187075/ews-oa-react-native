import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import SearchInput from '../component/SearchInput'
import MyListView from '../component/MyListView'
import Api from '../../request/api/Api'
import { SafeAreaView } from 'react-native-safe-area-context'
import { format } from 'date-fns'

const TrainingReport = ({navigation}) => {
    const [param, setParam] = useState({
        page: 1,
        size: 10,
        query: [{
            "operator": "LIKE",
            "fieldName": "title",
            "value": ''
        }],
        sorters: [
            {
                "property": "created",
                "direction": "DESC"
            }
        ],
    })
    const toSearch = (queryTitle) => {
        console.log('传入参数：', queryTitle)
        console.log('传入参数：', param.query)
        let prevItems = param.query.map(item => {
            return { ...item, value: queryTitle }
        }
        )
        console.log(prevItems)
        setParam({ ...param, query: prevItems }
        )
    }
    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => {
            navigation.navigate('TrainingReportDetail', {
                item: item,
            })
        }} >
            <View style={{backgroundColor:'white',padding:20}}>
                <Text style={{fontSize:16,color:"#000"}}>{item.title}</Text>
                <Text style={{color:'#7b7b7b',marginTop:10,fontSize:14}}>{format(item.created,'yyyy-MM-dd HH:mm')}</Text>
            </View>
        </TouchableOpacity>

    );

    return (
        <SafeAreaView edges={['bottom']}>
            <SearchInput onChangeText={(inputValue) => {toSearch(inputValue) }}></SearchInput>
            <MyListView
                style={styles.flatListBox}
                separatorStyle={styles.separator}
                renderItem={renderItem}
                setParam={setParam}
                param={param}
                requsetUrl={Api.teacher.trainingReport}
            >
            </MyListView>
        </SafeAreaView>
    )
}

export default TrainingReport

const styles = StyleSheet.create({
    flatListBox: {
        // marginTop:10,
        marginBottom: 80
    },
    separator: {
        marginLeft: 20,
        marginRight: 20,
        height:1
    },
})