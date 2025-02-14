// 代办事项-列表
import React, { useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import BottomLine from '../../../component/BottomLine';
import Surname from '../../../component/Surname';
import SpliteLine from '../../../component/SpliteLine';
import Api from '../../../../request/api/Api';
import { apiPost, apiGet } from '../../../../request/http';
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict';
import { useFocusEffect } from '@react-navigation/native';
import PickerItem from '../../../component/PickerItem';
import NoData from '../../../component/NoData';
import MyListView from '../../../component/MyListView';
import Storage from "../../../../Storage";
import { format } from 'date-fns';


const Item = ({ title }) => {
    let nowTemplateName = ''
    let nextTemplateName = ''
    let preName = ""
    if (title.reportTemplate === '0') {
        nowTemplateName = '今日'
        nextTemplateName = '明日'
        preName = '日'
    } else if (title.reportTemplate === '1') {
        nowTemplateName = '本周'
        nextTemplateName = '下周'
        preName = '周'
    } else if (title.reportTemplate === '2') {
        nowTemplateName = '本月'
        nextTemplateName = '下月'
        preName = '月'
    }
    return (
        <View style={styles.item} >
            <View style={styles.titleBox}>
                {/* <Surname name={title.reporterName} type={'last'}></Surname> */}
                <Surname name={title.reporterName} type={'last'} avatarUrl={title.reporterAvator} width={30} height={30}></Surname>
                {/*title.reportWay === '0' ? '个人' : '部门'*/}
                  <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.reporterName}{title.reportDate?format(title.reportDate,'MM月dd日'):''}的{title.reportWay === '0' ? '' : '部门'}{preName}报</Text>
                                <Text>{format(title.created,'MM-dd HH:mm')}</Text>
            </View>
            <View style={styles.view}>
                <View style={styles.content}>
                    <Text numberOfLines={1} ellipsizeMode='tail'style={{color:'#101010'}}> {nowTemplateName}工作总结：{
                        title.workSummary ? title.workSummary : '--'
                    }</Text>
                </View>
                <View style={styles.content}>
                    <Text numberOfLines={1} ellipsizeMode='tail'style={{color:'#101010'}}> {nextTemplateName}工作计划：{
                        title.workPlan ? title.workPlan : '--'
                    }</Text>
                </View>
                <View style={styles.content}>
                    <Text numberOfLines={1} ellipsizeMode='tail' style={{color:'#101010'}}> 汇报给：{
                        title.receiverNames ? title.receiverNames : '--'
                    }</Text>
                </View>
            </View>
        </View>
    );
}

const SendReport = ({ route, navigation }) => {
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
    const [reporterId, setReporterId] = useState('')
    const [reporterName, setReporterName] = useState('')
    // 获取列表数据
    const [param, setParam] = useState({
        page: page,
        size: 10,
        query: [
            {
                "operator": "LIKE",
                "fieldName": "reportTemplate",
                "value": reportTemplate
            },
            {
                "operator": "LIKE",
                "fieldName": "receiverIds",
                "value": reporterId
            }
        ]
    })



    const renderItem = ({ item }) => (
        <View style={{ marginBottom: 10 }}>
            {/* <Text>{JSON.stringify(item)}</Text> */}
            {/* <Text style={styles.dateTitle}>{item.date}</Text> */}
            <TouchableOpacity onPress={() => { navigation.navigate('ReportDetail', { id: item.id,type:"send" }) }} key={item.id}>
                <Item title={item} />
                {/* <SpliteLine color='#eee'></SpliteLine> */}
            </TouchableOpacity>
        </View>
    );

    useFocusEffect(
        React.useCallback( () => {
            Storage.get('reporterData').then(res=>{
                console.log('route.params.title----',res);
                if(res){
                    let resData = JSON.parse(res)
                    let reporterIdData = resData.id
                    let reporterNameData = resData.name
                    setReporterId(reporterIdData)
                    setReporterName(reporterNameData)
                    let query = [...param.query]
                    query[1].value = reporterIdData;
                    let params = { ...param, query: [...query] }
                    setParam(params)
                }
            })
            return () => { };
        }, [route.params])
    )

    useFocusEffect(
        React.useCallback(() => {
            setParam({...param, query:[...param.query,{"operator":"LIKE","fieldName":String(Math.random()),"value":null}]})
          return () => {};
        }, []),
      );
    return (
        <View>
            <View style={[styles.pickers]}>
                <PickerItem list={dictWithLabel(dictList['reportTemplate'])} label='汇报模板' placeholder='汇报模板' fontSize={14} onChangeText={text => {
                    let query=[...param.query]
                    query[0].value=text
                    setParam({...param,query:query})
                }}></PickerItem>
                {/*<PickerItem list={dictWithLabel(dictList['reportWay'])} label='汇报形式' placeholder='汇报形式' fontSize={14} onChangeText={text => {
                   let query=[...param.query]
                   query[1].value=text
                   setParam({...param,query:query})
                }}></PickerItem>*/}
                <View >
                    <TouchableOpacity style={{ paddingVertical: 10 }} onPress={() => {
                        navigation.navigate('SelectPersonnelCommon', { from: 'ReportList', })
                    }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                            { !reporterId && <Text style={{ color: '#ccc', fontSize: 16, textAlign: 'right' }} >审核人</Text>}
                            { reporterId && <Text style={{ color: '#101010', fontSize: 16, textAlign: 'right' }} >{reporterName}</Text>}
                            <Text style={{ fontFamily: "iconfont", color: '#999', fontSize: 17 }}>&#xe669;</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>


            <MyListView
                requsetUrl={Api.report.reportInitiate}
                renderItem={renderItem}
                style={styles.flatListBox}
                separatorStyle={styles.separator}
                param={param}
                setParam={setParam}
            ></MyListView>

        </View>
    )
}


export default SendReport;


const styles = StyleSheet.create({
    flatListBox: {
        // height: Dimensions.get('window').height - 240,
        marginBottom: 50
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


