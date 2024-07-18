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
import React, {useEffect, useState} from 'react';
import SpliteLine from '../../component/SpliteLine';
import Toast, {useToast} from 'react-native-toast-hybrid';
import { apiGet, apiPost } from '../../../request/http';
import Clipboard from '@react-native-clipboard/clipboard';

const windowWidth = Dimensions.get('window').width;


const DetailItem = props => {

  const handleCopy = (detail) => {
    Clipboard.setString(detail);
    Toast.info('复制成功')
  };
  

  return (
    <View style={[stylesDetail.detailItem]}>
      <Text style={[stylesDetail.detailTitle]}>{props.title}</Text>
      <TouchableOpacity style={{  flex: 1}} onLongPress={()=>{handleCopy(props.detail)}}>
      <Text style={stylesDetail.detailContent}>{props.detail}</Text>

      </TouchableOpacity>
 
    </View>
  );
};
const stylesDetail = StyleSheet.create({
  detailItem: {
    flexDirection: 'row',
    // alignItems: 'center',
    marginVertical: 10,
    // minHeight:40
  },
  detailTitle: {
    fontSize: 16,
    color: '#666',
    marginRight: 10,
    width: 80,
  },
  detailContent: {
  
    fontSize: 16,
    color: '#000',
    lineHeight: 24,
    textAlign: 'left',
  },
});

export default function MyEdit({navigation, route}) {

  const [invoiceInfo,setInvoiceInfo] = useState({
    unitName:'',
    taxNum:'',
    address:'',
    mobile:'',
    bankName:'',
    bankNum:'',
  })
 
  const getInvoiceInfoById = async(id)=>{
    apiGet('oa/invoice/detail/'+id).then(res=>{
      if(res.data.success){
        console.log('发票信息',res.data.data)
        setInvoiceInfo(res.data.data)
      }else{
        Toast.error(res.data.msg)
      }
    })
  }

  const initPage = ()=>{
    if(route.params.id){
      getInvoiceInfoById(route.params.id)
    }

  }



  useEffect(()=>{
    initPage()
  },[])


  return (
    <View style={{flex: 1}}>
      <ScrollView style={styles.contentBody}>
    
        {/* 底部 */}
        <View style={styles.bottomCard}>
            <DetailItem
              title={'单位名称'}
              detail={invoiceInfo.unitName}
              rightLabel={true}></DetailItem>
          <SpliteLine></SpliteLine>
          <DetailItem
              title={'税号'}
              detail={invoiceInfo.taxNum}
              rightLabel={true}></DetailItem>
          <SpliteLine></SpliteLine>
          <DetailItem
              title={'注册地址'}
              detail={invoiceInfo.address}
              ></DetailItem>
          <SpliteLine></SpliteLine>
          <DetailItem
              title={'电话号码'}
              detail={invoiceInfo.mobile}
              rightLabel={true}></DetailItem>
          <SpliteLine></SpliteLine>
          <DetailItem
              title={'开户银行'}
              detail={invoiceInfo.bankName}
              rightLabel={true}></DetailItem>
          <SpliteLine></SpliteLine>
          <DetailItem
              title={'银行账号'}
              detail={invoiceInfo.bankNum}
              rightLabel={true}></DetailItem>
          <SpliteLine></SpliteLine>
   

        </View>
    
        
     
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10,
  },
  topCard: {
    backgroundColor: 'white',
    borderRadius: 4,
    margin: 10,
    marginBottom: 0,
    paddingHorizontal: 10,
  },
  bottomCard: {
    backgroundColor: 'white',
    borderRadius: 4,
    margin: 10,
    paddingHorizontal: 10,
  },
  outLoginBox: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },
  outLoginText: {
    height: 40,
    lineHeight: 32,
    width: '80%',
    color: '#fff',
    backgroundColor: 'red',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    borderRadius: 8,
  }
});


const stylesModal = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalContent: {
    height: 200,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalContentTop: {

    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContentMiddle: {
    alignItems: 'center',
    flex: 1
  },
  modalContentButtom: {
    height: 60,
    width: windowWidth * 0.8,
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
