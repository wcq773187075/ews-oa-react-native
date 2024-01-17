// 请假申请

import {
  Text,
  View,
  Button,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {useState, useRef} from 'react';
import {Badge ,Icon} from 'react-native-paper';
import SpliteLine from '../../component/SpliteLine';
import DocumentPicker from 'react-native-document-picker';
import axios from 'react-native-axios';
import {BASE_URL} from '../../../request/http';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';

export default function LeaveApplication({navigation}) {
  const [selectedValue, setSelectedValue] = useState('');
  const [formValue, setFormValue] = useState({
    day: '',
    remark: '',
    fileList: [],
  });
  const pickerRef = useRef();

  // 上传文件
  const handleSelectFile=(type)=>{
    if(type == 'file'){
      pickDocument()
    }
  }

  // 移除文件
  const removeFile = (file)=>{

    let resultFileList = formValue.fileList.filter(item=>{
      return item.file != file.file
    })
    setFormValue({
      ...formValue,
      fileList: [
        ...resultFileList,
      ],
    });
  }

  // 选择文件
  const pickDocument = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles], // 可以设置文件类型过滤
        singleSelection: true,
      });
      const formData = new FormData();
      formData.append('file', res[0]);
      let file = {
        name: res[0].name,
        type: res[0].type,
        size: res[0].size,
      }
      fileUploadHandle(formData,file)
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        // 用户取消了选择
        console.log('用户取消了文件选择');
      } else {
        // 其他错误处理
        console.log('选择文件出错：', err);
      }
    }
  };

  // 上传文件
  const fileUploadHandle = async(formData,file)=>{
    const fileRes = await axios({
      method: 'POST',
      url: `${BASE_URL}/framework/boot/file/upload`,
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log(fileRes);
    if (fileRes.data.file) {

      setFormValue({
        ...formValue,
        fileList: [
          ...formValue.fileList,
          {
            ...file,
            path: fileRes.data.path,
            file: fileRes.data.file,
          },
        ],
      });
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

  const test = () => {
    // pickerRef.current.focus();
    pickDocument();
  };





  // 使用照相机拍照上传
  const handleImagePicker = (method) => {
    const options = {
      mediaType: 'photo',
      quality: 1,
    };
    // launchImageLibrary 从相册选
    // launchCamera 拍照
    method(options, (response) => {
      console.log('Response:', response);
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.error) {
        console.log('ImagePicker Error:', response.error);
      } else if (response.assets) {
        const formData = new FormData();
        response.assets[0].name = response.assets[0].fileName
        formData.append('file', response.assets[0]);
        let file = {
          name:  response.assets[0].fileName,
          type:  response.assets[0].type,
          size:  response.assets[0].fileSize,
        }
        fileUploadHandle(formData,file)
      }
    });
  };





  return (
    <ScrollView style={(flex = 1)}>
      {/* 表单start */}
      <View>
        {/* 请假类型 */}
        <TouchableOpacity style={styles.formItem} onPress={() => test()}>
          <Text style={styles.formItemTitleText}>请假类型</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        {/* 开始时间 */}
        <TouchableOpacity
          style={[styles.formItem, {marginTop: 10}]}
          onPress={() => test()}>
          <Text style={styles.formItemTitleText}>开始时间</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        <SpliteLine
          lineStyle={{width: '90%'}}
          contentStyle={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
          }}></SpliteLine>

        {/* 结束时间 */}
        <TouchableOpacity style={styles.formItem} onPress={() => test()}>
          <Text style={styles.formItemTitleText}>结束时间</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        {/* 请假时长 */}
        <View style={styles.formItem}>
          <Text style={styles.formItemTitleText}>请假时长</Text>
          <View style={styles.formItemTitleText}>
            <TextInput
              style={{
                height: 40,
                width: 60,
                borderColor: '#888888',
                borderWidth: 1,
              }}
              placeholder="请输入"
              onChangeText={text =>
                setFormValue({...formValue, day: text.replace(/[^0-9]/g, '')})
              }
            />
            <Text>天</Text>
          </View>
        </View>
        {/* 请假事由 */}
        <View style={{backgroundColor: 'white', padding: 20, marginTop: 10}}>
          <Text style={styles.formItemTitleText}>请假事由</Text>
          <TextInput
            style={{
              height: 60,
              borderColor: '#888888',
              borderWidth: 1,
              marginTop: 10,
            }}
            placeholder="请输入请假事由"
            onChangeText={text => setFormValue({...formValue, remark: text})}
          />
        </View>
        {/* 附件说明 */}
        <TouchableOpacity
          style={[styles.formItem, {marginTop: 10}]}
          onPress={() => handleSelectFile('file')}>
          <Text style={styles.formItemTitleText}>附件说明</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        {/* 附件预览 start*/}
        <View style={[{backgroundColor: 'white',paddingBottom:10}]}>
        {formValue.fileList.length
          ? formValue.fileList.map(item => {
              return (
                <View style={stylesFile.fileItem} key={item.path}>
                  <View style={stylesFile.fileItemLeft}>
                    <Icon
                      source="file"
                      size={60}
                    />
                  </View>
                  <View style={stylesFile.fileItemMiddle}>
                    <Text
                      style={stylesFile.fileItemMiddleTop}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      {item.name}
                    </Text>
                    <Text style={stylesFile.fileItemMiddleBottom}>
                      {item.size}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={stylesFile.fileItemRight}
                    onPress={() => removeFile(item)}>
                    <Icon
                      source="close"
                      size={30}
                    />
                  </TouchableOpacity>
                </View>
              );
            })
          : ''}
          </View>
        {/* 附件预览 end*/}
      </View>

      {/* 表单end */}

      <View>
      <Button title="拍摄照片" onPress={()=>handleImagePicker(launchCamera)} />
      <Button title="选择照片" onPress={()=>handleImagePicker(launchImageLibrary)} />
    </View>

      {/* 选择框，不用管 */}
      <View style={{opacity: 0, height: 0, position: 'fixed', bottom: 0}}>
        <Picker
          ref={pickerRef}
          selectedValue={selectedValue}
          onValueChange={itemValue => setSelectedValue(itemValue)}>
          <Picker.Item label="Option 1" value="option1" />
          <Picker.Item label="Option 2" value="option2" />
          <Picker.Item label="Option 3" value="option3" />
        </Picker>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  formItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 54,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingLeft: 20,
    paddingRight: 20,
  },
  formItemTitleText: {
    color: '#101010',
    fontSize: 16,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  formItemValueTextNotHave: {
    color: '#888888',
    fontSize: 16,
  },
});
// 文件上传
const stylesFile = StyleSheet.create({
  fileItem: {
    height: 60,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
    backgroundColor: 'white',
    alignItems: 'center',
    backgroundColor:'#f2f2f2',
  },
  fileItemLeft: {
    width: 60,
    height: 60,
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
    width: 40,
    height: 60,
    lineHeight:60,
    display:'flex',
    alignItems:'center',
    justifyContent:'center',
  },
});
