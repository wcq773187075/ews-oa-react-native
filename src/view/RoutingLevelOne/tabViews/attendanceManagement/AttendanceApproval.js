// 代办事项-列表
import React, { useContext, useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Api from '../../../../request/api/Api';
import BottomLine from '../../../component/BottomLine';
import PickerItem from '../../../component/PickerItem';
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict';
import { apiPost } from '../../../../request/http';
import NoData from '../../../component/NoData';


const AttendanceApproval = ({ route, navigation }) => {

    const Item = ({ title }) => {
        let degreeTip = ''
        let degreeColor = ''
        let degreeBgColor = ''
        let flowStatus = ''
        let flowStatusColor = ''
        degreeTip = getDictName(dictList['urgencyDegree'], title.urgencyDegree)
        if (title.urgencyDegree === '0') {
            degreeColor = ' rgba(255,32,32,1)'
            degreeBgColor = 'rgba(255,234,234,1)'
        } else if (title.degree === '1') {
            degreeColor = 'rgba(255,126,0,1)'
            degreeBgColor = 'rgba(255,244,224,1)'
        } else {
            degreeColor = '#48ADFD'
            degreeBgColor = '#E0E8FC'
        }

        flowStatus = getDictName(dictList['flowStatus'], title.instanceStatus)
        if (title.instanceStatus === '0') {
            // 已退回
            flowStatusColor = '#007FFF'
        } else if (title.instanceStatus === '1') {
            // 审批中
            flowStatusColor = '#FF7E00'
        } else if (title.instanceStatus === '2') {
            // 已完成
            flowStatusColor = '#08B023'
        } else if (title.instanceStatus === '3') {
            // 已取消
            flowStatusColor = '#666666'
        } else if (title.instanceStatus === '4') {
            // 已拒绝
            flowStatusColor = '#FF2525'
        } else {
            flowStatusColor = '#FF7E00'
        }
        return (
            <View style={styles.item} >
                <View style={styles.titleBox}>
                    <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.itemTitle}</Text>
                    {/* <Text style={[{ color: degreeColor, backgroundColor: degreeBgColor }, styles.degree]} > {degreeTip}  </Text> */}
                    <View style={[{ backgroundColor: degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15 }]}>
                        <Text style={[{ color: degreeColor, fontSize: 12, textAlign: 'center' }]} >{degreeTip}</Text>
                    </View>
                </View>
                <View style={styles.view}>
                    <Text numberOfLines={1} style={{ color: "#888" }} ellipsizeMode='tail'>事项类型：{getDictName(dictList['clockInType'], title.category)}</Text>

                    <View style={styles.content}>
                        {
                            applyType === '已处理' && <Text style={{ color: "#888" }}>办理时间：{title.handleTaskTime}</Text>
                        }
                        {
                            (applyType === '待处理' || applyType === '抄送我') && <Text style={{ color: "#888" }}>申请时间：{title.created}</Text>
                        }
                        <Text style={{ color: flowStatusColor, fontSize: 14 }}>{flowStatus}</Text>
                    </View>
                </View>

            </View>
        );
    }

    const [dictList, setDictList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false)
    const [hasMoreData, setHasMoreData] = useState(true)
    const [resultData, setResultData] = useState([])
    const [inputValue, setInputValue] = useState('')
    const [page, setPage] = useState(1)
    let tabType = ''
    const [example, setExample] = useState({
        instanceStatus: '',//审批状态
        category: 'qjsq',//事项类型
        urgencyDegree: '',//紧急程度
    })
    useEffect(() => {
        console.log('example参数变化', example)
        toSearch()
    }, [example])
    const [query, setQuery] = useState([{
        fieldName: 'category',
        operator: 'IN',
        value: 'qjsq,xiaojiasq,bksq,jbsq,ccsq,wcsq'
    }])
    const [param, setParam] = useState({
        page: page,
        size: 10,
        query: query,
        sorters: [
            {
                property: 'urgencyDegree',
                direction: 'DESC'
            }
        ],
        example: example
    })

    const { inputStr } = useContext(route.params.SearchContext);
    useEffect(() => {
        console.log(11111, route.params);
        if (route.params) {
            // const inputStr  = route.params.inputStr;
            console.log('子页面收到的：', inputStr)
            toSearch()
        }
    }, [inputStr])
    const [applyType, setApplyType] = useState()
    const listRequest = (type) => {
        console.log('接收到的类型参数：', route.params.title)
        let tabType = route.params.title
        let url = '';
        if (tabType == '待处理') {
            url = Api.todo.list;
            setApplyType('待处理')
        } else if (tabType == '已处理') {
            url = Api.todo.listComplete;
            setApplyType('已处理')
        } else if (tabType == '抄送我') {
            url = Api.todo.listCopy;
            setApplyType('抄送我')
        }
        console.log('url:', url)
        console.log('上拉params条件:', param)
        apiPost(url, param).then((res) => {
            if (res.data.success) {
                if (type) {
                    const finalData = resultData.concat(res.data.data.result)
                    if (finalData.length < 10) setHasMoreData(false)
                    setResultData((old) => { return finalData; });
                } else {
                    if (res.data.data.total > 10) { setHasMoreData(true) } else { setHasMoreData(false) }
                    setResultData((old) => { return res.data.data.result; });
                }
            } else {
                Alert.alert("信息获取异常")
            }
            // console.log('查询参数：example', example)
            // console.log('查询参数：param', param)
        })
    }

    const getDict = async () => {

        const dicts = await getDictValueList(["clockInType", "urgencyDegree", "flowStatus"])
        setDictList(dicts);
    }

    // useEffect(() => {
    //   tabType = route.params.title;
    //   getDict();
    //   listRequest();
    // }, [])
    useFocusEffect(
        React.useCallback(() => {
            tabType = route.params.title;
            getDict();
            listRequest();
            // 返回一个清理函数，这里不需要所以返回空函数
            return () => { };
        }, [])
    )
    useEffect(() => {
        setParam((old) => { old.example = example; return old })
    }, [example])


    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => {
            console.log('接收到的类型参数：', route.params.title)
            tabType = route.params.title;
            if (tabType == '待处理') {
                navigation.navigate('ApplyInfo', {
                    id: item.id,
                    taskId: item.taskId,
                    category: item.category,
                    title: item.itemTitle,
                    backPath: 'AuditAttendance',
                    showBtns: ['refuse', 'agree', 'revoke', 'urging']
                })
            } else {
                navigation.navigate('ApplyInfo', {
                    id: item.id,
                    taskId: item.taskId,
                    category: item.category,
                    title: item.itemTitle,
                    backPath: 'AuditAttendance',
                })
            }
        }} >
            <Item title={item} />
        </TouchableOpacity>
    );
    const loadData = () => {
        setLoading(true);
        setPage((old) => { return 1; });
        setParam((old) => { old.page = 1; return old; })
        listRequest(false);
        setLoading(false)
        setHasMoreData(true)
    }

    const toSearch = () => {

        if (inputStr) {
            setParam((old) => {
                old.query.push({
                    fieldName: 'itemTitle',
                    value: inputStr,
                    operator: 'LIKE'
                })
                old.page = 1;
                return old;
            })
        } else {
            setParam((old) => {
                // old.query = []
                old.page = 1;
                return old;
            })

        };
        listRequest(false);
    }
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
            param.page = page + 1;
            listRequest(true);
            setLoadingMore(false)
            setHasMoreData(false)
        }
    }


    return (
        <View>
            {/* setParam((old) => { old.example = example; return old }) */}
            <View style={[styles.pickers]}>
                <PickerItem list={dictWithLabel(dictList['flowStatus'])} label='审批状态' placeholder='审批状态' onChangeText={text => {
                    setExample((old) => { old.instanceStatus = text; return old; });
                    setParam((old) => {
                        old.example = example;
                        return old;
                    });
                    toSearch()
                }}></PickerItem>
                <PickerItem list={dictWithLabel(dictList['clockInType'])} label='事项类型' placeholder='事项类型' onChangeText={text => {
                    setExample({ ...example, category: text });
                    setParam((old) => {
                        old.example = example;
                        return old;
                    });
                    toSearch()
                }}></PickerItem>
                <PickerItem list={dictWithLabel(dictList['urgencyDegree'])} label='紧急程度' placeholder='紧急程度' onChangeText={text => {
                    setExample((old) => { old.urgencyDegree = text; return old; });
                    setParam((old) => {
                        old.example = example;
                        return old;
                    });
                    toSearch()
                }}></PickerItem>
            </View>
            {resultData && resultData.length > 0 ? <FlatList
                style={styles.flatListBox}
                data={resultData}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => {
                    return <View style={styles.separator}></View>
                }}
                //下拉刷新
                refreshing={loading}
                onRefresh={() => {
                    loadData();
                }}
                //上拉加载
                ListFooterComponent={() => renderLoadMoreView()}
                onEndReached={() => loadMoreData()}
            /> : <NoData></NoData>
            }
        </View>
    )
    // -----------




}


export default AttendanceApproval;


const styles = StyleSheet.create({
    flatListBox: {
        height: Dimensions.get('window').height - 270
    },
    item: {
        backgroundColor: 'white',
        padding: 20,
        height: 120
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
        fontSize: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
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
