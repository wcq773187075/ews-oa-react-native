import { Text, StyleSheet, View, TextInput } from 'react-native'
import React from 'react'
import SpliteLine from '../../component/SpliteLine'

const  SdutentEditItem =({label,content,onChangeText})=>{
      return (
      <View style={{backgroundColor:'white'}}>
        <View style={{ flexDirection: "row",alignItems: 'center',height:55}}>
            <Text style={[styles.label]}>{label}</Text>
            {/* <Text style={[styles.content]}>{this.props.content}</Text> */}

            <TextInput
                    placeholder="请输入用户名"
                    style={[styles.content]}
                    onChangeText={onChangeText}
                    value={content}
                />
        </View>
        <SpliteLine style={styles.line}/>
      </View>
    )
  
}
export default SdutentEditItem

const styles = StyleSheet.create({ 
    line:{
        paddingLeft:20,
        paddingRight:20
    },
    label:{
        paddingLeft:20,
        color:'#666666',
        fontSize:16,
        width:'35%'
    },
    content:{
        fontSize:16
    }
})