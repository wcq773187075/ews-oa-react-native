export const sortAndJoin = (str1, str2) => {
        // 将字符串按字典顺序排序
        const sorted = [str1, str2].sort();
        // 使用 '_' 连接排序后的字符串
        return sorted.join('_');
    }