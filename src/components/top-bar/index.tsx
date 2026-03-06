import React, {useRef} from 'react';
import { useSelector } from 'react-redux';
import { Text, View, showModal } from '@ray-js/ray';
import { useDevice, useProps } from '@ray-js/panel-sdk';
import { selectSystemInfoByKey } from '@/redux/modules/systemInfoSlice';
import { usePidConfig } from '@/hooks/useDeviceConfig';

import Styles from './index.module.less';

export const TopBar = () => {
  const statusBarHeight = useSelector(selectSystemInfoByKey('statusBarHeight'));
  const devInfo = useDevice(device => device.devInfo);

  const clickCount = useRef(0);
  const lastClickTime = useRef(0);
  const clickTimer = useRef<NodeJS.Timeout | null>(null);
  const config = usePidConfig();
  // 拼接文本
  const getText = () => {
    return `品牌: ${config.brand}；\tBrand Id: ${config.Id}；产品描述:  ${config.note};`
  }

  /// 处理多次点击事件
  const handleMultiClick = () => {
    const now = Date.now();

    // 如果两次点击间隔小于 500ms,累加
    if (now - lastClickTime.current < 500) {
      clickCount.current += 1;
    } else {
      clickCount.current = 1; // 重置计数
    }

    lastClickTime.current = now;

    if (clickCount.current >= 5) {
      // 重置
      clickCount.current = 0;
      console.log('✅ 连续点击 5 次,触发操作');
      // 在这里调用你的调试方法或弹窗
      showModal({
        title: '产品信息', 
        content: getText(), 
        showCancel: false
      });
    }

    // 可选:如果 2 秒内未完成 5 连击,则重置
    if (clickTimer.current) clearTimeout(clickTimer.current);
    clickTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 2000);
  };

  return (
    <View className={Styles.topBarWrap} onClick={handleMultiClick}>
      <View className={Styles.statusBar} style={{ height: `${statusBarHeight}px` }} />
      <View className={Styles.topBar}>
        <Text>{devInfo.name || ''}</Text>
      </View>
    </View>
  );
};
