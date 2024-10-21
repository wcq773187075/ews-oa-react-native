import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BadgeView = ({ children, count }) => {
  return (
    <View style={styles.container}>
      {children}{/* 主要内容，如文本、图片等 */}
      {count>0&&(
        <View style={[styles.badge, styles.badgePosition]}>
          <Text style={styles.badgeText}>{count>99?"···":count}</Text>
        </View>
      )}
    </View>
  );
};
export default BadgeView
const styles = StyleSheet.create({
  container: {
    position: 'relative', // 使子元素可以绝对定位
  },
  badge: {
    backgroundColor: 'red',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute', // 绝对定位
    right: -5, // 调整角标相对于主视图的位置
    top: -5,
    zIndex: 1, // 确保角标在最上层
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  badgePosition: { /* 可根据需要调整角标的具体位置 */
    // 根据实际需求调整right和top值
  },
});