import React from 'react';  
import { View, StyleSheet } from 'react-native';  
import QRCode from 'react-native-qrcode-svg';  
  
const CreateQRCode = ({ value,size=250 }) => {  
  return (  
    <View style={styles.container}>  
      <QRCode  
        value={value}  
        size={size}  
        color="black"  
        bgColor="white"  
      />  
    </View>  
  );  
};  
  
const styles = StyleSheet.create({  
  container: {  
    justifyContent: 'center',  
    alignItems: 'center',    
    padding:10,
    backgroundColor:'#fff'
  },  
});  
  
export default CreateQRCode;