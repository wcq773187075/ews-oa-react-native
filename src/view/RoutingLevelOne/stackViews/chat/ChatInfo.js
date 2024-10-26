import { Alert, Dimensions, Image, Keyboard, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import MyListView from '../../../component/MyListView'
import Storage from '../../../../Storage';
import Api from '../../../../request/api/Api';
import SearchInput from '../../../component/SearchInput';
import Surname from '../../../component/Surname';
import Toast from 'react-native-toast-hybrid';
import ActionSheet from 'react-native-action-sheet';
import BadgeView from '../../../component/BadgeView';
import { SafeAreaView } from 'react-native-safe-area-context';
import AudioRecorderPlayer, {
    AVEncoderAudioQualityIOSType,
    AVEncodingOption,
    AudioEncoderAndroidType,
    AudioSourceAndroidType,
} from 'react-native-audio-recorder-player';
import { Bubble, GiftedChat, InputToolbar, Send, SystemMessage } from 'react-native-gifted-chat';
import { apiGetChat, apiPostChat } from '../../../../request/http';
import { useFocusEffect } from '@react-navigation/native';
import { format } from 'date-fns';
import Button from '../../../component/Button';
// import EmojiBoard from 'react-native-emoji-board';
const audioRecorderPlayer = new AudioRecorderPlayer();
let filePath;
/**
/**
 * 聊天详情
 * @returns 
 */
const ChatInfo = ({ navigation, route }) => {

    const [toUserId, setToUserId] = useState('');

    useFocusEffect(
        React.useCallback(() => {
            console.log("focus")
            init();
            return () => { };
        }, []),
    );

    const init = async () => {
        await getUserInfo();
        if (route && route.params && route.params.title && !route.params.isGroup) {
            setToUserId(route.params.toUserId);
            navigation.setOptions({
                title: route.params.title, headerRight: () => (
                    <View>
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate('ChatInfoDetail', { userInfo: userInfo, title: route.params.title, avatar: route.params.avatar, toUserId: route.params.toUserId, isGroup: false });
                            }}
                        >
                            <Text style={{ color: '#101010', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue68f'}</Text>
                        </TouchableOpacity>
                    </View>
                ),
            });
        }
        //群组
        if (route && route.params && route.params.title && route.params.isGroup) {
            setToUserId(route.params.toUserId);
            navigation.setOptions({
                title: route.params.title, headerRight: () => (
                    <View>
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate('ChatInfoDetail', {
                                    userInfo: userInfo, title: route.params.title, avatar: route.params.avatar, toUserId: route.params.toUserId,
                                    isGroup: true, managerId: route.params.managerId
                                });
                            }}
                        >
                            <Text style={{ color: '#101010', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue68f'}</Text>
                        </TouchableOpacity>
                    </View>
                ),
            });
        }
    }

    const [param, setParam] = useState({
        page: 1,
        size: 15,
        query: [],
    })
    const history = async (toUserId, userInfo, param) => {
        console.log(Api.chat.history + toUserId)

        let url = Api.chat.history + toUserId
        if (route.params && route.params.isGroup) {
            url = Api.chat.historyGroup + toUserId
        }
        const res = await apiPostChat(url, param)
        if (res.data.success) {

            console.log(res.data.data)
            const dataList = res.data.data;


            const historys = res.data.data.result.map(element => {


                let userId = '';
                let name = '';
                let avatar = '';
                let type = element.type

                //个人
                if (route.params && !route.params.isGroup) {
                    // if(userInfo.id == element.fromUserId){
                    if ('c266978c-1931-45b5-8790-4a7b10b44cb7' == element.fromUserId) {
                        userId = element.fromUserId
                        name = userInfo.name;
                        avatar = userInfo.avatar
                    } else {
                        userId = element.fromUserId
                        name = route.params.title,
                            avatar = route.params.avatar
                    }

                }
                //群聊
                if (route.params&&route.params.isGroup) {
                    // if(userInfo.id == element.fromUserId){
                    //发送人本人
                    if ('c266978c-1931-45b5-8790-4a7b10b44cb7' == element.fromUserId) {
                        userId = element.fromUserId
                        name = userInfo.name;
                        avatar = userInfo.avatar
                    } else {
                        //其他人
                        userId = element.fromUserId
                        name = route.params.title,
                        avatar = element.showAvatar
                    }

                }

                const map = {
                    _id: element.id,
                    text: element.content,
                    createdAt: new Date(parseInt(element.sendDateMills)),
                    user: {
                        _id: userId,
                        name: name,
                        avatar: avatar
                    }
                }
                return map;

            });
            historys.reverse();
            return historys;

            // setMessages([
            //     {
            //       _id: 1,
            //       text: '你哈皮吗',
            //       createdAt: new Date(),
            //       user: {
            //         _id: 33,
            //         name: '卓智软件',
            //         //  avatar: 'https://placeimg.com/140/140/any',
            //       },
            //     },
        }
    }
    const [userInfo, setUserInfo] = useState({ id: null, user: { name: '', avatar: null } });


    // 获取用户信息
    const getUserInfo = async () => {
        let userInfo = await Storage.get('userInfo')
        console.log('userInfouserInfo:', userInfo)
        if (userInfo) {
            setUserInfo(userInfo)
            let prevItems = param.query.map(item => {
                if (item.fieldName == 'sendUserId') {
                    return { ...item, value: userInfo.id }
                }
                return { ...item }
            })

            setParam({ ...param, query: prevItems });
            if (route.params && !route.params.isGroup) {
                apiPostChat(Api.chat.viewGet, { toUserId: route.params.toUserId });
            }

            const historys = await history(route.params.toUserId, userInfo, param);
            setMessages(historys);
            initWebsocket(userInfo)
        } else {
            Storage.clear().then(() => {
                navigation.navigate('Login')
            })
        }
    }

    //初始化websocket
    const initWebsocket = (userInfo) => {
        console.log('聊天列表服务器已进入')
        connection = null;
        // connection = new WebSocket('wss://oa.sxqsst.cn/message/mobile/' + userInfo.id)
        connection = new WebSocket(`wss://aichatws.ewsoftware.cn/chat/user/receiver?id=1a1339dc-5544-4199-b7b4-f7647cd71a9a_c266978c-1931-45b5-8790-4a7b10b44cb7`)
        connection.onopen = (event) => {
            // console.log(event)
            // setConnectStatus(true)
            connectStatus = true;
            console.log("聊天列表服务器已连接");

        }
        connection.onmessage = function (event) {
            console.log("ws:", event.data)
            // let data = JSON.parse(event.data)


            // that.list.push(JSON.parse(event.data));
        }
        //连接断开
        connection.onclose = (event) => {
            console.log('onClose:', event)
            // setConnectStatus(false);
            connectStatus = false;
            console.log("聊天列表连接已断开！")
            setTimeout(() => {

                initWebsocket(userInfo);
            }, 100);
        }
        connection.onerror = (event) => {
            console.log(event);
            //  setConnectStatus(false);
            //  connectStatus=false
            console.log("聊天列表服务连接异常")
            // setTimeout(()=>{
            //     initWebsocket();
            // },1000);
        }
    }


    const [options, setOptions] = useState([
        '置顶',
        '删除',
        '不显示',
        '取消',
    ]);

    const showActionSheet = (id) => {
        ActionSheet.showActionSheetWithOptions({
            options: options,
            cancelButtonIndex: options.length - 1,
            destructiveButtonIndex: 1,
            title: '',
            message: '',
        },
            (buttonIndex) => {
                if (buttonIndex === 0) {
                    Toast.info(id)
                }
            });
    };

    // const Item = ({ item, index }) => {
    //     const [it, setIt] = useState({ ...item });

    //     return (
    //         <View>
    //             <Text style={{ color: '#A5A6A5', textAlign: 'center' }}>2024-10-11</Text>
    //             {index % 2 == 0 && <View style={{ padding: 15, flexDirection: "row" }}>
    //                 <TouchableOpacity onPress={() => {
    //                     navigation.navigate('ContactInfo', { id: '1a1339dc-5544-4199-b7b4-f7647cd71a9a' })
    //                 }}>
    //                     <Surname name={"张科学"} type='first' width={45} height={45} fontSize={18} backgroundColor={index % 2 == 0 ? '#007BF6' : '#17CA6B'}></Surname>
    //                 </TouchableOpacity>

    //                 <TouchableOpacity onLongPress={() => { showActionSheet(item.id) }} style={{ marginLeft: 10, justifyContent: 'center', paddingHorizontal: 10, backgroundColor: 'white', borderRadius: 8 }}>

    //                     <Text style={{ fontSize: 15, lineHeight: 20, color: '#101010', textAlign: 'center', }}>{'您有新的消息您消息您有新'}</Text>

    //                 </TouchableOpacity>
    //             </View>
    //             }
    //             {index % 2 == 1 && <View style={{ padding: 15, flexDirection: "row", justifyContent: 'flex-end' }}>
    //                 <TouchableOpacity onLongPress={() => { showActionSheet(item.id) }} style={{ marginRight: 10, justifyContent: 'center', backgroundColor: '#CBE5F9', borderRadius: 8 }}>
    //                     <Text style={{ fontSize: 15, padding: 10, lineHeight: 20, maxWidth: Dimensions.get('screen').width * 0.7, color: '#101010' }}>{'您有新的消息您消息您有新您有新的消息您消息您有新您有新的消息您消息您有新'}</Text>
    //                 </TouchableOpacity>
    //                 <TouchableOpacity onPress={() => {
    //                     navigation.navigate('ContactInfo', { id: '1a1339dc-5544-4199-b7b4-f7647cd71a9a' })
    //                 }}>
    //                     <Surname name={"张科学"} type='first' width={45} height={45} fontSize={18} backgroundColor={index % 2 == 0 ? '#007BF6' : '#17CA6B'}></Surname>
    //                 </TouchableOpacity>
    //             </View>}
    //         </View>
    //     )
    // }

    // const [isRecording, setIsRecording] = useState(false);
    // const [recordingTime, setRecordingTime] = useState(0);

    // const startRecord = async () => {
    //     try {
    //         setRecordingTime(0);
    //         const result = await audioRecorderPlayer.startRecorder();
    //         filePath = result;
    //         setIsRecording(true);

    //         audioRecorderPlayer.addRecordBackListener((e) => {
    //             // this.setState({
    //             //   recordSecs: e.currentPosition,
    //             //   recordTime: this.,
    //             // });
    //             setRecordingTime(audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)).split(":")[1])
    //             return;
    //         });
    //     } catch (error) {
    //         console.error(error);
    //         Alert.alert('录音失败', error.message);
    //     }
    // };

    // const stopRecordAndUpload = async () => {

    //     if (isRecording) {
    //         try {
    //             const result = await audioRecorderPlayer.stopRecorder();
    //             audioRecorderPlayer.removeRecordBackListener();
    //             console.log(result);
    //             uploadAudio(filePath);
    //         } catch (error) {
    //             console.error(error);
    //             Alert.alert('停止录音失败', error.message);
    //         } finally {
    //             setIsRecording(false);
    //             setRecordingTime(0);
    //         }
    //     }
    // };

    // const uploadAudio = async (filePath) => {
    //     try {
    //         //   const formData = new FormData();
    //         //   formData.append('audio', {
    //         //     uri: filePath,
    //         //     type: 'audio/m4a', // 根据实际情况设置
    //         //     name: 'voice_message.m4a',
    //         //   });

    //         //   const response = await axios.post('YOUR_SERVER_UPLOAD_URL', formData, {
    //         //     headers: {
    //         //       'Content-Type': 'multipart/form-data',
    //         //     },
    //         //   });
    //         //   console.log('上传成功:', response.data);
    //         Alert.alert('上传成功');
    //     } catch (error) {
    //         console.error('上传失败:', error);
    //         Alert.alert('上传失败', error.message);
    //     }
    // };
    // const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    // const handleSendMessage = () => {
    //     if (text.trim()) {
    //         // setMessages([...messages, { text, id: messages.length }]);
    //         // setText('');
    //     }
    // };

    const handleEmojiSelect = (emoji) => {
        //   setText(prevText => prevText + emoji.native);
    };

    // const renderItem = ({ item, index }) => (

    //     <Item item={item} index={index} />
    // );
    // const [text, setText] = useState('');
    // const [inputType, setInputType] = useState(0);
    //     return (
    //         <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
    //             <TouchableOpacity onPress={() => { 
    //                 Keyboard.dismiss();
    //                 setShowEmojiPicker(false);
    //                 }} activeOpacity={1} style={{ flex: 1, activeOpacity: 1 }}>


    //                 {isInit && <MyListView
    //                     style={styles.flatListBox}
    //                     // separatorStyle={styles.separator}
    //                     renderItem={renderItem}
    //                     setParam={setParam}
    //                     param={param}
    //                     requsetUrl={Api.message.typeList}
    //                 >

    //                 </MyListView>}
    //                 <KeyboardAvoidingView behavior={Platform.OS == 'ios' ? 'position' : 'height'}
    //                     keyboardVerticalOffset={Platform.OS == 'ios' ? 88 : 0}>
    //                     <View style={{ backgroundColor: '#F6F6F6', flexDirection: 'row', alignItems: 'center' }}>
    //                         {inputType == 0 && <TouchableOpacity onPress={() => { setInputType(1) }}><Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue6b5'}</Text></TouchableOpacity>}
    //                         {inputType == 1 && <TouchableOpacity onPress={() => { setInputType(0) }}><Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue6b6'}</Text></TouchableOpacity>}

    //                         {inputType == 0 && <TextInput placeholder={''}
    //                             style={styles.input}
    //                             autoFocus={false}
    //                             onFocus={()=>{
    //                                 setShowEmojiPicker(false)
    //                             }}
    //                             clearButtonMode='while-editing'
    //                             returnKeyType='send'
    //                             value={text}
    //                             placeholderTextColor="#999999"
    //                             underlineColorAndroid='transparent'// 下划线透明
    //                             onSubmitEditing={(val) => {
    //                                 console.log(val.nativeEvent.text)
    //                                 Toast.info("发送：" + val.nativeEvent.text);
    //                                 setText("");

    //                             }}
    //                             onChangeText={(val) => {
    //                                 setText(val);

    //                             }}
    //                         />}
    //                         {inputType == 1 && <TouchableOpacity
    //                             onPressIn={(event) => {
    //                                 startRecord();
    //                                 event.persist(); // 保持事件对象，防止在异步回调中失效
    //                             }}
    //                             onPressOut={(event) => stopRecordAndUpload()}
    //                             style={[styles.button, isRecording && styles.recordingButton]}>
    //                             <Text>
    //                                 {isRecording ? `正在录音... (${recordingTime}s)` : '按住说话'}
    //                             </Text>
    //                         </TouchableOpacity>}
    //                         {/* <TouchableOpacity onPress={() => {
    //                             Keyboard.dismiss()
    //                             setShowEmojiPicker(true);
    //                         }}>
    //                             <Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 33, padding: 5, paddingRight: 3 }}>{'\ue6cf'}</Text>
    //                         </TouchableOpacity> */}
    //                         <Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 33, padding: 5 }}>{'\ue665'}</Text>




    //                     </View>
    //                 </KeyboardAvoidingView>
    //                 {/* {showEmojiPicker && 
    //                 <View style={{ flex: 1 }}>
    //                     <EmojiBoard
    //                         showBoard={showEmojiPicker}
    //                         onEmojiSelected={(emoji) => { }}
    //                         onClick={() => { }}
    //                         onClose={() => { }} // 当关闭选择器时调用
    //                     />
    //                 </View>
    //                 } */}
    //             </TouchableOpacity>
    //         </SafeAreaView>
    //     )
    // }

    const [messages, setMessages] = useState([])

    const onSend = useCallback((messages = []) => {
        setMessages(previousMessages =>
            GiftedChat.append(previousMessages, messages),
        )
        console.log(messages)

        //群聊
        if (route.params && route.params.isGroup) {
            const param = { content: messages[0].text, groupId: route.params.toUserId, msgType: 'TEXT' };
            console.log(param)
            apiPostChat(Api.chat.groupSend, param)
        }
        //单聊
        if (route.params && !route.params.isGroup) {
            const param = { content: messages[0].text, toUserId: route.params.toUserId, msgType: 'TEXT' };
            console.log(param)
            apiPostChat(Api.chat.send, param)
        }

    }, [])
    const renderSend = useCallback((props) => {
        return (
            <Send {...props} containerStyle={{ justifyContent: 'center', paddingHorizontal: 10 }}>
                {/* <MaterialIcons size={30} color={'tomato'} name={'send'} /> */}
                <View style={{backgroundColor:"#007BF6",paddingHorizontal:10,paddingVertical:8,borderRadius:5}}>
                <Text style={{ fontSize: 16, color: 'white' }}>发送</Text>
                </View>
              
                {/* <Button text='发送' onPress={()=>{}} style={{paddingHorizontal:20,paddingVertical:10}} ></Button> */}
            </Send>
        )
    }, [])

    // 自定义renderAvatar函数
    const renderAvatar = (props) => {
        const { currentMessage } = props;
        const { user } = currentMessage;

        // 根据用户信息确定头像的显示方式
        // if (user.avatar) {
        //   return (
        //     <Image
        //       source={{ uri: user.avatar }}
        //       style={{ width: 40, height: 40, borderRadius: 20 }}
        //     />
        //   );
        // }
        // // 默认头像
        // return (
        //   <Image
        //     source={require('./default-avatar.png')}
        //     style={{ width: 40, height: 40, borderRadius: 20 }}
        //   />
        // );
        return (
            <TouchableOpacity style={{ marginBottom: 15 }} onPress={() => {
                navigation.navigate('ContactInfo', { id: user._id })
            }}>
                <Surname name={user.name} avatarUrl={user.avatar} type='first' width={47} height={47} fontSize={18} backgroundColor={'#007BF6'}></Surname>
            </TouchableOpacity>


        );
    };


    const renderSystemMessage = useCallback(props => {
        return (
            <SystemMessage
                {...props}
                containerStyle={{
                    marginBottom: 15,
                }}
                textStyle={{
                    fontSize: 14,
                }}
            />
        )
    }, [])

    const renderBubble = (props) => {
        const { currentMessage, previousMessage, nextMessage } = props;
        let leftColor='white'
        let leftFontSize=14
        let leftFontColor='#101010'
        if(currentMessage.user._id=='sys'){
            leftColor='';
            leftFontSize=12
            leftFontColor='#666'
        }
        return (
            <View>


                {/* <Text style={styles.timeText}>
                        {format(currentMessage.createdAt,'HH:mm')}
                    </Text> */}
                <Bubble
                    {...props}
                    textStyle={{
                        left: {
                            color: leftFontColor,
                            fontSize:leftFontSize,
                        },
                        right: {
                            color: '#101010',
                        },
                    }}
                    wrapperStyle={{
                        left: {
                            backgroundColor:leftColor,
                            borderRadius: 8, // 设置接收消息的气泡圆角
                        },
                        right: {
                            backgroundColor: '#CBE5F9',
                            borderRadius: 8, // 设置接收消息的气泡圆角
                            marginBottom: 15
                        },
                    }}
                />
            </View>
        );
    };
    // 加载更多消息的函数
    const [showLoading, setShowLoading] = useState(true);
    const loadMoreMessages = async () => {
        // 这里应该是调用后端API获取更多消息的逻辑
        // 假设我们有一个函数叫 fetchMoreMessages，它返回更多消息


        const params = {
            'page': param.page + 1,
            "size": param.size,
            "query": param.query
        }
        console.log('ddddddddd', params)

        const moreMessages = await history(route.params.toUserId, userInfo, params);
        if (moreMessages.length > 0) {

            setParam(params)
        } else {
            if (params.page > 2 && showLoading) {
                setShowLoading(false);
                Toast.info("已加载全部数据");
            }

        }
        // const moreMessages=[
        //     {
        //         _id: new Date().getTime(),
        //         text: '你哈皮吗'+new Date().getTime(),
        //         createdAt: new Date('2024-10-11 11:11'),
        //         user: {
        //           _id: userInfo.id,
        //           name: userInfo.user.name,
        //         avatar: userInfo.user.avatar,
        //         },
        //       }
        // ]
        setMessages(prevMessages => GiftedChat.prepend(prevMessages, moreMessages));
    };

    // 检查用户是否滚动到了顶部
    const isCloseToTop = ({ layoutMeasurement, contentOffset, contentSize }) => {
        const paddingToTop = 80;
        return contentSize.height - layoutMeasurement.height - paddingToTop <= contentOffset.y;
    };
    const onSendFromUser = useCallback(
        (messages) => {
            const createdAt = new Date()
            const messagesToUpload = messages.map(message => ({
                ...message,
                user,
                createdAt,
                _id: Math.round(Math.random() * 1000000),
            }))

            onSend(messagesToUpload)
        },
        [onSend]
    )
    const renderCustomActions = useCallback(
        props =>
            Platform.OS === 'web'
                ? null
                : (
                    //   <CustomActions {...props} onSend={onSendFromUser} />
                    <TouchableOpacity style={{}}>
                               {/* <Image source={require('../../../../assets/img/kaoqin.png')} style={{ width: 25, height: 25 }} /> */}
                               <Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 33, }}>{'\ue665'}</Text>
                            </TouchableOpacity>
                ),
        [onSendFromUser]
    )
    const renderTime = (props) => {
        return (
            <Text style={styles.timeText}>
                {format(props.currentMessage.createdAt, 'HH:mm')}
            </Text>
        );
    };

    const renderInputToolbar = (props) => {
        return (
          <InputToolbar
            {...props}
            containerStyle={{
              backgroundColor: 'white',
              borderRadius: 8,
              padding: 10,
              height:50,
            //   marginBottom: 10,
            }}
            primaryStyle={{ flex: 1, alignItems: 'center' }}
          />
        );
      };
    //   const renderAccessory = () => {
    //     return (
    //       <View style={{  }}>
    //         {/* <TouchableOpacity>
    //           <Image source={require('../../../../assets/img/kaoqin.png')} style={{ width: 25, height: 25 }} />
    //         </TouchableOpacity>
    //         <TouchableOpacity>
    //           <Image source={require('../../../../assets/img/kaoqin.png')} style={{ width: 25, height: 25 }} />
    //         </TouchableOpacity>
    //         <TouchableOpacity>
    //           <Image source={require('../../../../assets/img/kaoqin.png')} style={{ width: 25, height: 25 }} />
    //         </TouchableOpacity> */}
    //       </View>
    //     );
    //   };
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>


            {userInfo.id && <GiftedChat
                messages={messages}
                timeFormat={'HH:mm'}
                dateFormat='YYYY-MM-DD'
                placeholder={'请输入文字'}
                locale='zh-CN'
                // alwaysShowSend={true}
                //  inverted={false}
                // renderAvatarOnTop={true}
                // alignTop={true}
                showAvatarForEveryMessage={true}
                onSend={messages => onSend(messages)}
                user={{
                    // _id: userInfo.id,
                    _id: 'c266978c-1931-45b5-8790-4a7b10b44cb7',

                    name: userInfo.name,
                    avatar: userInfo.avatar,
                }}
                renderSend={renderSend}
                renderTime={renderTime}
                onLongPress={(message) => {
                    showActionSheet(message.id)
                }}
                renderAvatar={renderAvatar}
                renderBubble={renderBubble}
                showUserAvatar={true}
                // keyboardShouldPersistTaps='always'
                renderSystemMessage={renderSystemMessage}
                listViewProps={{
                    scrollEventThrottle: 400,
                    onScroll: ({ nativeEvent }) => {
                        if (isCloseToTop(nativeEvent)) {
                            loadMoreMessages();
                        }
                    }
                }}
                renderInputToolbar={renderInputToolbar}
                //   renderInputToolbar={(props) => (
                //     <InputToolbar {...props}>
                //       <View style={styles.inputContainer}>
                //         <View style={styles.attachmentButtons}>
                //           <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
                //             <Text>🖼️</Text>
                //           </TouchableOpacity>
                //           <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
                //             <Text>📸</Text>
                //           </TouchableOpacity>
                //           <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
                //             <Text>📁</Text>
                //           </TouchableOpacity>
                //         </View>
                //         <View style={styles.textInputContainer}>
                //           {props.children}
                //         </View>
                //       </View>
                //     </InputToolbar>
                //   )}
                // renderAccessory={renderAccessory} 
                renderActions={renderCustomActions}
            //   renderActions={(props) => (
            //     <View style={styles.actionsContainer}>
            //       <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
            //         <Text>🖼️</Text>
            //       </TouchableOpacity>
            //       <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
            //         <Text>📸</Text>
            //       </TouchableOpacity>
            //       <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
            //         <Text>📁</Text>
            //       </TouchableOpacity>
            //     </View>
            //   )}
            />

            }
        </SafeAreaView>


    )
}

export default ChatInfo

const styles = StyleSheet.create({
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionsCoinputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    attachmentButtons: {
        flexDirection: 'row',
        marginRight: 10,
    },
    attachmentButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 5,
    },
    textInputContainer: {
        flex: 1,
    }, ntainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 10,
    },
    attachmentButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendButtonText: {
        color: '#fff',
    },

    flatListBox: {
        paddingBottom: 30,
        flex: 1
    },
    separator: {
        height: 1,
        marginHorizontal: 20,
        backgroundColor: '#EAEAEA'
    },
    input: {
        height: 48,
        width: Dimensions.get('screen').width * 0.7,
        borderColor: '#F0F0F0',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        color: '#101010',
    },
    button: {
        padding: 15,
        width: Dimensions.get('screen').width * 0.7,
        backgroundColor: 'white',
        borderRadius: 5,
        alignItems: 'center'
    },
    recordingButton: {
        backgroundColor: '#17CA6B',

    },
    bubleWrapper: {
        // justifyContent: 'center', // 使时间文本居中
        // alignItems: 'center', // 使时间文本居中
        marginHorizontal: 10,
        backgroundColor: 'red',
        width: Dimensions.get('screen').width * 0.7
    },
    timeText: {
        fontSize: 12,
        color: 'gray',
        marginBottom: 5, // 时间文本与气泡的间距
        marginHorizontal: 10


    },
})
