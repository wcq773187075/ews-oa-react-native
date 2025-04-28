// 关联审批组件
import React, {useRef, useState, useEffect, Dimensions} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
  Alert,
} from 'react-native';
import SpliteLine from '../../../component/SpliteLine';
import {useNavigation} from '@react-navigation/native';
import {useRoute} from '@react-navigation/native';
import Modal from 'react-native-modal';
import { getCameraOrImage ,getFile,upLoadFile,} from '../../../component/upLoadFile';
import Toast, {useToast} from 'react-native-toast-hybrid';
import { apiPost } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import InvoiceView from './InvoiceView';

const AddInvoiceComponent = ({
  value,
  placeholder,
  onConfirm,
  format,
  disabled,
  filedName,
  label,
  require
}) => {
  const toast = useToast();
  const navigation = useNavigation();
  const route = useRoute();

  const [data, setData] = useState([]);
  useEffect(()=>{
    // console.log("confirm",data)
    if(data&&data.length>0){
      onConfirm(data)
    }
  },[data])

  //   双向绑定
  useEffect(() => {
    // console.log("vvvvvvv",value)
    // console.log("vvvvvvxxv",data)
    if((JSON.stringify(value) != JSON.stringify(data)) && value ){
    console.log("sdfsdfsdf")
      setData(value)
    }
  }, [value]);


  useEffect(() => {
    // 如果是从关联审批单页面来的
    if (route.params && route.params.type == 'associatedApproval') {
      // 防止有多个关联审批的情况
      if (filedName == route.params.fieldName) {
        // TODO这里要做去重操作
        const array1 = data;

        const array2 = route.params.selectedItems;

        // 创建一个集合来存储array1中的id
        const idsInArray1 = new Set(array1.map(item => item.id));

        // 过滤掉array2中在array1中已存在的id
        const filteredArray2 = array2.filter(item => !idsInArray1.has(item.id));

        // 将不重复的元素拼接到array1上
        const resultArray = [...array1, ...filteredArray2];
        setData(resultArray);
      }
    }
  }, [route.params]);

  // 删除选中
  const handleDelete = item => {
    // TODO，有数据了做上删除操作
    // setData(pre=>{
    //   return [...pre.filter(itemC=>{
    //     return item.id != itemC.id
    //   })]
    // })
  };

  const [isPickerVisible, setIsPickerVisible] = useState(false);

  const showDatePicker = () => {
    if(disabled==true){return false}
    setIsPickerVisible(true);
  };

  const hideDatePicker = () => {
    setIsPickerVisible(false);
  };

  const methods = [
    {label: '发票拍照', value: 'camera'},
    {label: '发票图片', value: 'imageLibrary'},
    {label: '发票文件', value: 'file'},
    //  {label:'手动录入',value:'teach'},
  ];
  const DimensionsW = 900;

  // 上传文件
  const fileUploadHandle = async selectDatas => {
    let forms = [...data];
    toast.loading('文件上传中');
    for (var i = 0; i < selectDatas.length; i++) {
      let item = selectDatas[i];
      const data = await upLoadFile(item.formData);
      if (data.status == 'success') {
        // forms = [
        //   ...forms,
        //   {...item.file, path: data.result.path, file: data.result.file},
        // ];

         //发票识别
     const invoiceRes= await  apiPost(Api.finance.invoiceCheck,{fileUrl:data.result.file})
     if(invoiceRes.data.success){

      console.log('invoiceRes',invoiceRes.data.data)

      let success = true;

      invoiceRes.data.data.forEach(element => {
        element.invoices.forEach(e=>{
          if(e.type=='invoice'&&e.errorInfo){
            success=false;
            Alert.alert("提示","发票识别失败："+e.errorInfo)
            // toast.error();
          }
        })
      });

      if(success){
        forms = [
          ...forms,
          ...invoiceRes.data.data[0].invoices,
        ];
      }

     }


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

   

    setData(forms)
    // 把数据传递给父组件
    // onSuccess(forms);

  };

  // 相机\选择照片
  const handleImagePicker = async (type) => {
    const fileData = await getCameraOrImage(type);
    if (fileData.status == 'success') {
      hideDatePicker()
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
        hideDatePicker()
        await fileUploadHandle(forms);
  
      }
    };


  const handleSelectUploadFile = (value) => {
    if (value == 'imageLibrary') {
      handleImagePicker('imageLibrary');
    } 
    if (value == 'camera') {
      handleImagePicker('camera');
    } 
    if (value == 'file') {
     pickDocument()
    } 
  }

  return (
    <View>
      <View style={[styles.background]}>
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row'}}>
            <Text style={styles.lableFont}>{label}</Text>
            <Text style={{color: 'red', width: 8}}>{require==true?'*':''}</Text>
          </View>
          <TouchableOpacity
            style={styles.picker}
            onPress={() => {
              showDatePicker();
            }}>
            <Text
              style={{
                padding: Platform.OS == 'ios' ? 15 : 10,
                paddingLeft: 56,
                flex: 1,
                fontSize: 16,
                color: '#ccc',
              }}>
            </Text>
            <Text
              style={{
                fontFamily: 'iconfont',
                color: '#999999',
                fontSize: 20,
                marginRight: 10,
              }}>
              {'\ue6ea'}
            </Text>
          </TouchableOpacity>
        </View>
        <SpliteLine
          style={styles.line}
          lineStyle={{borderStyle: 'dashed'}}></SpliteLine>
        { !disabled&& <TouchableOpacity
          onPress={() => {
            showDatePicker();
          }}>
          <Text style={styles.addButton}>添加发票</Text>
        </TouchableOpacity>}

        {/* 选中的数据 */}
        {data.length ? (
          <View style={{padding:5,backgroundColor:'#eee'}}>
          <InvoiceView
          label={'发票:'}
          value={data}
          delFlag={true}
          onChange={(value)=>{
            console.log("delinv",value)
            setData(value)
            onConfirm(value)
          }}
        ></InvoiceView>

          </View>
        ) : null}
        {/* 是否展示下划线 */}
        <SpliteLine style={styles.line}></SpliteLine>

        {/* 使用Modal包裹日期选择器 */}
        <Modal
          isVisible={isPickerVisible}
          onBackdropPress={hideDatePicker}
          style={{margin: 0}}>
          <View
            style={{
              backgroundColor: '#fff',
              padding: 0,
              position: 'absolute',
              bottom: 0,
              right: 0,
              left: 0,
            }}>
            <View
              style={{
                height: 290,
                alignItems: 'center',
                justifyContent: 'center',
                paddingBottom: 20,
                marginTop: -10,
              }}>
              {methods.length > 0 &&
                methods.map(item => {
                  return (
                    <TouchableOpacity
                      style={{
                        width: DimensionsW,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderBottomColor: '#eee',
                        borderBottomWidth: 1,
                        padding: 20,
                      }}
                      key={item.value}
                      onPress={() => {
                        handleSelectUploadFile(item.value)
                      }}>
                      <Text style={{fontSize: 18,color:'#101010',textAlign: 'center'}}>
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};

export default AddInvoiceComponent;

const styles = StyleSheet.create({
  line: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  lineStyle: {
    borderStyle:'dashed',
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    flex: 1,
    height: 50,
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minHeight: 30,
  },

  background: {
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
  },
  lableFont: {
    color: '#000000',
    fontSize: 16,
  },
  inputIOS: {
    fontSize: 15,
    padding: 15,
  },
  inputAndroid: {
    fontSize: 15,
    padding: 10,
  },
  // 选择样式
  select: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 16,
    marginRight: 12,
  },
  addButton: {
    height: 50,
    textAlign: 'center',
    color: '#007BF6',
    textAlignVertical: 'center',
    fontWeight: '700',
  },
});
