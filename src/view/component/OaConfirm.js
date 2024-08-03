import { View, Text, Modal as ReactModal,StyleSheet,Dimensions,TouchableOpacity } from 'react-native'
import React, {  useEffect, useState,Component } from 'react'
const { width, height } = Dimensions.get('window');


class OaConfirm extends React.Component {
  static visible = false;
  static title = '';
  static message = '';
  static onConfirm;
  static onCancel;
  static onlyConfirm = false;
  // constructor(props) {  
  //   super(props);  
  //   this.show = this.show.bind(this); // 手动绑定this  
  //   this.hide = this.hide.bind(this); // 手动绑定this  
  // }

  static show = (props) => {
    OaConfirm.visible = true;
    forceUpdate()
  };

  static hide = () => {
    OaConfirm.visible = false;
    this.forceUpdate();
  };

  render() {
    return (
      <ReactModal
            visible={OaConfirm.visible}
            onRequestClose={OaConfirm.hide}
            transparent={true}>
            <View style={stylesModal.modalContainer}>
            <View style={stylesModal.modalContent}>
                <View style={stylesModal.modalContentTop}><Text style={{ fontSize: 18, color: '#000', lineHeight: 21, fontWeight: 'bold' }}>{OaConfirm.title}</Text></View>
                <View style={stylesModal.modalContentMiddle}>
                    <Text style={{ fontSize: 16, color: '#555', lineHeight: 21 }}>
                        {OaConfirm.message}
                    </Text>
                </View>
                <View style={stylesModal.modalContentButtom}>
                {!OaConfirm.onlyConfirm&& <TouchableOpacity
                    style={[
                    stylesModal.closeButton,
                    {borderRightWidth: 1,borderColor: '#ECECEC'},
                    ]}
                    onPress={OaConfirm.hide}>
                    <Text style={{ color: '#777', fontSize: 15 }}>取消</Text>
                </TouchableOpacity>}
                <TouchableOpacity style={[stylesModal.closeButton]} onPress={() => { 
                    if(onlyConfirm){
                        OaConfirm.hide()
                    }else{
                        OaConfirm.onConfirm() 
                    }
                    }}>
                    <Text style={{ color: '#1882f1', fontSize: 15 }}>确认</Text>
                </TouchableOpacity>
                </View>
            </View>
            </View>
        </ReactModal>
    );
  }
}

export default OaConfirm;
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
      marginBottom: 5,
      justifyContent:'center'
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