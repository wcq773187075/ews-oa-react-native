// 审批消息
import React, { useState, useEffect } from 'react'
import { View, StyleSheet, Text, TouchableOpacity, Image, Modal, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import Api from '../../../../request/api/Api';
import SearchInput from '../../../component/SearchInput';
import MyListView from '../../../component/MyListView';
import Button from '../../../component/Button';
import DetailItem from '../../../component/DetailItem';
import Toast, { useToast } from 'react-native-toast-hybrid';
import Storage from '../../../../Storage';
import { apiGet, apiPost } from '../../../../request/http';

const AuditNoticeList = ({ route, navigation }) => {

    const [isInit, setIsInit] = useState(false);
    const toast =useToast();
    const [userInfo, setUserInfo] = useState({ id: null });
    useEffect(() => {
        getUserInfo();
    }, []);
    // 获取用户信息
    const getUserInfo = async () => {
        let userInfo = await Storage.get('userInfo')
        // console.log('userInfo:', userInfo)
        if (userInfo) {
            setUserInfo(userInfo)
            let prevItems = param.query.map(item => {
                if(item.fieldName=='sendUserId'){
                    return { ...item,value:userInfo.id }
                }
                return { ...item }
              })
            setParam({...param,query:prevItems});
            setIsInit(true);
        } else {
            Storage.clear().then(() => {
                navigation.navigate('Login')
            })
        }
    }

    const Item = ({ item }) => {

        console.log(item)
        const [it, setIt] = useState({ ...item });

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
        const handleAgree = (processId,taskId) => {
            // 在这里处理确认逻辑，比如将输入的值发送到服务器或更新状态等
            toAgree(processId,taskId);
        };

        const handleCancel = () => {
            // 关闭弹窗不执行任何操作
            setModalVisible(false);
        };

        const handleChangeText = (text) => {
            setInputValue(text);
        };
          // 确认同意
  const toAgree = async (processId,taskId) => {
    
    let params = await getParams(processId,taskId);
    if (params == false) {
      return false;
    }

    // toast.loading('数据提交中');
    apiPost(Api.applyFlow.complate, [params]).then(res => {
      toast.hide();
      if (res.data.success) {
        Toast.info('操作成功');
      } else {
        Alert.alert('提示', '提交失败！'+res.data.msg, [
          {
            text: '确定',
            onPress: () => {},
            style: 'default',
          },
        ]);
      }
    });
  };
  const getParams = async (processId,taskId) => {
    let formData = {};
    let formDataTask = {};
    let processFormId = processId;
    let taskFormId = taskId;

    // 处理第二个动态表单的逻辑
    // if (dynamicComponentDataTwo && pageType === 'add') {
    //   const data = await handleFormTwo();
    //   formData = data.formData;
    //   taskFormId = data.taskFormId;
    //   formDataTask = data.formDataTask;
    //   if (!formDataTask) {
    //     return false;
    //   }
    // }

    // 处理第一个动态表单
    // if (dynamicComponentData && pageTypeOne === 'add') {
    //   const data = await handleFormOne();
    //   formData = data.formData;
    //   processFormId = data.processFormId;
    //   if (!formData) {
    //     return false;
    //   }
    // }

    let params = {
      comment: "同意", //默认是同意的
      taskId: taskId || undefined,
    //   variables: {
    //     ...processDetail.processVars,
    //     ...formData,
    //     processFormId,
    //   },
    //   taskVariables: {...formDataTask, taskFormId: taskFormId},
    };

    return params;
  };


        return (
            <View style={styles.item}>
                <Text style={{ textAlign: 'center', fontSize: 14, marginBottom: 10, color: '#999', }}>{format(item.created, 'MM-dd HH:mm')}</Text>
                {it.approvalStatus&&<View style={styles.auditView}>

                    <Text style={styles.titleName}>{it.data.itemTitle}{it.title=="催办消息"?"催办消息":""}</Text>
                    {/* <DetailItem  title={'消息类型'} titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail={it.title} style={styles.detail}></DetailItem> */}
                    {
                        item.data.form && item.data.form.map((form,index)=>{
                            return<DetailItem key={index} title={form.name} titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail={form.value} style={styles.detail}></DetailItem>
                        })
                    }
                
                    <Text></Text>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>

                        {it.approvalStatus == 1 && <View style={styles.btnView}><Button text="拒绝" onPress={() => {
                            setModalVisible(true)

                        }} style={styles.btn} bgColor='#EDF1F5' fColor='#FF6E82'></Button></View>
                        }
                        {it.approvalStatus == 1 && <View style={styles.btnView}><Button text="同意" style={styles.btn} bgColor='#EDF1F5' fColor='#007AF6' onPress={() => {
                            // setIt({ ...it, status: 5 })
                            handleAgree(it.data.processInstanceId,it.data.taskId);
                        }} ></Button></View>}

                        {it.approvalStatus == 2 && <View style={styles.btnView}><Button text="已同意" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {it.approvalStatus == 3 && <View style={styles.btnView}><Button text="已拒绝" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {it.approvalStatus == 4 && <View style={styles.showDetail}>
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
            if(item.fieldName=='title'){
                return { ...item, value: queryTitle }
            }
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
        },
        {
            "operator": "EQ",
            "fieldName": "messageType",
            "value": 'approval'
        }, {
            "operator": "EQ",
            "fieldName": "sendUserId",
            "value": userInfo.id
        }
    ],
        sorters: [
            {
                "property": "created",
                "direction": "DESC"
            }
        ],
    })
    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => {
            if(item.data.approvalStatus){
                apiGet(Api.message.status + item.data.taskId).then(res => {
                    console.log('===========================', res.data)
                    if (res.data.success) {
                      navigation.navigate('ApplyInfo', {
                        id: item.data.processInstanceId,
                        taskId: item.data.taskId,
                        category: 'hdqj',
                        title: '待办详情',
                        backPath: 'AuditNoticeList',
                        // showBtns: res.data.data ? ['refuse', 'agree','initiateAgain'] : []
                        showBtns:  ['refuse', 'agree','initiateAgain']
                      })
                    } else {
                      // Alert.alert('您已完成本条消息的审批，请到待办事项-已处理中查看');
                      Toast.info('您已完成本条消息的审批，请到待办事项-已处理中查看');
                    }
                  })
            }
            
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

            {isInit&& <MyListView
                style={styles.flatListBox}
                separatorStyle={styles.separator}
                renderItem={renderItem}
                setParam={setParam}
                param={param}
                requsetUrl={Api.message.typeList}
            >
            </MyListView>}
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
