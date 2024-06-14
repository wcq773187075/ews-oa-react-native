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
import {Switch} from 'react-native-paper';
import Storage from '../../../Storage';
import DeviceInfo from 'react-native-device-info';
import { apiGet, apiPost } from '../../../request/http';
import { getDictValueList } from '../../../request/api/dict';


const windowWidth = Dimensions.get('window').width;


const DetailItem = props => {
  if (props.type == 'switch') {
    return (
      <View style={[stylesDetail.detailItem]}>
        <Text style={[stylesDetail.detailTitle]}>{props.title}</Text>
        <Text style={[stylesDetail.detailContent, {lineHeight: 24}]}>
          <Switch
            color="#00e266"
            onValueChange={props.onSwitchChange}
            value={props.switchValue}
          />
        </Text>
      </View>
    );
  }

  return (
    <View style={[stylesDetail.detailItem]}>
      <Text style={[stylesDetail.detailTitle]}>{props.title}</Text>
      <Text style={[stylesDetail.detailContent]}>{props.detail}</Text>
      {props.rightLabel ? (
        <Text
          style={{
            fontFamily: 'iconfont',
            color: '#333',
            fontSize: 16,
            marginLeft: 10,
          }}>
          {'\ue66b'}
        </Text>
      ) : null}
    </View>
  );
};
const stylesDetail = StyleSheet.create({
  detailItem: {
    // flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    minHeight:40
  },
  detailTitle: {
    fontSize: 16,
    color: '#101010',
    marginRight: 24,
  },
  detailContent: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    lineHeight: 21,
    textAlign: 'right',
  },
});

export default function MyEdit({navigation, route}) {

  const [data,setData] = useState([])
 
  const getCompanys = async()=>{
    apiPost('oa/invoice/list',{page:1,size:999}).then(res=>{
      if(res.data.success){
        setData(res.data.data.result)
      }else{
        Toast.error(res.data.msg)
      }
    })
  }


  const initPage = ()=>{
    getCompanys()
  }



  useEffect(()=>{
    initPage()
  },[])


  return (
    <View style={{flex: 1}}>
      <ScrollView style={styles.contentBody}>
    
        {/* 底部 */}
        <View style={styles.bottomCard}>
          {data.length?(<View>
            {data.map(item=>{
              return (<View key={item.id}>
                <TouchableOpacity onPress={() => {
                  navigation.navigate('CurrentCompanyInvoices', {
                    id:item.id
                  });
                }}>
                  <DetailItem
                    title={item.unitName}
                    detail={''}
                    rightLabel={true}
                    ></DetailItem>
                </TouchableOpacity>
                <SpliteLine></SpliteLine>
              </View>)
            })}
          </View>):null}
          
          
        
   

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
