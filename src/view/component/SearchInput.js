import { StyleSheet, TextInput, View } from 'react-native'
import React from 'react'

const SearchInput = ({onChangeText=()=>{}},onSubmitEditing=()=>{}) => {
  return (
    <View style={styles.searchBox}>
    <TextInput placeholder='搜索'
      style={styles.input}
      autoFocus={false}
      clearButtonMode='while-editing'
      returnKeyType='search'
      placeholderTextColor="#999999"
      underlineColorAndroid='transparent'// 下划线透明
      onSubmitEditing={onSubmitEditing}
      onChangeText={onChangeText}
    />
  </View>
  )
}

export default SearchInput

const styles = StyleSheet.create({
      // 修改
  searchBox: {
    height: 56,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginVertical: 10
  },
  input: {
    height: 36,
    borderColor: '#F0F0F0',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10
  },
})