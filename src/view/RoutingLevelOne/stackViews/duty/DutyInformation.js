// 值班信息
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import CalendarStrip from 'react-native-calendar-strip';
import 'moment/locale/zh-cn'
import SpliteLine from '../../../component/SpliteLine';
import { apiGet, apiPost } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import { format } from 'date-fns';
import NoData from '../../../component/NoData';


const DutyInformation = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [day, setDay] = useState(0);
    const marks = []
    const [dataObj, setDataObj] = useState({ mainTeacher: {}, assistant: {}, classSubjectTeacherList: [] });
    const [dataList, setDataList] = useState([]);
    const [dutyPerson, setDutyPerson] = useState([])
    useEffect(() => {
        var now = new Date();
        fetchData(format(now, 'yyyy-MM-dd'));
    }, []);

    const [allData, setAllData] = useState([])
    const fetchData = (time) => {
        // console.log('请求了---------', time)
        let param = { page: 1, size: 100, query: [{ "operator": "EQ", "fieldName": "dutyDate", "value": time }] }
        // console.log(param);
        apiPost(Api.duty.dutyList, param).then((res) => {
            if (res.data.success) {
                // console.log(res.data.data.result)
                let resData = res.data.data.result
                let lastData = []

                let dutyListOne = []
                let personListOne = []
                if (resData.length > 0) {
                    resData.forEach(item => {
                        dutyListOne = []
                        personListOne = []
                        if (item.dutyPeriodJson) {
                            dutyListOne = JSON.parse(item.dutyPeriodJson)
                        } else {
                            dutyListOne = []
                        }
                        if (item.dutyPersonJson) {
                            personListOne = JSON.parse(item.dutyPersonJson)
                        } else {
                            personListOne = []
                        }
                        let obj = { dutyList: dutyListOne, personList: personListOne }
                        // console.log('------', obj)
                        lastData.push(obj)
                        // lastData=[...lastData,obj]

                    });
                    // console.log('lastData', JSON.stringify(lastData))
                    let myAllData = []
                    lastData.forEach((item, index) => {
                        item.dutyList.forEach((subItem, subIndex) => {
                            let obj = { signStart: subItem.signStart, signEnd: subItem.signEnd, personList: item.personList }
                            myAllData.push(obj)
                        })
                    })
                    // console.log('myAllData:--------------', JSON.stringify(myAllData))
                    setAllData([...myAllData])                             
                }
                // setDataList(dutyList)
                // setDutyPerson(personList)
            } else {
                Alert.alert('提示', res.data.msg);
            }
        });
    }

    return (
        <View>
            <CalendarStrip
                scrollable={false}
                calendarAnimation={{ type: 'sequence', duration: 30 }}
                daySelectionAnimation={{ type: 'background', duration: 300, highlightColor: '#9265DC' }}
                style={{ height: 100, paddingTop: 20, paddingBottom: 10 }}
                calendarHeaderStyle={{ color: '#101010' }}
                calendarColor={'white'}
                dateNumberStyle={{ color: '#000' }}
                dateNameStyle={{ color: '#101010' }}
                iconContainer={{ flex: 0.1 }}
                highlightDateNameStyle={{ color: 'white' }}
                highlightDateNumberStyle={{ color: 'white' }}
                highlightDateContainerStyle={{ backgroundColor: '#007CF6', borderRadius: 10 }}
                markedDates={marks}
                selectedDate={selectedDate}
                useIsoWeekday={true}
                onDateSelected={(date) => {
                    setSelectedDate(date);
                    setDay(date.day() - 1)
                    fetchData(format(date.toLocaleString(), 'yyyy-MM-dd'));
                }}
                onWeekChanged={(start, end) => {
                    // Alert.alert('周',format(start.toLocaleString(),'yyyy-MM-dd')+"~"+JSON.stringify(end))
                }}
            />
            <ScrollView>
                <View style={[styles.container]}>
                    {
                        allData.length > 0 ? allData.map((listItem, listIndex) => {
                            return (
                                <View key={listIndex}>
                                    <View style={{ backgroundColor: 'white' }}>
                                        <View style={{ flexDirection: "row", alignItems: 'center', height: 45 }}>
                                            <Text style={[styles.icon, { color: '#007EFF' }]} >{'\ue605'}</Text>
                                            <Text style={{ color: '#7b7b7b', fontSize: 14 }}>值班信息{listIndex+1}    {listItem.signStart}-{listItem.signEnd}</Text>
                                        </View>
                                        <View style={styles.contentBox}>
                                            {
                                                listItem.personList.length > 0 ? listItem.personList.map((personItem, personKey) => {
                                                    return (<Text style={[styles.content]} key={personKey}>{personItem.name}</Text>)
                                                }):<Text>暂无值班人员</Text>
                                            }
                                        </View>
                                        <SpliteLine style={styles.line} />
                                    </View>
                                </View>
                            )

                        }) : <NoData></NoData>
                    }

                </View>
                <View style={{ paddingBottom: 100 }}></View>
            </ScrollView>
        </View>
    )
}

export default DutyInformation

const styles = StyleSheet.create({
    icon: { fontFamily: "iconfont", fontSize: 20, paddingRight: 10, paddingLeft: 20 },
    container: {
        paddingTop: 10
    },
    item: {

        backgroundColor: '#f5f5f5',

        borderRadius: 4,

        padding: 10,

        marginRight: 10,

    },

    selected: {

        backgroundColor: 'blue',

        color: 'white',

    },
    line: {
        paddingLeft: 20,
        paddingRight: 20
    },
    contentBox: {
        flexDirection: "row",
        alignItems: 'center',
        height: 45,
        paddingHorizontal: 20
    },
    content: {
        color: "#000",
        fontSize: 16,
        marginLeft: 30
    }
})