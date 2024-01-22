// 延时服务
import { StyleSheet, ScrollView, Text, View, TextInput, FlatList, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import BottomLine from '../../../component/BottomLine';

export default function DelayService({ route, navigation }) {
    const [data, setData] = useState([
        {
            id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
            title: '关于参加学校党支部“爱读书读好书”活动关于参加学校党支部“爱读书读好书”活动',
            port: '党建办公室二楼党建办公室二楼党建办公室二楼党建办公室二楼',
            startTime: '2023-12-01 10:00',
            endTime: '2023-12-01 12:00',
            duration: '40分钟'
        },
        {
            id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
            title: '关于参加学校党支部“爱读书读好书”活动',
            port: '党建办公室二楼',
            time: '2023-12-01 10:00',
            startTime: '2023-12-01 10:00',
            endTime: '2023-12-01 12:00',
            duration: '40分钟'
        },
        {
            id: '58694a0f-3da1-471f-bd96-145571e29d72',
            title: '关于参加学校党支部“爱读书读好书”活动',
            port: '党建办公室二楼',
            startTime: '2023-12-01 10:00',
            endTime: '2023-12-01 12:00',
            duration: '40分钟'
        },
        {
            id: '58694a0f-3da1-471f-bd96-145571e29d73',
            title: '关于参加学校党支部“爱读书读好书”活动',
            port: '党建办公室二楼',
            startTime: '2023-12-01 10:00',
            endTime: '2023-12-01 12:00',
            duration: '40分钟'
        },
        {
            id: '58694a0f-3da1-471f-bd96-145571e29d74',
            title: '关于参加学校党支部“爱读书读好书”活动',
            port: '党建办公室二楼',
            startTime: '2023-12-01 10:00',
            endTime: '2023-12-01 12:00',
            duration: '40分钟'
        },
        {
            id: '58694a0f-3da1-471f-bd96-145571e29d75',
            title: '关于参加学校党支部“爱读书读好书”活动',
            port: '党建办公室二楼',
            startTime: '2023-12-01 10:00',
            endTime: '2023-12-01 12:00',
            duration: '40分钟'
        }
    ])
    const Item = ({ title }) => {

        let degreeColor = 'rgba(255,126,0,1)'

        return (
            <View style={styles.item} >
                <View style={styles.titleBox}>
                    <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
                    <Text style={[{ color: degreeColor }, styles.degree]} > {title.duration}  </Text>
                </View>
                <View style={styles.view}>
                    <Text numberOfLines={1} ellipsizeMode='tail'>{title.port}</Text>
                    <View style={styles.content}>
                        <Text>开始时间：{title.startTime}</Text>
                    </View>
                    <View style={styles.content}>
                        <Text style={{ fontSize: 14 }}>结束时间：{title.endTime}</Text>
                    </View>
                </View>

            </View>
        );
    }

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
        <TouchableOpacity onPress={() => { navigation.navigate('CourseServiceDetails', { id: item.id }) }} >
            <Item title={item} />
        </TouchableOpacity>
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
    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <View style={styles.searchBox}>
                <TextInput placeholder='搜索'
                    style={styles.input}
                    autoFocus={false}
                    clearButtonMode='while-editing'
                    returnKeyType='search'
                    placeholderTextColor="#999999"
                    underlineColorAndroid='transparent'// 下划线透明
                    onSubmitEditing={() => {
                        toNavSearch();
                    }}
                    onChangeText={(inputStr) => { toNavSearch(inputStr) }}
                />
            </View>
            <FlatList
                style={styles.flatListBox}
                data={data}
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
        </SafeAreaView>


    )
}

const styles = StyleSheet.create({
    // 修改
    searchBox: {
        height: 56,
        backgroundColor: '#ffffff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginVertical: 10
    },
    input: {
        height: 36,
        borderColor: '#F0F0F0',
        borderWidth: 1,
        borderRadius: 4,
        paddingHorizontal: 10
    },
    // 下拉表
    flatListBox: {
        height: Dimensions.get('window').height - 270
    },
    item: {
        backgroundColor: 'white',
        padding: 20,
        minHeight: 120
    },
    titleBox: {
        display: 'flex',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    title: {
        flex: 1,
        fontSize: 16,
        color: '#101010'
    },
    degree: {
        width: 38,
        height: 19,
        fontSize: 12,
        borderRadius: 12,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center'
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
        fontSize: 1
    },
    pickers: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        marginBottom: 5
    },
    word: {
        fontSize: 14,
        color: '#7B7B7B'
    }
});
