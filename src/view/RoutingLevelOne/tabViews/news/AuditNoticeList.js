// 审批消息
import React, { useState, useEffect } from 'react'
import { View, StyleSheet, Text, TouchableOpacity, Image, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import Api from '../../../../request/api/Api';
import SearchInput from '../../../component/SearchInput';
import MyListView from '../../../component/MyListView';
import Button from '../../../component/Button';
import DetailItem from '../../../component/DetailItem';
import Toast from 'react-native-toast-hybrid';

const AuditNoticeList = ({ route, navigation }) => {

    const [detailpath, setDetailpath] = useState('');
    useEffect(() => {
    }, []);

    const Item = ({ item }) => {

        const [it, setIt] = useState({ ...item, status: 1 });

        const [modalVisible, setModalVisible] = useState(false);
        const [inputValue, setInputValue] = useState('');

        const handleConfirm = () => {
            // 在这里处理确认逻辑，比如将输入的值发送到服务器或更新状态等
            console.log('Confirmed:', inputValue);
            if(!inputValue){
                Toast.error('请输入审批意见！');
                return;

            }
            setIt({...it,status:4});
            setModalVisible(false);
        };

        const handleCancel = () => {
            // 关闭弹窗不执行任何操作
            setModalVisible(false);
        };

        const handleChangeText = (text) => {
            setInputValue(text);
        };


        return (
            <View style={styles.item}>
                <Text style={{ textAlign: 'center', fontSize: 14, marginBottom: 10, color: '#999', }}>{format(item.created, 'MM-dd HH:mm')}</Text>
                {it.status<5&&<View style={styles.auditView}>

                    <Text style={styles.titleName}>{it.title}</Text>
                    <DetailItem title="事项类型" titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail="事假" style={styles.detail}></DetailItem>
                    <DetailItem title="开始时间" titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail="2024/05/01 上午" style={styles.detail}></DetailItem>
                    <DetailItem title="结束时间" titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail="2024/05/01 上午" style={styles.detail}></DetailItem>

                    <Text></Text>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>

                        {it.status == 1 && <View style={styles.btnView}><Button text="拒绝" onPress={() => {
                            setModalVisible(true)

                        }} style={styles.btn} bgColor='#EDF1F5' fColor='#FF6E82'></Button></View>
                        }
                        {it.status == 1 && <View style={styles.btnView}><Button text="同意" style={styles.btn} bgColor='#EDF1F5' fColor='#007AF6' onPress={() => {
                            setIt({ ...it, status: 5 })

                        }} ></Button></View>}

                        {it.status == 2 && <View style={styles.btnView}><Button text="已同意" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {it.status == 3 && <View style={styles.btnView}><Button text="已拒绝" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {it.status == 4 && <View style={styles.showDetail}>
                            <View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={{fontSize:15,color:'#9B9B9B'}}>查看详情</Text><Text style={{ fontFamily: "iconfont", color: "#8A8A8A", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text></View>
                            </View>
                        }
                    </View>
                

                </View>
                }
                 {it.status>=5&&<View style={styles.auditView}>
                 <Text style={styles.titleName}>审批消息</Text>
                    <View style={{justifyContent:"center",alignItems:"center",marginTop:1,marginBottom:30}}>
                        <Text style={{color:'#101010',fontSize:25,padding:10,fontWeight:'bold'}}>3</Text>
                        <Text style={{color:'#9B9B9B',fontSize:16}}>待处理审批数</Text>
                    </View>
                    <Text style={{marginBottom:10,color:'#101010'}}>截止目前你共有3条审批，请及时处理！</Text>
                 <View style={styles.showDetail}>
                            <View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={{fontSize:15,color:'#9B9B9B'}}>前往审批</Text><Text style={{ fontFamily: "iconfont", color: "#8A8A8A", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text></View>
                            </View>
                 </View>
                 }

                <Modal
                    // animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => {
                        setModalVisible(!modalVisible);
                    }}
                >
                    <View style={styles.centeredView}>
                        <View style={styles.modalView}>
                            <View style={{flex:1,width:'100%'
                            }}>


                                <TextInput
                                    style={styles.input}
                                    placeholder="请输入审批意见"
                                    multiline={true}
                                    onChangeText={handleChangeText}
                                    value={inputValue}
                                />
                                <View style={styles.buttonContainer}>
                                    <TouchableOpacity style={[styles.button, styles.buttonClose]} onPress={handleCancel}>
                                        <Text style={styles.textStyle}>取消</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={[styles.button, styles.buttonConfirm]} onPress={handleConfirm}>
                                        <Text style={styles.textStyle}>确认</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </View>
                </Modal>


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
        <TouchableOpacity onPress={() => {
            navigation.navigate(detailpath, {
                id: item.id,
            })
        }} >
            <Item item={item} />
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
                requsetUrl={Api.campusNews.list}
            >
            </MyListView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    auditView:{
         backgroundColor: 'white',
         borderRadius: 8,
         padding: 20
         },
    showDetail:{
        borderTopColor:'#EFEFEF',
        borderTopWidth:1,
        width:"100%",
        height:50,
        marginBottom:-20,
        justifyContent:'center'
        
    },
    btnView: {
        flex: 1,
        paddingHorizontal: 10
    },
    btn: {
        fontSize: 15,
        paddingVertical: 10,
        alignItems: 'center'
    },
    titleName: {
        paddingBottom: 10,
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000'
    },
    detail: {
        marginVertical: 2,
    },
    reads: {
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 15,
        paddingRight: 15,
        // flex: 1,
    },
    item: {
        marginHorizontal: 15,
        marginTop: 20,
    },
    image: {
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        width: '100%',
        aspectRatio: 2,
    },
    view: {
        marginTop: 15,
    },
    deptView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingBottom: 5
    },
    deptName: {
        color: "#999"
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    modalView: {
        margin: 10,
        width: '85%',
        height: "30%",
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    button: {
        borderRadius: 6,
        padding: 10,
        width:100,
        elevation: 2,
    },
    buttonClose: {
        backgroundColor: '#2196F3',
    },
    buttonConfirm: {
        backgroundColor: '#007AF6',
        marginLeft: 10,
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    input: {
        fontSize:16,
        flex:1,
        borderWidth: 1,
        borderColor: 'white',
        borderRadius: 5,
        padding: 10,
        marginBottom: 20,
        width: '100%',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent:'space-around',
        alignItems:'center'
    },
});
export default AuditNoticeList;
