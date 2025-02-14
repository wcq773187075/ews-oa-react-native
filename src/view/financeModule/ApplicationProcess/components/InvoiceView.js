// 关联审批组件
import React, { useRef, useState, useEffect, Dimensions } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import SpliteLine from '../../../component/SpliteLine';
import { useNavigation } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import Modal from 'react-native-modal';
import { downloadFile, getCameraOrImage, getFileName, upLoadFile, } from '../../../component/upLoadFile';
import { useToast } from 'react-native-toast-hybrid';
import RNFetchBlob from 'rn-fetch-blob';

const InvoiceView = ({
  value,
  label,
  delFlag=false,
  onChange={}
}) => {

  const toast = useToast();

  return (
    <View>
      <View style={[styles.background]}>
        {!delFlag&&<View style={[styles.label]}>
          <View style={{ marginRight: 30, flexDirection: 'row' }}>
            <Text style={styles.detailTitle}>{label}</Text>
          </View>
        </View>
        }
        {
          delFlag&&<View style={{marginTop:10}}></View>
        }
        {/* 选中的数据 */}
        {value && value.length ? (
          <View>
            {value.map((item, index) => {
              return (
                <TouchableOpacity key={index} onPress={() => {
                  if (item.fileUrl) {

                    const localFile = `${Platform.OS == 'ios'
                      ? RNFetchBlob.fs.dirs.CacheDir
                      : RNFetchBlob.fs.dirs.DownloadDir
                      }/${decodeURIComponent(getFileName(item.fileUrl))}`;
                    downloadFile(item.fileUrl, localFile, toast);
                  }
                }}>
                  <View key={index} style={styles.invoiceCard}>
                  <View style={{ flexDirection: 'row' ,justifyContent:'space-between'}}>
                    <View style={{ flexDirection: 'row' }}>
                      <View style={styles.invoiceType}><Text style={styles.invoiceTypeFont}>{item.typeName}</Text></View>
                      {item.invoiceType && <View style={[styles.invoiceType, { backgroundColor: '#e9eeff' }]}><Text style={[styles.invoiceTypeFont, { color: '#0073fd' }]}>{item.invoiceType}</Text></View>
                      }
                      {item.checkStatus && <View style={[styles.invoiceType, { backgroundColor: '#EEFFF1' }]}>
                        <Text style={[styles.invoiceTypeFont, { color: '#19BE3D' }]}>已验真</Text></View>
                      }
                      {!item.checkStatus && item.typeName == '增值税发票' && <View style={[styles.invoiceType, { backgroundColor: '#EEFFF1' }]}>
                        <Text style={[styles.invoiceTypeFont, { color: '#666' }]}>未验真</Text></View>
                      }
                      </View>
                      {delFlag&& <TouchableOpacity onPress={()=>{
                        Alert.alert("提示", "确认删除发票?", [
                                              { text: '取消', onPress: () => console.log('取消') },
                                              {
                                                text: '确认', onPress: async() => {
                                                  onChange(value.filter(e=>e!=item))
                                                }
                                              },
                                            ])
                       

                      }}><Text
                                  style={{
                                    fontSize: 23,
                                    color:'red',
                                    fontFamily: 'iconfont',
                                  }}>
                                  {'\ue66a'}
                                </Text>
                                </TouchableOpacity>
                                }
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 5, marginVertical: 10 }}>

                      <View style={{ backgroundColor: '#EE9868', height: 50, width: 50, borderRadius: 3 }}>


                        {Platform.OS == 'android' && <View>{
                          (item.fileUrl && (item.fileUrl.indexOf('png') > -1 ||
                            item.fileUrl.indexOf('jpg') > -1 || item.fileUrl.indexOf('jpeg') > -1)) ? <Image style={styles.image}
                              source={{ uri: item.fileUrl }} /> :
                            <Image style={styles.image} source={require('../../../../assets/img/invoice.jpg')}></Image>}
                        </View>
                        }
                        {Platform.OS == 'ios' && <View>{(item.fileUrl && (item.fileUrl.indexOf('png') > -1 ||
                          item.fileUrl.indexOf('jpg') > -1 || item.fileUrl.indexOf('jpeg') > -1 || item.fileUrl.indexOf('pdf') > -1))?<Image style={styles.image}
                            source={{ uri: item.fileUrl }} /> :
                          <Image style={styles.image} source={require('../../../../assets/img/invoice.jpg')}></Image>
                        }
                        </View>
                        }

                      </View>
                      <View style={{ paddingTop: 10, paddingLeft: 5 }}>
                        <Text style={{ color: '#101010', fontWeight: 'bold', lineHeight: 20, fontSize: 16, marginRight: 40 }}>{item.title}</Text>
                        <Text style={{ color: '#101010', marginTop: 5, fontSize: 14 }} >{item.invoiceDate}</Text>
                      </View>
                    </View>
                    <View style={{
                      flexDirection: 'row', justifyContent: 'space-between',
                      marginVertical: 10, marginHorizontal: 10
                    }}>
                      <Text style={styles.amountFontLabel}>总金额</Text>
                      <Text style={styles.amountFont}>{parseFloat(item.totalAmount).toFixed(2)}元</Text>
                    </View>

                    <View>
                      <SpliteLine></SpliteLine>
                      {item.invoiceTax > 0 &&
                        <View style={{
                          flexDirection: 'row', justifyContent: 'space-between',
                          marginVertical: 10, marginHorizontal: 10
                        }}>
                          <Text style={styles.amountFontLabel}>可抵扣税额</Text>
                          <Text style={styles.amountFont}>{parseFloat(item.invoiceTax).toFixed(2)}元</Text>
                        </View>
                      }

                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

        ) : null}
      </View>
    </View>
  );
};

export default InvoiceView;

const styles = StyleSheet.create({
  amountFont: {
    color: '#101010'
  },
  amountFontLabel: {
    color: '#777'
  },
  invoiceCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    padding: 10,
    marginBottom: 10,
    borderRadius: 10
  },
  invoiceTypeFont: {
    color: "#d27e50",
    fontSize: 12
  },
  invoiceType: {
    backgroundColor: '#faf2ee',
    padding: 3,
    marginVertical: 3,
    marginHorizontal: 5
  },

  image: {
    width: 50,
    height: 50
  },

  line: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  lineStyle: {
    borderStyle: 'dashed',
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    flex: 1,
    height: 50,
  },


  background: {
    marginBottom: 10
  },
  container: {
    flex: 1,
  },
  detailTitle: {
    fontSize: 14,
    lineHeight: 21,
    color: '#666',
    marginRight: 24,
    width: 80
  },
});
