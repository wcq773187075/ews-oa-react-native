// 费用明细页面
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Alert,
  Modal,
} from 'react-native';
import React, {useEffect, useState,useRef} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import FormSelectItem from '../components/FormSelectItem';
import DynamicCostTypeComponentLoader from '../../ApplicationProcess/costTypeComponents/index'
import { addPersonalCostNotice, deletePersonalCostNotice, getParentNames, updatePersonalCostNotice } from '../../../../request/api/financeModule/componentApi';
import Toast from 'react-native-toast-hybrid';
import {useToast} from 'react-native-toast-hybrid';

const { width, height } = Dimensions.get('window');

export default function ConsumptionDetails({navigation, route}) {
  const toast = useToast();
  const [formData, setTheFormData] = useState({});
  const [pageState, setPageState] = useState('add'); //add edit 
  const [editId, setEditId] = useState(''); //编辑时的id在这里存

  const [navTo, setNavTo] = useState(null); //页面返回到哪里去 如果是PersonalCostNoticeList，则有相应页面的逻辑



  const [relateMobileFormPath, setRelateMobileFormPath] = useState(null);
  const [consumptionTypeInfo, setConsumptionTypeInfo] = useState(null);//费用类型

  useEffect(() => {
    // 从随手记页面跳转过来新增
    if (route.params.type == 'PersonalCostNoticeList') {
      setNavTo('PersonalCostNoticeList')
      // setRelateMobileFormPath(route.params.data.relateMobileFormPath);
      // setRelateMobileFormPath('TravelAllowance');
      // setConsumptionTypeInfo({
      //   "id": "95b2c646-2fc0-41aa-b025-672cbb5a1e86",
      //   "title": null,
      //   "parentId": "d3311a1d-0803-43d5-8e04-9529c6930b4d",
      //   "sort": 0,
      //   "leaf": true,
      //   "children": null,
      //   "costName": "差旅",
      //   "costCode": "CODE_CL",
      //   "remark": null,
      //   "icon": "cwicon-shoucang",
      //   "iconColor": "#f9a825",
      //   "relateFormPath": null,
      //   "relateMobileFormPath": "TravelAllowance",
      //   "enabled": true,
      //   "parentCostTypeNames": ["补助"]
      // });
    }

     // 从随手记页面跳转过来的编辑
     if (route.params.type == 'PersonalCostNoticeListEdit') {
      setPageState('edit')
      setNavTo('PersonalCostNoticeList')
      let editData = route.params.formData
      setRelateMobileFormPath(editData.consumptionTypeInfo.relateMobileFormPath);
      setConsumptionTypeInfo(editData.consumptionTypeInfo);
      setEditId(route.params.editId)
      setPersonalCostNoticeListItemData(route.params.PersonalCostNoticeListItemData)
    }



    // 从消费类型页面跳转过来
    if (route.params.type == 'ConsumptionTypeInfo') {
      if(route.params.fromType=='PersonalCostNoticeList'){
        setNavTo('PersonalCostNoticeList')
      }
      console.log("----------",route.params)
      setRelateMobileFormPath(route.params.data.relateMobileFormPath);
      // setRelateMobileFormPath('TravelAllowance');
      const costTypeInfo=route.params.data;
     
     fillParentNames(costTypeInfo);
    }
    // 从编辑页面回来
    if (route.params.type == 'edit') {
      setPageState('edit')
      let editData = route.params.formData
      setRelateMobileFormPath(editData.consumptionTypeInfo.relateMobileFormPath);
      setConsumptionTypeInfo(editData.consumptionTypeInfo);
      setEditId(route.params.editId)
    }

    if(route.params.type == 'detail'){
      setPageState('detail')
      let editData = route.params.formData
      setRelateMobileFormPath(editData.consumptionTypeInfo.relateMobileFormPath);
      setConsumptionTypeInfo(editData.consumptionTypeInfo);
      setEditId(route.params.editId)
    }

  }, [route.params]);

  const fillParentNames= async(costTypeInfo)=>{
    const res= await getParentNames(costTypeInfo.costCode);
    if(res.data.success){
      costTypeInfo.label=costTypeInfo.costName;
      console.log(costTypeInfo)
      costTypeInfo.parentCostTypeNames=res.data.data;
      costTypeInfo.label=res.data.data.join('/')+'/'+costTypeInfo.costName
       setConsumptionTypeInfo(costTypeInfo);
    }
  }

  const DynamicCostTypeComponentLoaderRef =useRef(null)
  const intervalRef = useRef(null);
  useEffect(()=>{
    toast.loading('数据加载中');
    // 等待动态组件加载完成后执行组件里的方法初始化
     intervalRef.current = setInterval(()=>{
      if(DynamicCostTypeComponentLoaderRef.current){
        let params = {}
        if(pageState == 'edit' || pageState == 'detail'){
          params = route.params.formData
        }
        const isRight = DynamicCostTypeComponentLoaderRef.current.toInitData(params,pageState)
        if(isRight){
          toast.hide();
          clearInterval(intervalRef.current)
        }
      }
    },500)

    // 在组件卸载或者依赖发生变化时清除定时器
    return () => {
      clearInterval(intervalRef.current);
    };
    
  },[relateMobileFormPath])
  

  // 保存提交
  const handleSubmit = async()=>{
    const params = await DynamicCostTypeComponentLoaderRef.current.getRuturnData()
    // 在这个页面（费用明细）把费用类型的数据也组织进去
    if(params){
      // Toast.info(consumptionTypeInfo.parentCostTypeNames)
      let costTypeTitle;
      if(consumptionTypeInfo.parentCostTypeNames){
        costTypeTitle= consumptionTypeInfo.parentCostTypeNames.join('/')
      }
      
      // 有的类型有多级，有的只有一级
      if(costTypeTitle){
        costTypeTitle = costTypeTitle +'/'+consumptionTypeInfo.costName
      }else{
        costTypeTitle = consumptionTypeInfo.costName
      }


      params.detailData.unshift({
        label:'费用类型',
        value:costTypeTitle,
        show:false,//另类展示，和别的展示不一样
      })

      // 费用类型加上
      params.formData.consumptionTypeInfo = consumptionTypeInfo
      // 编辑的时候根据id回显
      if(!editId){
        params.id = Math.random()
      }else{
        params.id = editId

      }
      if(navTo != 'PersonalCostNoticeList'){
        navigation.navigate('ApplyAddFinance',{
          type:'ConsumptionDetails',
          data:params
        })
      }else{
        return params
      }
      
    }
    return params
  }

  // 随手记数据
  const [personalCostNoticeListItemData,setPersonalCostNoticeListItemData] =useState(null)

  // 随手记保存提交
  const handleSubmitPersonalCostNotice = async()=>{
    const params = await handleSubmit()
   
    if(params){
      let requestParams ={
        costTypeId:params.formData.consumptionTypeInfo.id,
        costCode:params.formData.consumptionTypeInfo.costCode,
        costVars:params,
        invalidStatus:true,
      }
      
      const res =await addPersonalCostNotice(requestParams)
      if(res.data.success){
        navigation.replace('PersonalCostNoticeList')
      }else{
        Toast.error(res.data.msg)
      }
    }
  }

    // 随手记编辑提交
    const handleSubmitPersonalCostNoticeEdit = async()=>{
      const params = await handleSubmit()
     
      if(params){
        let requestParams ={
          ...personalCostNoticeListItemData,
          costVars:params,
        }
        
        const res =await updatePersonalCostNotice(requestParams)
        if(res.data.success){
          navigation.replace('PersonalCostNoticeList')
        }else{
          Toast.error(res.data.msg)
        }
      }
    }


  // 随手记删除
  const handleDelete = async()=>{

    const res =await deletePersonalCostNotice([personalCostNoticeListItemData.id])
      if(res.data.success){
        setModalVisible(false);
        navigation.replace('PersonalCostNoticeList')
      }else{
        Toast.error(res.data.msg)
      }
  }

    // 提示弹窗start
    const [isModalVisible, setModalVisible] = useState(false);

    /**
     * 关闭弹窗
     */
    const toggleModal = () => {
      setModalVisible(!isModalVisible);
    };
    // 提示弹窗end

  return (
    <View style={{flex: 1}}>
      <ScrollView style={styles.contentBody}>
      {/* <TouchableOpacity onPress={()=>{
        console.log(JSON.stringify(consumptionTypeInfo));
      }}>
            <Text>测试</Text>
          </TouchableOpacity> */}
        <View>
          {/* 费用类型共用的 */}
          <FormSelectItem
            itemData={{pageState:pageState,editId:editId}}
            data={consumptionTypeInfo}
            disabled={pageState=='detail'||pageState=='edit'?true:false}
            hasMultiple={false}
            items={[]}
            fromType={route.params.fromType}
            label={'费用类型'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'CostType'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              // setTheFormData({...formData, ['title']: text});
            }}
          />
          {/* 间隔 */}
          <View style={{height:10}}></View>
          {/* 动态组件 */}
          <DynamicCostTypeComponentLoader ref={DynamicCostTypeComponentLoaderRef} relateMobileFormPath={relateMobileFormPath} consumptionTypeInfo={consumptionTypeInfo}/>


        </View>
      </ScrollView>
      {/* 确认删除提示 */}
      <Modal
        // animationType="slide"
        visible={isModalVisible}
        onRequestClose={toggleModal}
        transparent={true}>
        <View style={stylesModal.modalContainer}>
          <View style={stylesModal.modalContent}>
            <View style={stylesModal.modalContentTop}><Text style={{ fontSize: 18, color: '#1882f1', lineHeight: 21, fontWeight: 'bold' }}>提示</Text></View>
            <View style={stylesModal.modalContentMiddle}>
              <Text style={{ fontSize: 16, color: '#555', lineHeight: 21 }}>
                确认删除本条记录吗
              </Text>

              <Text style={{ fontSize: 16, color: '#555', lineHeight: 21 }}>确认提交吗？</Text>
            </View>
            <View style={stylesModal.modalContentButtom}>
              <TouchableOpacity
                style={[
                  stylesModal.closeButton,
                  {
                    borderRightWidth: 1,
                    borderColor: '#ECECEC',
                  },
                ]}
                onPress={toggleModal}>
                <Text style={{ color: '#777', fontSize: 15 }}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[stylesModal.closeButton]} onPress={() => { handleDelete() }}>
                <Text style={{ color: 'red', fontSize: 15 }}>删除</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      {/* 提交按钮 */}
      <SafeAreaView style={{backgroundColor: 'white'}} edges={['bottom']}>
        {
          <View>
            {/* 流程新增 */}
            {
              pageState == 'add' && navTo!='PersonalCostNoticeList' && (
                <View style={styleSubmitButton.container}>
                  <TouchableOpacity
                    style={styleSubmitButton.button}
                    onPress={() => {handleSubmit()}}>
                    <Text style={styleSubmitButton.buttonText}>保存</Text>
                  </TouchableOpacity>
                </View>
              )
            }
            {/* 流程编辑 */}
            {
              pageState == 'edit'  && navTo!='PersonalCostNoticeList' && (
                <View style={styleSubmitButton.containerEdit}>
            <TouchableOpacity
              style={styleSubmitButton.cancelButton}
              onPress={() => {navigation.goBack()}}>
              <Text style={styleSubmitButton.cancelButtonText}>取消</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styleSubmitButton.saveButton}
              onPress={() => {handleSubmit()}}>
              <Text style={styleSubmitButton.saveButtonText}>保存</Text>
            </TouchableOpacity>
          </View>
              )
            }
            {/* 随手记新增 */}
            {
              pageState == 'add' && navTo=='PersonalCostNoticeList' && (
                <View style={styleSubmitButton.container}>
                  <TouchableOpacity
                    style={styleSubmitButton.button}
                    onPress={() => {handleSubmitPersonalCostNotice()}}>
                    <Text style={styleSubmitButton.buttonText}>保存</Text>
                  </TouchableOpacity>
                </View>
              )
            }
            {/* 随手记编辑 */}
            {
              pageState == 'edit'  && navTo=='PersonalCostNoticeList' && (
                <View style={styleSubmitButton.containerEdit}>
            <TouchableOpacity
              style={styleSubmitButton.cancelButton}
              onPress={() => {toggleModal()}}>
              <Text style={styleSubmitButton.cancelButtonText}>删除</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styleSubmitButton.saveButton}
              onPress={() => {handleSubmitPersonalCostNoticeEdit()}}>
              <Text style={styleSubmitButton.saveButtonText}>保存</Text>
            </TouchableOpacity>
          </View>
              )
            }
          </View>
        }
        {/* 新增的样式 */}

        {/* 编辑时的样式 */}
      </SafeAreaView>
    </View>
  );
}
const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10,
  },
  // 操作按钮
  controlBox: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOffset: -1,
    shadowOpacity: 0.1,
  },
  control: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
  },
  cancel: {
    color: '#333',
    fontSize: 15,
  },
  save: {
    color: '#007BF6',
    fontSize: 15,
  },
});
const styleSubmitButton = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    elevation: 5,
  },
  button: {
    backgroundColor: '#007eff',
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // 编辑时的样式(取消,保存)
  containerEdit: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    elevation: 5,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    width: 136,
    height: 40,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 4,
    justifyContent: 'center',
  },
  cancelButtonText: {
    color: '#888888',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  saveButton: {
    width: 136,
    height: 40,
    borderWidth: 1,
    borderColor: '#007EFF',
    borderRadius: 4,
    justifyContent: 'center',
    backgroundColor: '#007EFF',
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});

const stylesModal = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalContent: {
    height: 150,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalContentTop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContentMiddle: {
    alignItems: 'center',
    flex: 1,
    marginBottom: 5
  },
  modalContentButtom: {
    height: 60,
    width: width * 0.8,
    borderTopColor: '#ECECEC',
    borderTopWidth: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  closeButton: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    height: 60,
  },
});


