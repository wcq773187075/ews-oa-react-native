import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';

export default function MyEdit({navigation, route}) {
  return (
    <View style={{flex: 1}}>
      <ScrollView style={styles.contentBody}>
        <Text
          style={{
            fontSize: 16,
            color: 'black',
            textAlign: 'center',
            marginTop: 20,
            fontWeight:700
          }}>
          App隐私保护指引
        </Text>
        <Text style={styles.twoTitle}>一、引言</Text>
        <Text style={styles.contentText}>
        {'    '}
          我们非常重视用户的隐私和数据安全，并致力于为用户提供安全、可靠的服务。本隐私保护指引旨在向用户明确说明我们如何收集、使用、存储和保护用户的个人信息。请在使用我们的App之前，仔细阅读本指引，以便您能够充分理解并作出明智的选择。
        </Text>
        <Text style={styles.twoTitle}>二、信息收集</Text>
        <Text style={styles.contentText}>
        {'    '}1.必要信息：为了向您提供基本服务，我们可能需要收集您的必要信息，如手机号码、用户名、密码等。这些信息将用于创建您的账户、验证您的身份以及为您提供服务。
          {'\n'}{'    '}2.附加信息：除了必要信息外，我们可能还会收集一些附加信息，用于优化我们的服务、向您推荐相关内容以及进行数据分析。这些信息可能包括：
          {'\n'}{'    '}3.照片和视频：当您使用我们的App进行拍照、录像或上传图片和视频时，我们会收集这些照片和视频信息。这些信息将用于保存您的内容、进行图像处理或分析以及向您推荐相关内容。
          {'\n'}{'    '}4.拍摄信息：当您使用我们的App进行拍摄时，我们可能会收集与拍摄相关的元数据信息，如拍摄时间、地点、设备型号等。这些信息将用于优化拍摄功能、进行图像分析和推荐拍摄地点等。
          {'\n'}{'    '}（1）位置信息：当您使用我们的App时，我们可能会收集您的位置信息，以便提供基于位置的服务或内容推荐。
          {'\n'}{'    '}（2）设备信息：我们可能会收集您的设备信息，如设备型号、Android ID,操作系统版本、网络状态等，以便为您提供更好的服务和优化产品体验。
          {'\n'}{'    '}（3）使用习惯：我们会记录您使用App的方式和时间，以了解您的使用习惯，从而改进我们的服务。
          {'\n'}{'    '}（4）应用自启动或关联启动行为的行为：、为确保本应用处于关闭或后台运行状态下可正常接收到客户端推送的信息，本应用须使用（自启动)能力，将存在一定频率通过系统发送广播唤醒本应用自启动或关联启动行
为,是因实现功能及服务所必要的。
          {'\n'}{'    '}但请放心，这些信息的收集和使用都将遵循本指引的相关规定。
        </Text>
        <Text style={styles.twoTitle}>三、信息使用</Text>
        <Text style={styles.contentText}>
          {'    '}1.
          服务提供：我们将使用您提供的信息来向您提供服务，包括但不限于账户管理、消息通知、内容推荐等。
          {'\n'}{'    '}2.
          数据分析：我们可能会对您的使用习惯进行分析，以了解我们的服务表现、改进我们的产品以及为您提供更好的服务。
          {'\n'}{'    '}3.
          营销推广：我们可能会使用您的信息向您发送营销信息，但您可以在任何时候选择不再接收此类信息。
        </Text>
        <Text style={styles.twoTitle}>四、信息共享</Text>
        <Text style={styles.contentText}>
        {'    '}1.
          合作伙伴：我们可能会与合作伙伴共享您的信息，以便他们向您提供服务或进行数据分析。但我们将确保这些合作伙伴遵守本指引的相关规定，并采取适当的保护措施来保护您的信息。
          {'\n'}{'    '}2.
          法律规定：在遵守法律法规的前提下，我们可能会向政府部门、司法机构等第三方共享您的信息。
        </Text>
        <Text style={styles.twoTitle}>五、信息安全</Text>
        <Text style={styles.contentText}>
        {'    '}1. 数据加密：我们将采取加密技术来保护您的信息在传输过程中的安全。
        {'\n'}{'    '} 2.
          访问控制：我们将严格控制对您的信息的访问权限，只有经过授权的人员才能访问您的信息。
          {'\n'}{'    '}3.
          漏洞管理：我们将定期对系统进行安全检测，及时发现并修复潜在的安全漏洞。
        </Text>
        <Text style={styles.twoTitle}>六、更新与修订</Text>
        <Text style={styles.contentText}>
       {'    '}我们可能会根据业务发展和法律法规的变化对本隐私保护指引进行更新和修订。如有任何重大变更，我们将通过适当的方式通知您。请您定期查看本指引以了解最新的隐私政策。
          {'\n'}{'    '}感谢您选择我们的服务，并希望本隐私保护指引能够为您提供清晰、透明的信息。我们将继续努力为您提供更好的服务，并保护您的隐私和数据安全。
        </Text>
        <Text>
        {'\n'}{'    '}应用信息：卓智软件
        </Text>
        <Text>
        {'\n'}{'    '}开发者信息：山东卓智软件股份有限公司
        </Text>
        <Text>
        {'\n'}{'    '}开发者联系方式：rxh@sdews.com
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  equipmentEquipt: {
    backgroundColor: 'white',
    borderRadius: 4,
    margin: 10,
    marginTop: 0,
    padding: 20,
  },
  middleLabel: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  middleLabelLeft: {
    color: '#007BF6',
    fontSize: 12,
    backgroundColor: '#EEF0FE',
    width: 60,
    textAlign: 'center',
    height: 22,
    lineHeight: 22,
  },
  middleLabelRight: {
    color: 'black',
    width: 80,
    height: 30,
    borderRadius: 4,
    backgroundColor: '#f3f5f4',
    textAlign: 'center',
    lineHeight: 30,
  },
  // 文字
  twoTitle: {
    fontSize: 15,
    color: 'black',
    fontWeight:'600',
    marginVertical:8
  },
  contentText: {
    lineHeight: 20,
    color: 'black',
  },
});
