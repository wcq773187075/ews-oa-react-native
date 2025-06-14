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
import { getIsCanApproval } from '../../../../request/api/approvalProcess';
import { useFocusEffect } from '@react-navigation/native'
function debounce(func, delay) {
    let timeoutId;
    
    return function(...args) {
      // 清除之前的定时器
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      // 设置新的定时器
      timeoutId = setTimeout(() => {
        func.apply(this, args);
      }, delay);
    };
  }

const AuditNoticeList = ({ route, navigation }) => {

    const [isInit, setIsInit] = useState(false);
    const toast =useToast();
    const [userInfo, setUserInfo] = useState({ id: null });
    // useEffect(() => {
      
    //     navigation.setOptions({ title:'审批类消息', headerRight: () => (
    //         <View>
    //         <TouchableOpacity
    //             onPress={() => {

    //                 Alert.alert("提示", "确认全部已读?", [
    //                     { text: '取消', onPress: () => console.log('取消') },
    //                     {
    //                         text: '确认', onPress: async() => {
    //                            await  apiGet(Api.message.unreadType + 'approval');
    //                            await getUserInfo();
                               
    //                         }
    //                     },
                    
    //                 ])
    //             }}
    //         >
    //             <Text style={styles.rightFont}>全部已读</Text>
    //         </TouchableOpacity>
    //         </View>
    //     ),
    // });
    // }, [navigation]);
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

        const [it, setIt] = useState({ ...item });

        const [modalVisible, setModalVisible] = useState(false);
        const [inputValue, setInputValue] = useState('');
        let [approvalParams, setApprovalParams] = useState({});//审批时的请求参数
        let [ApprovalModalStatus, setApprovalModalStatus] = useState('agree');


        // 点击同意和拒绝之前，要调用一个接口，判断是否可以在本页面直接审批（是否审批时有表单编辑功能）
        // 如果有表单编辑功能则跳转到审批详情页审批，否则走审批接口
        const debounceIsCanApproval=debounce(isCanApproval,1)
        async function isCanApproval (processId,taskId,itemData){
            let isApproval = false;
            let params = {}

            url = Api.todo.flowForm + '?id=' + processId + '&&taskId=' + taskId;
            toast.loading('数据加载中');
            const res = await apiGet(url)
            toast.hide();

            if (res.data.success) {
                // 判断是否可以直接审批 start
                let detail = res.data.data
                // 1、有taskFormId不能直接审批
                // 2、formOperators数组里任意一项的canEdit为true则不能直接审批
                let hasCanEdit = undefined
                if(detail.formOperators && detail.formOperators.length){
                     hasCanEdit = detail.formOperators.find(item=>{
                        return item.canEdit == true
                    })
                   
                }
                if(detail.taskFormId){
                    isApproval = false
                }else if(hasCanEdit){
                    isApproval = false
                }else {
                    isApproval = true
                    // 否则能直接审批
                    params = {
                        comment:'',
                        taskId: taskId,
                        variables: {
                        ...detail.processVars,
                        },
                    }

                }

                // 判断是否可以直接审批 end

            }else{
                Toast.error(res.data.msg);
            }

            // 如果isApproval为false，则跳转到详情页审批
            if(isApproval == false){
                if(itemData.data.processType == 'finance'){
                    navigation.navigate('ApplyInfoFinance', {
                        id: processId,
                        taskId: taskId,
                        title: '待办详情',
                        pageType:'detail',
                        backPath: 'AuditNoticeList',
                        showBtns:  ['refuse', 'agree','revoke','pay']
                      })
                }else{
                    navigation.navigate('ApplyInfo', {
                        id: processId,
                        taskId: taskId,
                        title: '待办详情',
                        pageType:'detail',
                        backPath: 'AuditNoticeList',
                        showBtns:  ['refuse', 'agree','revoke']
                      })
                }
                
            }else{
                // 同意直接通过，拒绝可以不写意见
                if(ApprovalModalStatus == 'agree'){
                    approvalParams = {...params}
                    setApprovalParams({...params})
                    toApproval('')

                }else{
                    setApprovalParams({...params})
                    setModalVisible(true)
                }
                
            }

        }

        const handleConfirm = () => {
            // 在这里处理确认逻辑，比如将输入的值发送到服务器或更新状态等
            // console.log('Confirmed:', inputValue);
            // if(!inputValue){
            //     Toast.error('请输入审批意见！');
            //     return;

            // }
            // setIt({...it,status:4});
            
            toApproval(inputValue)
            setModalVisible(false);
        };
    

        const handleCancel = () => {
            // 关闭弹窗不执行任何操作
            setModalVisible(false);
        };

        const handleChangeText = (text) => {
            setInputValue(text);
        };
          // 确认审批，同意/拒绝
        const toApproval = async (comment) => {
          
            let params = JSON.parse(JSON.stringify(approvalParams))

            // 校验审批意见
            params.comment = comment
            let url;
            if(ApprovalModalStatus == 'agree'){
                url = Api.applyFlow.complate
            }else{
                url = Api.applyFlow.reject
            }
            toast.loading('数据加载中');
            apiPost(url, [params]).then(res => {
            toast.hide();
            if (res.data.success) {
                Toast.info('操作成功');
                // toSearch('')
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



        return (
            <View style={styles.item}>
                <Text style={{ textAlign: 'center', fontSize: 14, marginBottom: 10, color: '#999', }}>{format(item.created, 'MM-dd HH:mm')}</Text>
                {it.approvalStatus&&<View style={styles.auditView}>
                <View style={{flexDirection:'row',alignItems:'center',paddingBottom: 10,}}>
                        {it.readStatus==0&& <View style={{backgroundColor:'#FF9900',borderRadius:10,padding:5,marginRight:5}}></View>}
                        <Text style={styles.titleName}>{it.data.itemTitle}{it.title=="催办消息"?"催办消息":""}</Text>
                    </View>
                   
                    
                    {/* <DetailItem  title={'消息类型'} titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail={it.title} style={styles.detail}></DetailItem> */}
                    {
                        item.data.form &&Array.isArray(item.data.form) && item.data.form.map((form,index)=>{
                            return<DetailItem key={index} title={form.name} titleColor="#666" detailColor="#666" titleSize={15} detailSize={15} detail={form.value} style={styles.detail}></DetailItem>
                        })
                    }
                
                    <Text></Text>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>

                        {it.approvalStatus == 1 && JSON.parse(it.dataJson).processType!='finance' && <View style={styles.btnView}><Button text="拒绝" onPress={() => {
                            ApprovalModalStatus = 'refuse'
                            setApprovalModalStatus('refuse')

                            setInputValue('')
                            // setModalVisible(true)
                             setIt({ ...it, approvalStatus: 4 })
                            debounceIsCanApproval(it.data.processInstanceId,it.data.taskId,it);

                        }} style={styles.btn} bgColor='#EDF1F5' fColor='#FF6E82'></Button></View>
                        }
                        {it.approvalStatus == 1 && JSON.parse(it.dataJson).processType!='finance' && <View style={styles.btnView}>
                            <Button text="同意" style={styles.btn} bgColor='#EDF1F5' fColor='#007AF6' onPress={() => {
                            setIt({ ...it, approvalStatus: 2 })
                            ApprovalModalStatus = 'agree'
                            setApprovalModalStatus('agree')
                            setInputValue('')
                            debounceIsCanApproval(it.data.processInstanceId,it.data.taskId,it);

                        }} ></Button></View>}
                        {it.approvalStatus == 1 && JSON.parse(it.dataJson).processType=='finance' && <View style={styles.btnView}><Button text="待审批" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }                   
                        {it.approvalStatus == 0 && <View style={styles.btnView}><Button text="已退回" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {it.approvalStatus == 2 && <View style={styles.btnView}><Button text="已同意" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {it.approvalStatus == 3 && <View style={styles.btnView}><Button text="已取消" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {it.approvalStatus == 4 && <View style={styles.btnView}><Button text="已拒绝" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {it.approvalStatus == 6 && <View style={styles.btnView}><Button text="已提交" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>                
                        }
                        {it.approvalStatus == 7 && <View style={styles.btnView}><Button text="待支付" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {it.approvalStatus == 8 && <View style={styles.btnView}><Button text="已支付" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                         {it.approvalStatus == 9 && <View style={styles.btnView}><Button text="已转办" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {it.approvalStatus == 10 && <View style={styles.btnView}><Button text="已委派" style={styles.btn} bgColor='#EDF1F5' fColor='#8A8A8A'></Button></View>
                        }
                        {/* {it.approvalStatus == 4 && <View style={styles.showDetail}>
                            <View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={{fontSize:15,color:'#9B9B9B'}}>查看详情</Text><Text style={{ fontFamily: "iconfont", color: "#8A8A8A", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text></View>
                            </View>
                        } */}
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
            return { ...item }
         
        }
        )
        setParam({ ...param, page:1,example:{},query: prevItems }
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
                "property": "readStatus",
                "direction": "ASC"
            },
            {
                "property": "created",
                "direction": "DESC"
            }
        ],
    })
    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => {
            console.log(JSON.stringify(item));
            // if(item.data.approvalStatus == 3){
            //     Toast.info('该条记录已被发起者取消');
            //     return
            // }
            apiGet(Api.message.readOne+item.id)
            if(item.data.approvalStatus){
                apiGet(Api.message.status + item.data.taskId).then(res => {
                    if (res.data.success) {
                        console.log(JSON.stringify(res.data.data));
                        if(item.data.processType == 'finance'){
                            navigation.navigate('ApplyInfoFinance', {
                                id: item.data.processInstanceId,
                                taskId: item.data.taskId,
                                category: 'hdqj',
                                title: '待办详情',
                                backPath: 'AuditNoticeList',
                                pageType:'detail',
                                showBtns: ['refuse', 'agree','revoke','pay']
                            })
                        }else{
                            navigation.navigate('ApplyInfo', {
                                id: item.data.processInstanceId,
                                taskId: item.data.taskId,
                                category: 'hdqj',
                                title: '待办详情',
                                backPath: 'AuditNoticeList',
                                pageType:'detail',
                                showBtns:  ['refuse', 'agree','revoke']
                            })
                        }
          
                    } else {
                      Toast.info('您已完成本条消息的审批，请到待办事项-已处理中查看');
                    }
                  })
            }
            
        }} >
            <Item item={item} />
        </TouchableOpacity>

    );

    useFocusEffect(
        React.useCallback(() => {
            getUserInfo()
          return () => { };
        }, [])
      );
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            {/* <SearchInput onSubmitEditing={() => {
                // toSearch();
            }}
                // setQuery({...query,value:inputValue})
                onChangeText={(inputValue) => { console.log(inputValue); toSearch(inputValue) }}></SearchInput> */}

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
    rightFont: {
        color: '#007EFF',
        fontSize: 18, padding: 5, paddingRight: 15
    },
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
        color:'#101010',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent:'space-around',
        alignItems:'center'
    },
});
export default AuditNoticeList;
