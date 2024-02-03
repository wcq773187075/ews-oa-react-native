// 代办事项-列表
import React, { useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import RNPickerSelect from 'react-native-picker-select';
import BottomLine from '../../../component/BottomLine';
import Surname from '../../../component/Surname';
import SpliteLine from '../../../component/SpliteLine';



const DATA = [
    {
        date: '2024-01-12',
        list: [
            {
                id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
                title: '关于参加学校党支部',
                port: '党建办公室二楼党建办公室二楼党建办公室二楼党建办公室二楼',
                time: '10:00',
            },
            {
                id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
                title: '关于参加学校党支部“爱读书读好书”活动关于参加学校党支部“爱读书读好书”活动',
                port: '党建办公室二楼党建办公室二楼党建办公室二楼党建办公室二楼',
                time: '10:00',
            },

        ]
    },
    {
        date: '2024-01-12',
        list: [
            {
                id: '58694a0f-3da1-471f-bd96-145571e29d72',
                title: '关于参加学校党支部“爱读书读好书”活动关于参加学校党支部“爱读书读好书”活动',
                port: '党建办公室二楼党建办公室二楼党建办公室二楼党建办公室二楼',
                time: '10:00',
            },
            {
                id: '58694a0f-3da1-471f-bd96-145571e29d73',
                title: '关于参加学校党支部“爱读书读好书”活动关于参加学校党支部“爱读书读好书”活动',
                port: '党建办公室二楼党建办公室二楼党建办公室二楼党建办公室二楼',
                time: '10:00',
            },

        ]
    },
    {
        date: '2024-01-12',
        list: [
            {
                id: '58694a0f-3da1-471f-bd96-145571e29d74',
                title: '关于参加学校党支部“爱读书读好书”活动关于参加学校党支部“爱读书读好书”活动',
                port: '党建办公室二楼党建办公室二楼党建办公室二楼党建办公室二楼',
                time: '10:00',
            },
            {
                id: '58694a0f-3da1-471f-bd96-145571e29d75',
                title: '关于参加学校党支部“爱读书读好书”活动关于参加学校党支部“爱读书读好书”活动',
                port: '党建办公室二楼党建办公室二楼党建办公室二楼党建办公室二楼',
                time: '10:00',
            },

        ]
    },
];

const auditStatus = [
    { label: '待审批', value: '待审批' },
    { label: '已通过', value: '已通过' },
    { label: '已拒绝', value: '已拒绝' },
];
const emergency = [
    { label: '紧急', value: '紧急' },
    { label: '一般', value: '一般' },
];
const eventType = [
    { label: '学习强国', value: '学习强国' },
];
const submitTime = [
    { label: '全部', value: '全部' },
    { label: '近七日', value: '近七日' },
    { label: '近30天', value: '近30天' },
];
const Item = ({ title }) => {

    return (
        <View style={styles.item} >
            <View style={styles.titleBox}>
                <Surname name={'张三丰'} type={'last'}></Surname>
                <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
                <Text>{title.time}</Text>
            </View>
            <View style={styles.view}>                
                <View style={styles.content}>
                    <Text numberOfLines={1} ellipsizeMode='tail'> 今日工作总结：{title.port}</Text>
                </View>
                <View style={styles.content}>
                    <Text numberOfLines={1} ellipsizeMode='tail'> 明日工作总结：{title.port}</Text>
                </View>

            </View>
        </View>
    );
}

const PickerItem = (list) => {
    const placeholder = {
        label: list.title,
        value: null,
        color: '#9EA0A4',
    };
    return (
        <View style={styles.pick}>
            <RNPickerSelect placeholder={placeholder}
                onValueChange={(value) => console.log(value)}
                useNativeAndroidPickerStyle={false}
                items={list.name}
                doneText="确认"
            />
        </View>
    )
}
const ReceiveReport = ({ route, navigation }) => {
    // console.log(route)
    if (route.params) {
        const { inputStr } = route.params;
        console.log({ inputStr })
    }
    // useEffect(() => {
    //   navigation.addListener('tabPress', (e) => {

    //     console.log('监听tabs:',e);
    //     // 禁止默认行为
    //     // e.preventDefault();
    //   });
    // });


    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false)
    const [hasMoreData, setHasMoreData] = useState(true)

    const [pagenation, setPagenation] = useState({
        current: 1,
        pageSize: 5,
        total: 100,
    });

    const getData = () => {

    };

    const renderItem = ({ item }) => (
        <View>
            <Text style={styles.dateTitle}>{item.date}</Text>
            {
                item.list ? item.list.map((item, index) => {
                    return <TouchableOpacity onPress={() => { navigation.navigate('ReportDetail', { id: item.id }) }} key={item.id}>
                        <Item title={item} />
                        <SpliteLine color='#eee'></SpliteLine>
                    </TouchableOpacity>
                }) : ''
            }
        </View>
    );
    const loadData = () => {
        Alert.alert("aaaaaaaaa")
        setLoading(true);
        setLoading(false)
    };
    const toSearch = (keyword) => {
        Alert.alert(keyword);
    };
    const renderLoadMoreView = () => {
        return (
            <View>
                {/* 加载更多 */}
                <View style={[{ alignItems: 'center' }, { display: hasMoreData && loadingMore ? 'flex' : 'none' }]} >
                    <ActivityIndicator
                        style={styles.indicator}
                        size={"small"}
                        color={"#999"}
                        animating={true}
                    />
                    <Text>加载更多...</Text>
                </View>
                {/* 没有更多了 */}
                <BottomLine hasMoreData={hasMoreData} />

            </View>
        )

    };

    const loadMoreData = () => {

        if (hasMoreData) {
            setLoadingMore(true)
            //模拟网络请求
            // Alert.alert("加载更多");
            setTimeout(() => {
                console.log(11111111111111111)
                setLoadingMore(false)
                setHasMoreData(false)
            }, 5000)
        }


    }
    const [selectedLanguage, setSelectedLanguage] = useState();
    return (
        <View>
        <View style={[styles.pickers,Platform.OS=='ios'&&{paddingVertical:15}]}>
                <PickerItem name={auditStatus} title='汇报模板'></PickerItem>
                <PickerItem name={emergency} title='汇报形式'></PickerItem>
                <PickerItem name={eventType} title='汇报人'></PickerItem>
                <PickerItem name={submitTime} title='汇报日期'></PickerItem>
            </View>

            <FlatList
                style={styles.flatListBox}
                data={DATA}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => {
                    return <View style={styles.separator}></View>
                }}
                //下拉刷新
                // refreshing={loading}
                // onRefresh={() => {
                //   loadData();
                // }}
                //上拉加载
                ListFooterComponent={() => renderLoadMoreView()}
                onEndReached={() => loadMoreData()}
            />

        </View>
    )
}


export default ReceiveReport;


const styles = StyleSheet.create({
    flatListBox: {
        height: Dimensions.get('window').height - 240
    },
    item: {
        backgroundColor: 'white',
        padding: 20,
    },
    titleBox: {
        display: 'flex',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        marginLeft: 10,
        height: 30,
        lineHeight: 30,
        display: 'flex',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 16,
        color: '#101010'
    },
    time: {
        // width: 138,
        height: 19,
        fontSize: 14,
        // borderRadius: 12,
        // display: 'flex',
        // justifyContent: 'center',
        // alignItems: 'center',
        // textAlign: 'center'
    },
    view: {
        marginTop: 15,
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
    urgency: {

    },
    priority: {

    },


    separator: {
        borderBottomWidth: 1,
        borderBottomColor: '#EAEAEA'
    },
    pick: {
        width: Dimensions.get('window').width / 4,
        fontSize: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    pickers: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'white',
        marginBottom: 5,
    },
    word: {
        fontSize: 14,
        color: '#7B7B7B'
    },
    dateTitle:{
        height:37,
        lineHeight:37,
        display:'flex',
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        paddingLeft:25
    }
});


