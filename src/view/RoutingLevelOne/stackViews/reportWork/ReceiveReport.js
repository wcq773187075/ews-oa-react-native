// 代办事项-列表
import React, { useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import RNPickerSelect from 'react-native-picker-select';
import BottomLine from '../../../component/BottomLine';
import Surname from '../../../component/Surname';
import SpliteLine from '../../../component/SpliteLine';
import Api from '../../../../request/api/Api';
import { apiPost, apiGet } from '../../../../request/http';
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict';
import { useFocusEffect } from '@react-navigation/native';
import PickerItem from '../../../component/PickerItem';


const Item = ({ title }) => {
    // 工作模板类型（今日/明日、本周/下周、本月/下月）
    let nowTemplateName = ''
    let nextTemplateName = ''
    if (title.reportTemplate === '0') {
        nowTemplateName = '今日'
        nextTemplateName = '明日'
    } else if (title.reportTemplate === '1') {
        nowTemplateName = '本周'
        nextTemplateName = '下周'
    } else if (title.reportTemplate === '2') {
        nowTemplateName = '本月'
        nextTemplateName = '下月'
    }
    return (
        <View style={styles.item} >
            <View style={styles.titleBox}>
                <Surname name={title.reporterName} type={'last'}></Surname>
                <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.reporterName}的{title.reportTemplate === '0' ? '个人' : '部门'}汇报</Text>
                <Text>{title.created}</Text>
            </View>
            <View style={styles.view}>
                <View style={styles.content}>
                    <Text numberOfLines={1} ellipsizeMode='tail'> {nowTemplateName}工作总结：{
                        title.workSummary ? title.workSummary : '--'
                    }</Text>
                </View>
                <View style={styles.content}>
                    <Text numberOfLines={1} ellipsizeMode='tail'> {nextTemplateName}工作总结：{
                        title.workPlan ? title.workPlan : '--'
                    }</Text>
                </View>

            </View>
        </View>
    );
}

const ReceiveReport = ({ route, navigation }) => {
    const [loadingMore, setLoadingMore] = useState(false)
    const [hasMoreData, setHasMoreData] = useState(true)
    const [listData, setListData] = useState([])
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1)
    const [dictList, setDictList] = useState([]);
    // 查询条件传值
    const [reportTemplate, setReportTemplate] = useState(null)
    const [reportWay, setReportWay] = useState(null)
    // 获取字典
    const getDict = async () => {
        const dicts = await getDictValueList(["reportWay", "reportTemplate"])
        setDictList(dicts);
    }
    useEffect(() => {
        getDict()
    }, [])
    // 获取列表数据
    const [param, setParam] = useState({
        page: page,
        size: 10,
        query: [

        ]
    })

    const fetchData = (isFirst) => {
        console.log('查询条件:', JSON.stringify(param))
        if (isFirst && param.page != 1) {
            return;
        }
        apiPost(Api.report.reportReceive, param).then((res) => {
            if (res.data.success) {
                if (!isFirst) {
                    const finalData = listData.concat(res.data.data.result)
                    setListData((old) => {
                        return finalData;
                    });
                } else {
                    setListData((old) => {
                        return res.data.data.result;
                    });
                }
                console.log('结果：', res.data.data.result)
            } else {
                Alert.alert('提示', '信息获取异常', [
                    {
                        text: '确定',
                        onPress: () => { },
                        style: 'default',
                    },
                ]);
            }
        })
    }

    // useFocusEffect(
    //     React.useCallback(() => {
    //         // setPage(1);
    //         getDict();
    //         console.log('-----')
    //         fetchData(true);
    //         // 返回一个清理函数，这里不需要所以返回空函数
    //         return () => { };
    //     }, []), // 依赖项数组为空，表示只在聚焦时执行一次
    // );

    const loadData = () => {
        setLoading(true);
        setPage((old) => {
            return 1;
        });
        setParam((old) => {
            old.page = 1;
            return old;
        })
        console.log("=====load====");
        fetchData(true);
        setLoading(false)
        setHasMoreData(true)
    }
    const toSearch = () => {
        setParam((old) => {
            old.query = []
            old.query.push(
                {
                    "operator": "LIKE",
                    "fieldName": "reportTemplate",
                    "value": reportTemplate
                },
                {
                    "operator": "EQ",
                    "fieldName": "reportWay",
                    "value": reportWay
                }
            )
            old.page = 1;
            return old;
        })
        fetchData(true);
    };

    const renderItem = ({ item }) => (
        <View style={{ marginBottom: 10 }}>
            {/* <Text>{JSON.stringify(item)}</Text> */}
            {/* <Text style={styles.dateTitle}>{item.date}</Text> */}
            <TouchableOpacity onPress={() => { navigation.navigate('ReportDetail', { id: item.id }) }} key={item.id}>
                <Item title={item} />
                {/* <SpliteLine color='#eee'></SpliteLine> */}
            </TouchableOpacity>
        </View>
    );

    const renderLoadMoreView = () => {
        return <View>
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
    };

    const loadMoreData = () => {
        if (hasMoreData) {
            setLoadingMore(true)
            param.page = page + 1;
            console.log("=====");
            fetchData(false);
            setLoadingMore(false)
            setHasMoreData(false)
        }
    }

    useEffect(() => {
        toSearch()
    }, [reportTemplate])
    useEffect(() => {
        toSearch()
    }, [reportWay])
    return (
        <View>
            <View style={[styles.pickers, Platform.OS == 'ios' && { paddingVertical: 15 }]}>
                <PickerItem list={dictWithLabel(dictList['reportTemplate'])} label='汇报模板' placeholder='汇报模板' fontSize={14} onChangeText={text => {
                    setReportTemplate(text);
                }}></PickerItem>
                <PickerItem list={dictWithLabel(dictList['reportWay'])} label='汇报形式' placeholder='汇报形式' fontSize={14} onChangeText={text => {
                    setReportWay(text);
                }}></PickerItem>
            </View>

            <FlatList
                style={styles.flatListBox}
                data={listData}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => {
                    return <View style={{ backgroundColor: 'white' }}><SpliteLine style={styles.separator}></SpliteLine></View>
                }}
                下拉刷新
                refreshing={loading}
                onRefresh={() => {
                    loadData();
                }}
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
        // height: Dimensions.get('window').height - 240,
        marginBottom: 100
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
    dateTitle: {
        height: 37,
        lineHeight: 37,
        display: 'flex',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 25
    }
});


