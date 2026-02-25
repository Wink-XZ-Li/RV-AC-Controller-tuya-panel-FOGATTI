import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Text, View, ScrollView, navigateTo, Map, Image, showModal,Modal, setTabBarStyle, Button, Slider,  MovableView, MovableArea, device, } from '@ray-js/ray';
import { useActions, useDevice, useDevInfo, useDpSchema, useProps } from "@ray-js/panel-sdk";
import { TopBar } from '@/components';
import styles from './index.module.less';
import Strings from '@/i18n';
import BottomControlView from './components/BottomControlView/bottomControlView';
import TopTemperatureView from './components/TopTemperatureView/topTemperatureView';
import { useDeviceConfig } from '@/hooks/useDeviceConfig';


export function Home () {
  const dpSchema = useDpSchema();
  const devInfo = useDevInfo();
  const dpState = useProps(state => state);
  const actions = useActions();

  // 获取设备配置
  const { pid, sleep: showSleep, light: showLight, editBrightness, editTemp, editRGB, filter: showFilter, heatMode: showHeatMode, furnace: showFurnace } = useDeviceConfig();

  // 产品属性
  const switch_power = useProps(state => state)["switch"]
  const temp_current = useProps(state => state)["temp_current"]
  const temp_current_f = useProps(state => state)["temp_current_f"]
  const temp_unit = useProps(state => state)["temp_unit_convert"]
  const fault = useProps(state => state)['fault']

  const [drawerY, setDrawerY] = useState(500);
  const drawerYRef = useRef(500);
  const [drawerMaxHeight, setDrawerMaxHeight] = useState(0);
  const drawerMaxHeightRef = useRef(0);
  const [collapsedHeight, setCollapsedHeight] = useState(0);
  const collapsedHeightRef = useRef(0);

  const errorMap = ['E1', 'E2', 'E3', 'E4'];

  const disable = !switch_power || (fault !== 0)

  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [disableScroll, setDisableScroll] = useState(false);

  // 用于隐藏最开始的闪烁问题
  const [movableOpacity, setMovableOpacity] = useState(0)

  useEffect(() => {
    setTimeout(() => {
      setMovableOpacity(1)
    }, 500);
  })

  useEffect(() => {
    if (disable) {
      setMounted(true);
      setTimeout(() => setVisible(true), 30); // 下一帧开始动画
    } else {
      setVisible(false); // 开始隐藏动画
      setTimeout(() => setMounted(false), 300); // 动画持续 300ms 后卸载
    }
  }, [disable]);

  useEffect(() => {
    setTimeout(() => {
      collapsedHeightRef.current = collapsedHeight;
      setDrawerY(674-collapsedHeight)
    }, 0)
  }, [collapsedHeight]);

   // fault alert
   React.useEffect(() => {
    const binaryFault = fault.toString(2).split('').reverse()
    var content = '';
    if (fault !== 0) {
      const faultIndex = binaryFault.findIndex(bit => bit === '1');
      const errorIndex = faultIndex !== -1 && faultIndex < errorMap.length ? errorMap[faultIndex] : null;
      if (errorIndex == null) {
        return
      }
      const titleStr = "Error Code : "+errorIndex
      const contentStr = errorIndex+'Content'
      content = Strings.getLang(contentStr)
      showModal({title: titleStr, content: content, showCancel: false, confirmText: Strings.getLang('confirm')})
    } else {

    }
  }, [useProps(state => state)['fault']]);

  useEffect(() => {
    setDrawerMaxHeight(drawerMaxHeight)
    drawerMaxHeightRef.current = drawerMaxHeight;
  }, [drawerMaxHeight]);

  const tempCurrentText = "\u00A0"+(temp_unit==='c' ? temp_current : temp_current_f)+"°"+(temp_unit==='c' ? 'C' : 'F');

  // 检查抽屉的高度，判断是否需要缩回
  const checkHeight = () => {
    // 如果抽屉的Y坐标小于674减去抽屉的最大高度
    setTimeout(() => {
      if (drawerYRef.current<674-drawerMaxHeightRef.current) {
        // 打印需要缩回的Y坐标
        console.log('需要缩回，Y：', 674-drawerMaxHeightRef.current)
        // 设置抽屉的Y坐标为674减去抽屉的最大高度加上一个随机数
        setDrawerY(674-drawerMaxHeightRef.current+Math.random())//-16)
      }
    }, 100);
  }

  return (
    <View className={styles.mobileContainer}>
      <TopBar/>
      {/* 主内容区域 */}
      <View className={styles.mainContent}>
        {mounted&&<View className={`${styles.disable} ${visible ? styles.show : ''}`}></View>}
        <Text className={styles.topLabal}>ROOM:{tempCurrentText}</Text>
        <TopTemperatureView/>
      </View>

      <MovableArea 
      id='mainDrawer' 
      className={styles.bottomDrawer}
      style={{height: '674px',zIndex: 10, pointerEvents: 'none', opacity: movableOpacity}}
      >
        <MovableView 
        className={styles.block} 
        style={{minHeight: collapsedHeight+4.5+'px', pointerEvents: 'auto'}}
        y={drawerY}  
        direction={disableScroll?"":"vertical"}
        inertia={true}
        outOfBounds={true}
        onTouchEnd={(e) => {
          // 如果超出了最大高度，自动缩回
          checkHeight();
        }}
        onChange={(e) => {
          // console.log('onChange:', e.detail.y)
          drawerYRef.current = e.detail.y
        }}
        >
          <BottomControlView
          onCollapsedHeight={(height) => setCollapsedHeight(height)}
          onSetContentIndex={(index) => {
            if (index!==0) {
              collapsedHeight+4.5
              // 屏幕宽度系数，相比375宽度，待更新逻辑
              let screenIndex = 0.5
              let contentHeight = index===1?338*screenIndex:(index===2?443.8*screenIndex:222*screenIndex)
              let targetHeight = 674-collapsedHeightRef.current-contentHeight-Math.random()-30
              console.log('drawerYRef.current:', drawerYRef.current)
              console.log('targetHeight:', targetHeight)
              if (drawerYRef.current>targetHeight) {
                setDrawerY(targetHeight)
              }
            }
          }}
          onMaxHeight={(height) => {
            setDrawerMaxHeight(height)
            console.log('最大高度更新为：',height)
            // 如果超出了最大高度，自动缩回
            checkHeight();
          }}
          onUsingSlider={(stauts) => {
            setDisableScroll(stauts)
          }}
          />
        </MovableView>
      </MovableArea>
    </View>
  );
}
export default Home;