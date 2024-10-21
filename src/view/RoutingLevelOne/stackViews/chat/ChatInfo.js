import { Alert, Dimensions, Keyboard, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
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
// import EmojiBoard from 'react-native-emoji-board';
const audioRecorderPlayer = new AudioRecorderPlayer();
let filePath;
/**
/**
 * 聊天详情
 * @returns 
 */
const ChatInfo = ({ navigation, route }) => {

    useEffect(() => {
        if (route && route.params && route.params.title) {
            navigation.setOptions({
                title: route.params.title, headerRight: () => (
                    <View>
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate('ChatInfoDetail', { userInfo: userInfo, chatId: '' });
                            }}
                        >
                            <Text style={{ color: '#101010', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue68f'}</Text>
                        </TouchableOpacity>
                    </View>
                ),
            });
        }

    }, []);
    const [isInit, setIsInit] = useState(false);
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
                if (item.fieldName == 'sendUserId') {
                    return { ...item, value: userInfo.id }
                }
                return { ...item }
            })
            setParam({ ...param, query: prevItems });
            setIsInit(true);
        } else {
            Storage.clear().then(() => {
                navigation.navigate('Login')
            })
        }
    }
    const [param, setParam] = useState({
        page: 1,
        size: 10,
        query: [{
            "operator": "EQ",
            "fieldName": "messageType",
            "value": 'gongshi'
        },
        {
            "operator": "LIKE",
            "fieldName": "content",
            "value": null
        },
        {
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

    const Item = ({ item, index }) => {
        const [it, setIt] = useState({ ...item });

        return (
            <View>
                <Text style={{ color: '#A5A6A5', textAlign: 'center' }}>2024-10-11</Text>
                {index % 2 == 0 && <View style={{ padding: 15, flexDirection: "row" }}>
                    <TouchableOpacity onPress={() => {
                        navigation.navigate('ContactInfo', { id: '1a1339dc-5544-4199-b7b4-f7647cd71a9a' })
                    }}>
                        <Surname name={"张科学"} type='first' width={45} height={45} fontSize={18} backgroundColor={index % 2 == 0 ? '#007BF6' : '#17CA6B'}></Surname>
                    </TouchableOpacity>

                    <TouchableOpacity onLongPress={() => { showActionSheet(item.id) }} style={{ marginLeft: 10, justifyContent: 'center', paddingHorizontal: 10, backgroundColor: 'white', borderRadius: 8 }}>

                        <Text style={{ fontSize: 15, lineHeight: 20, color: '#101010', textAlign: 'center', }}>{'您有新的消息您消息您有新'}</Text>

                    </TouchableOpacity>
                </View>
                }
                {index % 2 == 1 && <View style={{ padding: 15, flexDirection: "row", justifyContent: 'flex-end' }}>
                    <TouchableOpacity onLongPress={() => { showActionSheet(item.id) }} style={{ marginRight: 10, justifyContent: 'center', backgroundColor: '#CBE5F9', borderRadius: 8 }}>
                        <Text style={{ fontSize: 15, padding: 10, lineHeight: 20, maxWidth: Dimensions.get('screen').width * 0.7, color: '#101010' }}>{'您有新的消息您消息您有新您有新的消息您消息您有新您有新的消息您消息您有新'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => {
                        navigation.navigate('ContactInfo', { id: '1a1339dc-5544-4199-b7b4-f7647cd71a9a' })
                    }}>
                        <Surname name={"张科学"} type='first' width={45} height={45} fontSize={18} backgroundColor={index % 2 == 0 ? '#007BF6' : '#17CA6B'}></Surname>
                    </TouchableOpacity>
                </View>}
            </View>
        )
    }

    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);

    const startRecord = async () => {
        try {
            setRecordingTime(0);
            const result = await audioRecorderPlayer.startRecorder();
            filePath = result;
            setIsRecording(true);

            audioRecorderPlayer.addRecordBackListener((e) => {
                // this.setState({
                //   recordSecs: e.currentPosition,
                //   recordTime: this.,
                // });
                setRecordingTime(audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)).split(":")[1])
                return;
            });
        } catch (error) {
            console.error(error);
            Alert.alert('录音失败', error.message);
        }
    };

    const stopRecordAndUpload = async () => {

        if (isRecording) {
            try {
                const result = await audioRecorderPlayer.stopRecorder();
                audioRecorderPlayer.removeRecordBackListener();
                console.log(result);
                uploadAudio(filePath);
            } catch (error) {
                console.error(error);
                Alert.alert('停止录音失败', error.message);
            } finally {
                setIsRecording(false);
                setRecordingTime(0);
            }
        }
    };

    const uploadAudio = async (filePath) => {
        try {
            //   const formData = new FormData();
            //   formData.append('audio', {
            //     uri: filePath,
            //     type: 'audio/m4a', // 根据实际情况设置
            //     name: 'voice_message.m4a',
            //   });

            //   const response = await axios.post('YOUR_SERVER_UPLOAD_URL', formData, {
            //     headers: {
            //       'Content-Type': 'multipart/form-data',
            //     },
            //   });
            //   console.log('上传成功:', response.data);
            Alert.alert('上传成功');
        } catch (error) {
            console.error('上传失败:', error);
            Alert.alert('上传失败', error.message);
        }
    };
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const handleSendMessage = () => {
        if (text.trim()) {
            // setMessages([...messages, { text, id: messages.length }]);
            // setText('');
        }
    };

    const handleEmojiSelect = (emoji) => {
        //   setText(prevText => prevText + emoji.native);
    };

    const renderItem = ({ item, index }) => (

        <Item item={item} index={index} />
    );
    const [text, setText] = useState('');
    const [inputType, setInputType] = useState(0);
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <TouchableOpacity onPress={() => { 
                Keyboard.dismiss();
                setShowEmojiPicker(false);
                }} activeOpacity={1} style={{ flex: 1, activeOpacity: 1 }}>


                {isInit && <MyListView
                    style={styles.flatListBox}
                    // separatorStyle={styles.separator}
                    renderItem={renderItem}
                    setParam={setParam}
                    param={param}
                    requsetUrl={Api.message.typeList}
                >

                </MyListView>}
                <KeyboardAvoidingView behavior={Platform.OS == 'ios' ? 'position' : 'height'}
                    keyboardVerticalOffset={Platform.OS == 'ios' ? 88 : 0}>
                    <View style={{ backgroundColor: '#F6F6F6', flexDirection: 'row', alignItems: 'center' }}>
                        {inputType == 0 && <TouchableOpacity onPress={() => { setInputType(1) }}><Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue6b5'}</Text></TouchableOpacity>}
                        {inputType == 1 && <TouchableOpacity onPress={() => { setInputType(0) }}><Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue6b6'}</Text></TouchableOpacity>}

                        {inputType == 0 && <TextInput placeholder={''}
                            style={styles.input}
                            autoFocus={false}
                            onFocus={()=>{
                                setShowEmojiPicker(false)
                            }}
                            clearButtonMode='while-editing'
                            returnKeyType='send'
                            value={text}
                            placeholderTextColor="#999999"
                            underlineColorAndroid='transparent'// 下划线透明
                            onSubmitEditing={(val) => {
                                console.log(val.nativeEvent.text)
                                Toast.info("发送：" + val.nativeEvent.text);
                                setText("");

                            }}
                            onChangeText={(val) => {
                                setText(val);

                            }}
                        />}
                        {inputType == 1 && <TouchableOpacity
                            onPressIn={(event) => {
                                startRecord();
                                event.persist(); // 保持事件对象，防止在异步回调中失效
                            }}
                            onPressOut={(event) => stopRecordAndUpload()}
                            style={[styles.button, isRecording && styles.recordingButton]}>
                            <Text>
                                {isRecording ? `正在录音... (${recordingTime}s)` : '按住说话'}
                            </Text>
                        </TouchableOpacity>}
                        {/* <TouchableOpacity onPress={() => {
                            Keyboard.dismiss()
                            setShowEmojiPicker(true);
                        }}>
                            <Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 33, padding: 5, paddingRight: 3 }}>{'\ue6cf'}</Text>
                        </TouchableOpacity> */}
                        <Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 33, padding: 5 }}>{'\ue665'}</Text>




                    </View>
                </KeyboardAvoidingView>
                {/* {showEmojiPicker && 
                <View style={{ flex: 1 }}>
                    <EmojiBoard
                        showBoard={showEmojiPicker}
                        onEmojiSelected={(emoji) => { }}
                        onClick={() => { }}
                        onClose={() => { }} // 当关闭选择器时调用
                    />
                </View>
                } */}
            </TouchableOpacity>
        </SafeAreaView>
    )
}

export default ChatInfo

const styles = StyleSheet.create({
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
        color:'#101010',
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
})