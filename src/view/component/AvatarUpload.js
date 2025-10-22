import { StyleSheet, Text, TouchableOpacity, View, Dimensions, Alert, Linking, Platform } from 'react-native'
import React, { useEffect, useState } from 'react'
import ImageCropPicker from 'react-native-image-crop-picker'
import { checkCameraPermission, upLoadFile } from './upLoadFile'
import { Image } from 'react-native-animatable';
import Modal from 'react-native-modal';
import Toast, { useToast } from 'react-native-toast-hybrid';
import Api from '../../request/api/Api';
import { apiPost } from '../../request/http';
import RNPermissions, { PERMISSIONS, RESULTS } from 'react-native-permissions';

export const getSurname = (str) => {
    let surname = str.substring(0, 1)
    return surname
}

const AvatarUpload = ({ propUserInfo, onToReUpdateInfo }) => {
    const [userName, setUserName] = useState('')
    const [avatarFile, setAvatarFile] = useState('')
    const [selectValue, setSelectedValue] = useState('');
    const [isPickerVisible, setIsPickerVisible] = useState(false);
    const toast = useToast();
    const showDatePicker = () => {
        setIsPickerVisible(true);
    };
    const hideDatePicker = () => {
        setIsPickerVisible(false);
    };
    const [items, setItems] = useState([
        { label: '选择图库', value: 'imageLibrary' },
        { label: '选择相机', value: 'camera' }
    ])
    useEffect(() => {
        if (propUserInfo) {
            setAvatarFile(propUserInfo.user.avatar)
            setUserName(propUserInfo.user.name)
        }
    }, [propUserInfo])

    // 更新头像
    const updateEditAvatar = (avatar) => {
        let updateData = { ...propUserInfo }
        updateData.avatar = avatar
        apiPost(Api.my.avatarUpdate, updateData).then(res => {
            console.log('更新：', res)
            if (res.data.success) {
                onToReUpdateInfo()
                setAvatarFile(avatar)
                toast.info("头像更新成功")
            } else {
                Alert.alert('提示', '更新失败', [
                    {
                        text: '确定',
                        onPress: () => { },
                        style: 'default',
                    },
                ]);
            }
        })
    }

    /**
     *
     * @param {string} path
     * @returns {string|undefined} fileName 文件名称
     */
    const getFileName = (path) => {
        // 考虑到URL和文件系统中的路径分隔符可能不同，这里我们使用正则表达式来匹配它们
        // 正则表达式中的[\/\\]匹配`/`或`\\`
        var fileName = path.split(/[\/\\]/).pop();
        // 如果路径以分隔符结束（比如"/path/to/directory/"），pop()将返回空字符串，所以需要检查
        if (fileName === '') {
            // 在这种情况下，你可能需要返回上一个部分作为"目录名"（如果这是你想要的话）
            // 或者可以抛出一个错误，因为路径似乎是不完整的
            // 这里我们简单返回undefined表示没有文件名
            return undefined;
        }
        return fileName;
    }
    // 调用图片库
    /**
     *
     * @param {boolean} cropit 裁剪
     * @param {boolean} circular 圆形
     * @param {*} mediaType
     */
    const pickSingle = (cropit, circular = false, mediaType) => {
        ImageCropPicker.openPicker({
            width: 200,
            height: 200,
            cropping: cropit,
            cropperCircleOverlay: circular,
            sortOrder: 'none',
            compressImageMaxWidth: 1000,
            compressImageMaxHeight: 1000,
            compressImageQuality: 1,
            cropperChooseText: '选择',
            cropperCancelText: '取消',
            compressVideoPreset: 'MediumQuality',
            includeExif: true,
            cropperStatusBarColor: 'white',
            cropperToolbarColor: 'white',
            cropperActiveWidgetColor: 'white',
            cropperToolbarWidgetColor: '#3498DB',
        })
            .then(async (image) => {
                console.log('received image', image);
                let fileName = getFileName(image.path)
                let fileInfo = {
                    name: fileName,
                    type: image.mime,
                    size: image.size,
                }
                let formData = new FormData();
                image.name = fileName
                image.fileName = fileName
                image.fileSize = image.size
                image.uri = image.path
                image.type = image.mime
                formData.append('file', image)
                console.log('111111111', [{ formData: formData, file: fileInfo }]);
                let forms = { formData: formData, file: fileInfo }
                await fileUploadHandle(forms);
            })
            .catch((e) => {
                console.log(e);
                // Alert.alert(e.message ? e.message : e);
            });
    }
    //调用相机
    const pickSingleWithCamera = async (cropping, mediaType = 'photo') => {

        const permition = Platform.OS == 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA
        const granted = await checkCameraPermission(permition);
        console.log('检查权限：', granted);
        if (!granted) {
            if (Platform.OS == 'ios') {
                // 请求权限
                RNPermissions.request(permition).then(result => {
                    console.log("权限：", result)
                    // 用户可能在此处更改了权限设置
                    if (result != 'granted') {
                        Alert.alert('提示', '相机未授权,请到系统设置中授权', [{ text: '取消', onPress: () => { } }, { text: '前往', onPress: () => { Linking.openSettings() } }])
                    } else {
                        // setGranded(true);
                        // navigation.replace('ScanScreen', { from: pageFrom });
                    }
                });
            } else {
                Alert.alert("提示", "为了文件上传或扫码识别，请允许此应用访问您的相机", [
                    { text: '取消', onPress: () => console.log('取消') },
                    {
                        text: '确认', onPress: () => {

                            // 请求权限
                            RNPermissions.request(permition).then(result => {
                                console.log("权限：", result)
                                // 用户可能在此处更改了权限设置
                                if (result != 'granted') {
                                    Alert.alert('提示', '相机未授权,请到系统设置中授权', [{ text: '取消', onPress: () => { } }, { text: '前往', onPress: () => { Linking.openSettings() } }])
                                } else {
                                    // setGranded(true);
                                    // navigation.replace('ScanScreen', { from: pageFrom });
                                }
                            });
                        },
                    }

                ])
            }
        }

        ImageCropPicker.openCamera({
            cropping: cropping,
            width: 200,
            height: 200,
            includeExif: true,
            mediaType,
        })
            .then(async (image) => {
                console.log('received image', image);
                console.log('received image', image);
                let fileName = getFileName(image.path)
                let fileInfo = {
                    name: fileName,
                    type: image.mime,
                    size: image.size,
                }
                let formData = new FormData();
                image.name = fileName
                image.fileName = fileName
                image.fileSize = image.size
                image.uri = image.path
                image.type = image.mime
                formData.append('file', image)
                console.log('111111111', [{ formData: formData, file: fileInfo }]);
                let forms = { formData: formData, file: fileInfo }
                await fileUploadHandle(forms);
            })
            .catch((e) => console.log(e));
    }

    // 上传文件
    const fileUploadHandle = async (selectDatas) => {
        toast.loading("文件上传中");
        let item = selectDatas;
        console.log('文件上传中--------', JSON.stringify(selectDatas))
        const data = await upLoadFile(selectDatas.formData);
        console.log('----------', data);
        if (data.status == 'success') {
            let file = data.result.file
            // 更新用户信息
            updateEditAvatar(file)

        } else {
            Alert.alert('提示', '上传失败', [
                {
                    text: '确定',
                    onPress: () => { },
                    style: 'default',
                },
            ]);
        }

        setIsPickerVisible(false)
        toast.hide();

    };

    // 上传图片
    return (
        <View>
            <TouchableOpacity onPress={() => { setIsPickerVisible(true) }}>
                <View style={{ width: 45, height: 45, borderRadius: 6, overflow: 'hidden' }}>
                    {
                        avatarFile ?
                            <Image style={{ width: 45, height: 45 }} source={{ uri: avatarFile }} />
                            : <View style={styles.surname}><Text style={{ color: 'white', fontSize: 20 }}>{getSurname(userName)}</Text></View>
                    }
                </View>
            </TouchableOpacity>

            <Modal isVisible={isPickerVisible} onBackdropPress={hideDatePicker} style={{ margin: 0 }}>
                <View style={{ backgroundColor: '#fff', borderRadius: 8, padding: 0, position: 'absolute', bottom: 0, right: 0, left: 0 }}>
                    <View style={{ alignItems: "center", justifyContent: 'center', marginHorizontal: 30, paddingBottom: 20 }} >
                        {
                            items.length > 0 && items.map(item => {
                                return <TouchableOpacity style={{
                                    width: Dimensions.get('window').width - 60,
                                    alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed', borderBottomColor: "#eee", borderBottomWidth: 1, padding: 20
                                }} key={item.value} onPress={() => {
                                    console.log("adddddd", item)
                                    if (item.value == 'imageLibrary') {
                                        pickSingle(true, false)
                                    } else if (item.value == 'camera') {
                                        pickSingleWithCamera(true)
                                    }
                                }} >
                                    <Text style={{ fontSize: 18, textAlign: 'center' }}>{item.label}</Text>
                                </TouchableOpacity>
                            })
                        }
                        <TouchableOpacity style={{
                            width: Dimensions.get('window').width - 60,
                            alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed',
                            borderBottomColor: "#eee", borderBottomWidth: 1, padding: 15
                        }} key={'cancel'} onPress={() => {
                            // setIsDatePickerVisible(false)
                            hideDatePicker();
                        }
                        } >
                            <Text style={{ fontSize: 16, color: '#007EFF', textAlign: 'center' }}>取消</Text>


                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default AvatarUpload

const styles = StyleSheet.create({
    surname: {
        width: 45,
        height: 45,
        lineHeight: 45,
        backgroundColor: '#007BF6',
        color: "#fff",
        borderRadius: 4,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
    },
})
