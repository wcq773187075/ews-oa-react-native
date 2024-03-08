import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text, Image } from 'react-native';
import Surname from './Surname';

const StudentsCheckbox = ({ label, isChecked, isSurname }) => {

  return (
    <View style={styles.checkItemBox}>
      {isChecked ? (
        <Image style={styles.checkImg} source={require('../../assets/img/checked.png')}></Image>
      ) : (
        <Image style={styles.checkImg} source={require('../../assets/img/noChecked.png')}></Image>
      )}
      {
        isSurname ? <Surname name={label} type={'last'}></Surname> : ''
      }
      <Text style={styles.checkTitle}>{label}</Text>
    </View>
  );
};

export default StudentsCheckbox;

const styles = StyleSheet.create({
  checkItemBox: {
    height: 54,
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 18
  },
  checkImg: {
    width: 22,
    height: 22,
    marginRight: 5
  },
  checkTitle: {
    marginLeft: 5,
    fontSize: 16,
    color: '#000'
  },
  checkmark: {}
})