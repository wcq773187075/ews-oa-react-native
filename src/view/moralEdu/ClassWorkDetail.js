import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DetailItem from '../component/DetailItem'
import SpliteLine from '../component/SpliteLine'

const ClassWorkDetail = () => {

  const dataList = [{ name: '2021级', classes: ['一班', '二班', '三班', '四班', '五班'] }, { name: '2022级', classes: ['一班', '二班', '三班', '四班', '五班', '三班', '四班', '五班'] }]
  return (
    <View>
      <View style={styles.title}>
        <Text style={styles.titleFont}>关于通报2023.12.01教室卫生检查结果公示</Text>
        <Text style={styles.titleName}>张可欣</Text>
      </View>

      <View style={styles.items}>
        <DetailItem title='检查类型' detail='卫生检查' />
        <DetailItem title='检查时间' detail='2021-10-01' />
        <DetailItem title='检查内容' detail='卫生检到的查' />
        <DetailItem title='检查结果' detail='卫呃呃呃呃生检查' />
        <DetailItem title='获取积分' detail='10' />
      </View>

      <View style={styles.classContainer}>
        <Text style={styles.titleFont}>对应班级</Text>
        <SpliteLine style={{ paddingLeft: 15, paddingRight: 15 }}></SpliteLine>

        {
          dataList.map((item, index) => {

            return <View style={{width:"100%"}} key={index}>

              <Text style={styles.classTitle}>{item.name}（{item.classes.length}个）</Text>
              <View style={styles.className}>
              {item.classes.map((classItem, classIndex) => {

                return<View key={classIndex}  style={styles.classNameBg}>
                  <View>
                  <Text style={styles.classFont}>{classItem}</Text>
                  </View>
                </View>

              })}
              </View>
            </View>

          })
        }
      </View>



    </View>
  )
}

export default ClassWorkDetail

const styles = StyleSheet.create({
  classFont:{
    //  flex:1
    color:'#252626'
  },
  classNameBg:{
    //  flex:1
    backgroundColor:'#e6f3ff',
    paddingVertical:8,
    paddingHorizontal:10,
    marginHorizontal:5,
    marginTop:15,
    borderRadius:5

  },
  className:{
    flexDirection:'row',
    flexWrap:"wrap",
    justifyContent:'flex-start',
    alignItems:'flex-start',
    marginHorizontal:15,
    // marginVertical:10,
    marginBottom:5,
    // backgroundColor:'red'
  },
  classTitle: {
    paddingLeft: 10,
    paddingTop: 10,
    color: '#101010'
  },
  classContainer: {
    marginTop: 10,
    backgroundColor: 'white'
  },
  items: {
    backgroundColor: 'white',
    marginTop: 10,
    minHeight: 200,
    paddingTop:10,
    paddingLeft: 10,
    paddingRight: 10
  },
  title: {
    backgroundColor: 'white'
  },
  titleFont: {
    color: '#000',
    paddingLeft: 15,
    paddingTop: 15,
    paddingBottom: 15,
    paddingRight: 15,
    fontSize: 16,
    fontWeight: 'bold'
  },
  titleName: {
    paddingLeft: 15,
    paddingBottom: 10,
    fontSize: 15,
    color:'#8a8a8a'
  }
})