// 财务-费用申请（待处理、已处理、抄送我）列表
import React, { useContext, useEffect, useRef, useState } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Api from '../../../request/api/Api';
import PickerItem from '../../component/PickerItem';
import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict';
import { apiPost ,apiGet} from '../../../request/http';
import MyListView from '../../component/MyListView';
import { AuditAttendanceSearchContext } from './AuditFeeApplication';
import Toast from 'react-native-toast-hybrid';


const FeeApplicationApproval = ({ route, navigation }) => {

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
                    {/* <View style={[{ backgroundColor: degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15 }]}>
                        <Text style={[{ color: degreeColor, fontSize: 12, textAlign: 'center' }]} >{degreeTip}</Text>
                    </View> */}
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
    const [page, setPage] = useState(1)
    const [requestUrl, setRequestUrl] = useState('')

    let tabType = ''
    const [example, setExample] = useState({
        instanceStatus: '',//审批状态
        category: '',//事项类型
        urgencyDegree: '',//紧急程度
    })

    // 动态请求财务的字典
    const getCWDicts = async()=>{
        const res = await apiGet('flow/group/findCategoryByGroupCode/cw')
        if(res.data.success){
            let queryResult = res.data.data.map(item=>{return item.groupCode}).join(',')
            console.log('queryResult',queryResult);

            setParam(pre=>{
                let params = {
                    ...pre,
                    query:[
                        {
                            fieldName: 'category',
                            operator: 'IN',
                            value: queryResult
                        }, {
                            fieldName: 'itemTitle',
                            value: pre.query[1].value,
                            operator: 'LIKE'
                        }
                    ]
                }
                paramsRef.current=params;

                return params
            })
        }else{
            Toast.error(res.data.msg)
        }
    }
    useEffect(()=>{
        getCWDicts()
    },[])

    const [query, setQuery] = useState([{
        fieldName: 'category',
        operator: 'IN',
        value: 'chailv'
    }, {
        fieldName: 'itemTitle',
        value: '',
        operator: 'LIKE'
    }])
  
    const [param, setParam] = useState({
        page: 1,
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
    const paramsRef = useRef({
        page: 1,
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

    const { inputStr } = useContext(AuditAttendanceSearchContext);
    useEffect(() => {
        if (route.params) {
            // const inputStr  = route.params.inputStr;
            let newQuery = [...param.query]
            newQuery[1].value = inputStr
            setParam({ ...param, query: newQuery })
        }
    }, [inputStr])
    const [applyType, setApplyType] = useState()

    const getDict = async () => {
        const dicts = await getDictValueList(["flowType", "urgencyDegree", "flowStatus"])
    
        const filterType = await apiGet('flow/group/findCategoryByGroupCode/cw')
            if(filterType.data.success){
                dicts['clockInType'] = filterType.data.data.map(item=>{
                  return {
                    name:item.title,
                    value:item.groupCode,
                    id:item.id
                  }
                })
    
            }
    
        setDictList(dicts);
      }

    useFocusEffect(
        React.useCallback(() => {
            tabType = route.params.title;
            let url = '';
            if (route.params.title == '待处理') {
                setRequestUrl(Api.todo.list)
                setApplyType('待处理')
            } else if (route.params.title == '已处理') {
                setRequestUrl(Api.todo.listComplete)
                setApplyType('已处理')
            } else if (route.params.title == '抄送我') {
                setRequestUrl(Api.todo.listCopy)
                setApplyType('抄送我')
            }
            getDict();
            reloadData()
            return () => { };
        }, [])
    )
    
    const reloadData = () => {
        setParam({ ...paramsRef.current, example: { ...paramsRef.current.example, id: null }, })
    }

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => {
            tabType = route.params.title;
            if (tabType == '待处理') {
                navigation.navigate('ApplyInfoFinance', {
                    id: item.id,
                    taskId: item.taskId,
                    category: item.category,
                    title: item.itemTitle,
                    backPath: 'AuditAttendance',
                    showBtns: ['refuse', 'agree','revoke','pay']
                })
            } 
            else {
                navigation.navigate('ApplyInfoFinance', {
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

    return (
        <View>
            {/* setParam((old) => { old.example = example; return old }) */}
            <View style={[styles.pickers]}>
                <PickerItem list={dictWithLabel(dictList['flowStatus'])} label='审批状态' placeholder='审批状态' onChangeText={text => {
                    let newExample = { ...example }
                    newExample.instanceStatus = text
                    // setParam({ ...param, example: newExample })
                    let params = { ...param, example: newExample }
                    setParam(params)
                    paramsRef.current=params;
                }}></PickerItem>
                <PickerItem list={dictWithLabel(dictList['clockInType'])} label='事项类型' placeholder='事项类型' onChangeText={text => {
                    let newExample = { ...example }
                    newExample.category = text
                    // setParam({ ...param, example: newExample })
                    let params = { ...param, example: newExample }
                    setParam(params)
                    paramsRef.current=params;
                }}></PickerItem>
                {/* <PickerItem list={dictWithLabel(dictList['urgencyDegree'])} label='紧急程度' placeholder='紧急程度' onChangeText={text => {
                    let newExample = { ...example }
                    newExample.urgencyDegree = text
                    // setParam({ ...param, example: newExample })
                    let params = { ...param, example: newExample }
                    setParam(params)
                    paramsRef.current=params;
                }}></PickerItem> */}
            </View>

            {requestUrl != '' && <MyListView
                requsetUrl={requestUrl}
                renderItem={renderItem}
                style={styles.flatListBox}
                separatorStyle={styles.separator}
                param={param}
                setParam={setParam}
            ></MyListView>}

        </View>
    )
    // -----------




}


export default FeeApplicationApproval;


const styles = StyleSheet.create({
    flatListBox: {
        height: Dimensions.get('window').height - 270
    },
    item: {
        backgroundColor: 'white',
        padding: 20,
        height: 126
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
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'white',
        marginBottom: 5,
        marginTop: 5
        },
    word: {
        fontSize: 14,
        color: '#7B7B7B'
    }
});
