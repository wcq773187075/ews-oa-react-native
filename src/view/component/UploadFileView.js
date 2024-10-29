import { Alert, Platform, StyleSheet, Text, TouchableOpacity, View, Image, NativeEventEmitter, NativeModules ,Linking,} from 'react-native'
import React, { useEffect, useState } from 'react'
import FormSelectItem from './FormSelectItem';
import {
    upLoadFile,
    getCameraOrImage,
    getFile,
} from '../component/upLoadFile';
import RNFetchBlob from 'rn-fetch-blob';
import FileViewer from "react-native-file-viewer";
import DetailItem from './DetailItem';
import { useToast } from 'react-native-toast-hybrid';
import RNPermissions, { PERMISSIONS, RESULTS } from 'react-native-permissions';
const UploadFileView = ({ onSuccess = () => { }, type = 'upload', data = [], detailTitle = '附件说明', isFile = true, titleSize = 14, titleColor = '#666' }) => {

    const [selectValue, setSelectedValue] = useState('');
    const [formDatas, setFormDatas] = useState([])
    const toast = useToast();

    useEffect(()=>{
        if(formDatas.length==0&&data.length>0){
            setFormDatas(data);
        }
    },[data]);

    // 选择文件
    const pickDocument = async (setIsPickerVisible) => {

        const fileData = await getFile();
      
        if (fileData.status == 'success') {
            let forms = fileData.result.files.map(element => {

                let fileInfo = {
                    name: element.name,
                    type: element.type,
                    size: element.size,
                };
                let formData = new FormData();
                // element.name=element.size
                formData.append('file', element);


                return { formData: formData, file: fileInfo };
            });
            await fileUploadHandle(forms);

            // fileUploadHandle(fileData.result.formData, fileData.result.fileInfo);
            setIsPickerVisible(false)
        }
       
    };

    // 上传文件
    const fileUploadHandle = async (selectDatas) => {
        let forms = [...formDatas]
        toast.loading("文件上传中");
        for (var i = 0; i < selectDatas.length; i++) {

            let item = selectDatas[i];
            console.log(item)
            const data = await upLoadFile(item.formData);
            if (data.status == 'success') {
                //   setFormValue({
                //     ...formValue,
                //     fileList: [
                //       ...formValue.fileList,
                //       {
                //         ...file,
                //         path: data.result.path,
                //         file: data.result.file,
                //       },
                //     ],
                //   });
                forms = [...forms,
                {
                    ...item.file,
                    path: data.result.path,
                    file: data.result.file,
                }]

            } else {
                Alert.alert('提示', '上传失败', [
                    {
                        text: '确定',
                        onPress: () => { },
                        style: 'default',
                    },
                ]);
            }
        }
        setFormDatas(forms);
        onSuccess(forms);
        toast.hide();

    };
    async function checkCameraPermission(permission) {
        try {

            const cameraPermission = await RNPermissions.check(permission);

            switch (cameraPermission) {
                case RESULTS.UNAVAILABLE:
                    console.log('Camera permission is not available on this device.');

                    break;
                case RESULTS.DENIED:
                    console.log('User has explicitly denied access to the camera.');
                    break;
                case RESULTS.LIMITED:
                    console.log('User has limited access to the camera.');
                    break;
                case RESULTS.GRANTED:
                    console.log('User has granted access to the camera.');
                    break;
                default:
                    console.log('Unknown permission status');
            }

            return cameraPermission === RESULTS.GRANTED;
        } catch (error) {
            console.warn('Error occurred while checking camera permission:', error);
            return false;
        }
    }

    // 处理选择上传附件后的逻辑
    const handleSelectUploadFile = (value, setIsPickerVisible) => {
        if (value == 'camera') {
            const permition = Platform.OS == 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA
            checkCameraPermission(permition).then(granted => {
                console.log("检查权限：", granted)
                if (!granted) {
                    // 请求权限
                    RNPermissions.request(permition).then(result => {
                        console.log("权限：", result)
                        // 用户可能在此处更改了权限设置
                        if (result != 'granted') {
                            Alert.alert('提示', '相机未授权,请到系统设置中授权', [ { text: '取消', onPress: () => { } },{ text: '前往', onPress: () => { Linking.openSettings() } }])
                        } else {
                            // setGranded(true);
                            // navigation.replace('ScanScreen', { from: pageFrom });
                        }
                        // 处理result与上述checkCameraPermission中的switch语句相同
                        // navigation.replace('ScanScreen', { from: pageFrom });
                    });
                } else {
                    // 

                    // 已经有权限，可以直接调用相机API

                }
            });
            handleImagePicker('camera', setIsPickerVisible);
            //    requestCameraPermission();

        } else if (value == 'imageLibrary') {
            handleImagePicker('imageLibrary', setIsPickerVisible);
        } else if (value == 'file') {
            pickDocument(setIsPickerVisible);
        }
    };

    // 相机\选择照片
    const handleImagePicker = async (type, setIsPickerVisible) => {

        const fileData = await getCameraOrImage(type);

        if (fileData.status == 'success') {
            setIsPickerVisible(false)
            toast.loading('文件上传中');
            let forms = fileData.result.files.map(element => {

                let fileInfo = {
                    name: element.fileName,
                    type: element.type,
                    size: element.fileSize,
                };
                let formData = new FormData();
                element.name = element.fileName
                formData.append('file', element);


                return { formData: formData, file: fileInfo };
            });
            await fileUploadHandle(forms);
        }
        toast.hide();
    };

    // 移除文件
    const removeFile = file => {
        let resultFileList = formDatas.filter(item => {
            return item.file != file.file;
        });
        setFormDatas([...resultFileList]);
        onSuccess(resultFileList);
        toast.hide();
    };


    const mimeTypeMap = {
        'pdf': 'application/pdf',
        'txt': 'text/plain',
        'doc': 'application/msword',
        'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'xls': 'application/vnd.ms-excel',
        'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        // 添加更多...
    };

    function getMimeTypeFromExtension(fileExtension) {
        return mimeTypeMap[fileExtension.toLowerCase()] || 'application/octet-stream';
    }
    const downloadFile = async (url, destPath, type) => {
        try {
           toast.loading("文件加载中")
            console.log(url, destPath)
            //  const fs = RNFetchBlob.fs;  

            // 创建目标目录（如果不存在）  
            // await fs.dirs.create(RNFetchBlob.fs.dirs.DocumentDir);  

            // 使用 RNFetchBlob 的 fetch 方法下载文件  

            //   RNFS.downloadFile(options)
            //     .promise.then(() => FileViewer.open(destPath))
            //     .then(() => {
            //         console.log('sssss')
            //       // success
            //     })
            //     .catch((error) => {
            //       // error
            //     });
            RNFetchBlob.config(
                {
                    // 'Authorization': 'Bearer YOUR_TOKEN', // 如果需要的话，添加请求头  
                    fileCache: true, // 启用文件缓存  
                    path: destPath, // 指定下载文件的路径 
                    // appendExt : type,

                }).fetch('GET', url)
                .then((resp) => {

                    if (Platform.OS == 'ios') {
                        destPath = 'file://' + destPath;
                    }
                    if (Platform.OS == 'android') {
                        // destPath='content://'+destPath;
                    }


                    console.log(destPath)
                    let minitype = getMimeTypeFromExtension(type);
                    FileViewer.open(destPath).then(() => {
                        // success
                        toast.hide();
                        console.log("ccc")
                    })
                        .catch((error) => {
                            toast.hide();
                            console.log("error", error)
                            // error
                        });
                    console.log('文件下载成功:', resp);
                })
                .catch((err) => {
                    toast.hide();
                    console.error('文件下载失败:', err);
                });
        } catch (error) {
            toast.hide();
            console.error('下载文件时发生错误:', error);
        }
    };
    const getUrlExtension = (url) => {
        return url.split(".").pop().trim();
    }
    const getFileName = (url) => {
        return url.split("/").pop().trim();
    }


    useEffect(() => {
        if (formDatas.length == 0) {
            setSelectedValue('')
        }
        console.log(formDatas)
    }, [formDatas.length]);

    const [items, setItems] = useState([])
    useEffect(() => {
        if (isFile) {
            setItems([{ label: '选择图库', value: 'imageLibrary' },
            { label: '选择相机', value: 'camera' },
            { label: '选择文件', value: 'file' }])
        } else {
            setItems([{ label: '选择图库', value: 'imageLibrary' },
            { label: '选择相机', value: 'camera' }])
        }
    }, [])
    return (
        <View>
            {
                type == 'upload' && <FormSelectItem
                    data={selectValue}
                    items={items}
                    label={detailTitle}
                    type="file"
                    require={false}
                    spliteLine={false}
                    onChangeText={(val, setIsPickerVisible) => {
                        if (val) {
                            setSelectedValue(val);
                            console.log("adddddd", val)
                            handleSelectUploadFile(val, setIsPickerVisible);
                        }

                    }}
                // onConfirm={() => {
                //     console.log(selectValue + "====");
                //     handleSelectUploadFile(selectValue);
                //     // setFormValue({...formValue, type: text});
                // }}
                />
            }
            {
                type == 'detail' && <View><DetailItem title={detailTitle} detail={''} style={{ fontSize: 16 }} titleSize={titleSize} titleColor={titleColor}></DetailItem></View>
            }


            {/* 附件预览 start*/}
            <View style={[{ backgroundColor: 'white', paddingVertical: 5, marginBottom: 10 }]}>
                {type == 'upload' && formDatas.length > 0 && formDatas.map(item => {
                    return (
                        <TouchableOpacity style={stylesFile.fileItem} key={item.path} onPress={() => {
                            const extension = getUrlExtension(item.file);

                            console.log(item.file);


                            // Feel free to change main path according to your requirements.
                            const localFile = `${Platform.OS == 'ios' ? RNFetchBlob.fs.dirs.CacheDir : RNFetchBlob.fs.dirs.DownloadDir}/文件预览.${extension}`;
                            downloadFile(
                                item.file,
                                localFile,
                                extension
                            );

                        }}>
                            <View style={stylesFile.fileItemLeft}>
                                {/* <Icon source="file" size={60} /> */}
                                {item.type.indexOf('image') == -1 && <Text style={{ color: '#FF7E00', fontFamily: "iconfont", fontSize: 40 }} >{'\ue69c'}</Text>}
                                {item.type.indexOf('image') > -1 && <Image source={{ uri: item.file }} width={50} height={50} />}
                            </View>
                            <View style={stylesFile.fileItemMiddle}>
                                <Text
                                    style={stylesFile.fileItemMiddleTop}
                                    numberOfLines={1}
                                    ellipsizeMode="middle">
                                    {item.name}
                                </Text>

                                {/* {item.size>=(1024*1024)&&<Text style={stylesFile.fileItemMiddleBottom}>
                                    {""+item.size}=={Math.floor(item.size / 1024 / 1024)}M
                                </Text>}
                                {item.size<(1024*1024)&&<Text style={stylesFile.fileItemMiddleBottom}>
                                {""+item.size}=={Math.floor(item.size / 1024)}K
                                </Text>} */}
                            </View>
                            <TouchableOpacity
                                style={stylesFile.fileItemRight}
                                onPress={() => removeFile(item)}>
                                <Text style={{ color: '#FF7E00', fontFamily: "iconfont", fontSize: 20, paddingRight: 10, paddingLeft: 20 }} >{'\ue678'}</Text>
                            </TouchableOpacity>
                        </TouchableOpacity>
                    );
                })
                }
                {type == 'detail' && Array.isArray(formDatas) && formDatas.filter(e => { return e != null && e != '' && e != undefined }).map(item => {
                    return (
                        <TouchableOpacity style={stylesFile.fileItem} key={item} onPress={() => {
                            const extension = getUrlExtension(item);
                            const fileName = getFileName(item);

                            // Feel free to change main path according to your requirements.
                            const localFile = `${Platform.OS == 'ios' ? RNFetchBlob.fs.dirs.CacheDir : RNFetchBlob.fs.dirs.DownloadDir}/${decodeURIComponent(fileName)}`;
                            // const localFile = `${RNFetchBlob.fs.dirs.DownloadDir}/${fileName}`;
                            downloadFile(
                                item,
                                localFile,
                                extension
                            );

                        }}>
                            <View style={stylesFile.fileItemLeft}>
                                {/* <Icon source="file" size={60} /> */}
                                {!(item.indexOf('jpg') > -1 || item.indexOf('png') > -1 || item.indexOf('jpeg') > -1 || item.indexOf('PNG') > -1 || item.indexOf('JPG') > -1) && <Text style={{ color: '#FF7E00', fontFamily: "iconfont", fontSize: 30 }} >{'\ue69c'}</Text>}
                                {(item.indexOf('jpg') > -1 || item.indexOf('png') > -1 || item.indexOf('jpeg') > -1 || item.indexOf('PNG') > -1 || item.indexOf('JPG') > -1) && <Image source={{ uri: item }} width={30} height={30} />}
                            </View>
                            <View style={[stylesFile.fileItemMiddle, { paddingRight: 10, justifyContent: 'center' }]}>
                                <Text
                                    style={stylesFile.fileItemMiddleTop}
                                    numberOfLines={1}
                                    ellipsizeMode="head">
                                    {decodeURIComponent(getFileName(item))}
                                </Text>
                                {/* <Text style={stylesFile.fileItemMiddleBottom}>
                                        {Math.floor(item.size/1024/1024)}M
                                    </Text> */}
                            </View>
                        </TouchableOpacity>
                    );
                })
                }
            </View>
            {/* 附件预览 end*/}
        </View>
    )
}

export default UploadFileView

const styles = StyleSheet.create({})
// 文件上传
const stylesFile = StyleSheet.create({
    fileItem: {
        height: 50,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginLeft: 0,
        marginRight: 0,
        backgroundColor: 'white',
        alignItems: 'center',
        backgroundColor: '#f2f2f2',
    },
    fileItemLeft: {
        // width: 60,
        // height: 60,
        paddingLeft: 10,
        paddingRight: 5
    },
    fileItemMiddle: {
        height: 60,
        flex: 1,
    },
    fileItemMiddleTop: {
        height: 30,
        lineHeight: 30,
        color: '#282828',
    },
    fileItemMiddleBottom: {
        height: 30,
        lineHeight: 30,
        color: '#a5a5a5',
    },
    fileItemRight: {
        lineHeight: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
