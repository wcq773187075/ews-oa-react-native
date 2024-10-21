import { StyleSheet, TextInput, View } from 'react-native'
import React from 'react'

const SearchInput = ({onChangeText=()=>{},onSubmitEditing=()=>{},onFocus=()=>{},placeholder,autoFocus=false}) => {
  return (
    <View style={styles.searchBox}>
    <TextInput placeholder={placeholder||'搜索'}
      style={styles.input}
      autoFocus={autoFocus}
      clearButtonMode='while-editing'
      returnKeyType='search'
      placeholderTextColor="#999999"
      underlineColorAndroid='transparent'// 下划线透明
      onSubmitEditing={onSubmitEditing}
      onChangeText={onChangeText}
      onFocus={onFocus}
    />
  </View>
  )
}

export default SearchInput

const styles = StyleSheet.create({
      // 修改
  searchBox: {
    height: 66,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 10
  },
  input: {
    height: 46,
    borderColor: '#F0F0F0',
    backgroundColor:'#F0F0F0',
    borderWidth: 1,
    color:'#101010',
    borderRadius: 6,
    paddingHorizontal: 10
  },
})