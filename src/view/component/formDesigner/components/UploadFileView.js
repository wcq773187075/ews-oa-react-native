import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  Linking,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import FormSelectItem from './FormSelectItem';
import {
  upLoadFile,
  getCameraOrImage,
  getFile,
} from '../../../component/upLoadFile';
import RNFetchBlob from 'rn-fetch-blob';
import FileViewer from 'react-native-file-viewer';
import DetailItem from './DetailItem';
import {useToast} from 'react-native-toast-hybrid';
import RNPermissions, {PERMISSIONS, RESULTS} from 'react-native-permissions';
const UploadFileView = ({
  onSuccess = () => {},
  type = 'upload',
  data = [],
  detailTitle = '附件说明',
  detailTitleStyle,
  placeholder,
  require,
  disabled,
}) => {
  const [selectValue, setSelectedValue] = useState('');
  const [formDatas, setFormDatas] = useState([]);

  const toast = useToast();

  // 根据url判断上传的文件是否是图片
  const handleIsImg = url => {
    let isImg = false;
    if (url.indexOf('jpg') > -1 || url.indexOf('png') > -1) {
      isImg = true;
    }
    return isImg;
  };

  useEffect(() => {
    if (type == 'upload') {
      try {
        let filesUrl;
        if (typeof data == 'string' && JSON.parse(data)) {
          filesUrl = JSON.parse(data);
        } else {
          filesUrl = data;
        }

        let files = [];
        filesUrl.forEach(url => {
          files.push({
            file: url,
            name: url,
            size: 0,
          });
        });
        setFormDatas(files);
      } catch (error) {
        console.log('回显文件失败,可能是数据格式问题');
      }
    } else {
      setFormDatas(data);
    }
    console.log('data',data);

  }, [data]);
  // 选择文件
  const pickDocument = async setIsPickerVisible => {
    const fileData = await getFile();
    if (fileData.status == 'success') {
      let forms = fileData.result.files.map(element => {
        let fileInfo = {
          name: element.name,
          type: element.type,
          size: element.size,
        };
        let formData = new FormData();
        formData.append('file', element);

        return {formData: formData, file: fileInfo};
      });
      setIsPickerVisible(false);
      await fileUploadHandle(forms);

    }
  };

  // 上传文件
  const fileUploadHandle = async selectDatas => {
    let forms = [...formDatas];
    toast.loading('文件上传中');
    for (var i = 0; i < selectDatas.length; i++) {
      let item = selectDatas[i];
      const data = await upLoadFile(item.formData);
      if (data.status == 'success') {
        forms = [
          ...forms,
          {...item.file, path: data.result.path, file: data.result.file},
        ];
      } else {
        Alert.alert('提示', '上传失败', [
          {
            text: '确定',
            onPress: () => {},
            style: 'default',
          },
        ]);
      }
    }
    toast.hide();
    setFormDatas(forms);
    onSuccess(forms);
  };
  // 处理选择上传附件后的逻辑
  const handleSelectUploadFile = (value, setIsPickerVisible) => {
    if (value == 'camera') {
      const permition =
        Platform.OS == 'ios'
          ? PERMISSIONS.IOS.CAMERA
          : PERMISSIONS.ANDROID.CAMERA;
      checkCameraPermission(permition).then(granted => {
        console.log('检查权限：', granted);
        if (!granted) {
          // 请求权限
          RNPermissions.request(permition).then(result => {
            console.log('权限：', result);
            // 用户可能在此处更改了权限设置
            if (result != 'granted') {
              Alert.alert('提示', '相机未授权,请到系统设置中授权', [
                {text: '取消', onPress: () => {}},
                {
                  text: '前往',
                  onPress: () => {
                    Linking.openSettings();
                  },
                },
              
              ]);
            } else {
            }
          });
        } else {
          // 已经有权限，可以直接调用相机API
        }
      });
      handleImagePicker('camera', setIsPickerVisible);
    } else if (value == 'imageLibrary') {
      handleImagePicker('imageLibrary', setIsPickerVisible);
    } else if (value == 'file') {
      pickDocument(setIsPickerVisible);
    }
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

  // 相机\选择照片
  const handleImagePicker = async (type, setIsPickerVisible) => {
    const fileData = await getCameraOrImage(type);
    if (fileData.status == 'success') {
      setIsPickerVisible(false);

      let forms = fileData.result.files.map(element => {
        let fileInfo = {
          name: element.fileName,
          type: element.type,
          size: element.fileSize,
        };
        let formData = new FormData();
        element.name = element.fileName;
        formData.append('file', element);

        return {formData: formData, file: fileInfo};
      });
      await fileUploadHandle(forms);
    }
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
    pdf: 'application/pdf',
    txt: 'text/plain',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xls: 'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    // 添加更多...
  };

  function getMimeTypeFromExtension(fileExtension) {
    return (
      mimeTypeMap[fileExtension.toLowerCase()] || 'application/octet-stream'
    );
  }
  const downloadFile = async (url, destPath, type) => {
    try {
      toast.loading('文件加载中');
      RNFetchBlob.config({
        fileCache: true, // 启用文件缓存
        path: destPath, // 指定下载文件的路径
      })
        .fetch('GET', url)
        .then(resp => {
          if (Platform.OS == 'ios') {
            destPath = 'file://' + destPath;
          }
          if (Platform.OS == 'android') {
          }

          let minitype = getMimeTypeFromExtension(type);
          FileViewer.open(destPath)
            .then(() => {
              // success
              toast.hide();
              console.log('ccc');
            })
            .catch(error => {
              toast.hide();
              console.log('error', error);
              // error
            });
          console.log('文件下载成功:', resp);
        })
        .catch(err => {
          toast.hide();
          console.error('文件下载失败:', err);
        });
    } catch (error) {
      toast.hide();
      console.error('下载文件时发生错误:', error);
    }
  };
  const getUrlExtension = url => {
    return url.split('.').pop().trim();
  };
  const getFileName = url => {
    return url.split('/').pop().trim();
  };

  useEffect(() => {
    if (formDatas.length == 0) {
      setSelectedValue('');
    }
  }, [formDatas.length]);

  return (
    <View>
      {type == 'upload' && (
        <FormSelectItem
          data={selectValue}
          items={[
            {label: '选择图库', value: 'imageLibrary'},
            {label: '选择相机', value: 'camera'},
            {label: '选择文件', value: 'file'},
          ]}
          label={detailTitle}
          type="file"
          require={require}
          disabled={disabled}
          spliteLine={false}
          placeholder={placeholder}
          onChangeText={(val, setIsPickerVisible) => {
            if (val) {
              setSelectedValue(val);
              handleSelectUploadFile(val, setIsPickerVisible);
            }
          }}
        />
      )}
      {type == 'detail' && (
        <DetailItem
          detailSize={15}
          style={{marginVertical: 8}}
          otherTitleStyle={[{marginRight: 18, fontSize: 15, color: '#888'},{...detailTitleStyle}]}
          title={detailTitle}
        />
      )}

      {/* 附件预览 start*/}
      <View style={[{backgroundColor: 'white'}]}>
        {type == 'upload' &&
          formDatas.length > 0 &&
          Array.isArray(formDatas) &&
          formDatas.map(item => {
            return (
              <TouchableOpacity
                style={stylesFile.fileItem}
                key={item.file}
                onPress={() => {
                  const extension = getUrlExtension(item.file);

                  const localFile = `${
                    Platform.OS == 'ios'
                      ? RNFetchBlob.fs.dirs.CacheDir
                      : RNFetchBlob.fs.dirs.DownloadDir
                  }/文件预览.${extension}`;
                  downloadFile(item.file, localFile, extension);
                }}>
                <View style={stylesFile.fileItemLeft}>
                  {handleIsImg(item.file) == false && (
                    <Text
                      style={{
                        color: '#FF7E00',
                        fontFamily: 'iconfont',
                        fontSize: 40,
                      }}>
                      {'\ue69c'}
                    </Text>
                  )}
                  {handleIsImg(item.file) && (
                    <Image source={{uri: item.file}} width={50} height={50} />
                  )}
                </View>
                <View style={stylesFile.fileItemMiddle}>
                  <Text
                    style={stylesFile.fileItemMiddleTop}
                    numberOfLines={1}
                    ellipsizeMode="middle">
                    {item.name}
                  </Text>
                  <Text style={stylesFile.fileItemMiddleBottom}>
                    {/* {Math.floor(item.size / 1024 / 1024)}M */}
                  </Text>
                </View>
                {disabled?(<TouchableOpacity
                  style={stylesFile.fileItemRight}
                  >
                  <Text
                    style={{
                      color: '#FF7E00',
                      fontFamily: 'iconfont',
                      fontSize: 20,
                      paddingRight: 10,
                      paddingLeft: 20,
                    }}>
                  </Text>
                </TouchableOpacity>):(<TouchableOpacity
                  style={stylesFile.fileItemRight}
                  onPress={() => removeFile(item)}>
                  <Text
                    style={{
                      color: '#FF7E00',
                      fontFamily: 'iconfont',
                      fontSize: 20,
                      paddingRight: 10,
                      paddingLeft: 20,
                    }}>
                    {'\ue678'}
                  </Text>
                </TouchableOpacity>)}

                
              </TouchableOpacity>
            );
          })}
        {type == 'detail' &&
          Array.isArray(formDatas) &&
          formDatas
            .filter(e => {
              return e != null && e != '' && e != undefined;
            })
            .map(item => {
              return (
                <TouchableOpacity
                  style={stylesFile.fileItem}
                  key={item}
                  onPress={() => {
                    const extension = getUrlExtension(item);
                    const fileName = getFileName(item);

                    const localFile = `${
                      Platform.OS == 'ios'
                        ? RNFetchBlob.fs.dirs.CacheDir
                        : RNFetchBlob.fs.dirs.DownloadDir
                    }/${decodeURIComponent(fileName)}`;
                    downloadFile(item, localFile, extension);
                  }}>
                  <View style={stylesFile.fileItemLeft}>
                    {!(
                      item.indexOf('jpg') > -1 ||
                      item.indexOf('png') > -1 ||
                      item.indexOf('jpeg') > -1 ||
                      item.indexOf('PNG') > -1 ||
                      item.indexOf('JPG') > -1
                    ) && (
                      <Text
                        style={{
                          color: '#FF7E00',
                          fontFamily: 'iconfont',
                          fontSize: 30,
                        }}>
                        {'\ue69c'}
                      </Text>
                    )}
                    {(item.indexOf('jpg') > -1 ||
                      item.indexOf('png') > -1 ||
                      item.indexOf('jpeg') > -1 ||
                      item.indexOf('PNG') > -1 ||
                      item.indexOf('JPG') > -1) && (
                      <Image source={{uri: item}} width={30} height={30} />
                    )}
                  </View>
                  <View
                    style={[
                      stylesFile.fileItemMiddle,
                      {paddingRight: 10, justifyContent: 'center'},
                    ]}>
                    <Text
                      style={stylesFile.fileItemMiddleTop}
                      numberOfLines={1}
                      ellipsizeMode="head">
                      {decodeURIComponent(getFileName(item))}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
      </View>
      {/* 附件预览 end*/}
    </View>
  );
};

export default UploadFileView;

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
    marginBottom: 6,
  },
  fileItemLeft: {
    // width: 60,
    // height: 60,
    paddingLeft: 10,
    paddingRight: 5,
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
