import React, { useState } from 'react';
import { Text, View, Button } from '@ray-js/ray';
import Slider from '@ray-js/components-ty-slider';
import { useActions, useDpSchema, useProps } from "@ray-js/panel-sdk";
import OpacitySlider from '@ray-js/lamp-style-slider';
import styles from './LightControl.module.less';
import { hsv2rgbString } from '@/utils/colorUtils';
import Strings from '@/i18n';

interface LightControlProps {
  editBrightness: boolean;
  editTemp: boolean;
  // editRGB: boolean;
  onUsingSlider: (v: boolean) => void;
}

const LightControl: React.FC<LightControlProps> = ({ editBrightness, editTemp, onUsingSlider }) => {
  const dpSchema = useDpSchema();
  const actions = useActions();

  // 获取当前灯光状态
  const light = useProps(state => state)["light"];
  const brightness = useProps(state => state)["brightness"];
  const temperature:number = useProps(state => state)["color_temp"];
  const colorData = useProps(state => state)["colour_data"];

  // 处理亮度变化
  const handleBrightnessChange = (value: number) => {
    actions["brightness"].set(Math.round(value));
  };

  // 处理色温变化
  const handleTemperatureChange = (value: number) => {
    actions["color_temp"].set(Math.round(value));
  };

  return (
    <View className={styles.lightControlPanel}>

      <View>
        {/* 亮度滑块 - 如果存在 bright_value DP点 */}
        {editBrightness&& (
          <View className={styles.lightSlider}>
            <View style={{ width: '100%'}}>
              <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', marginBottom: '16rpx' }}>
                <Text style={{ fontSize: '28rpx', color: '#333' }}>{Strings.getLang('brightness')}</Text>
                <Text style={{ fontSize: '28rpx', color: '#666' }}>{brightness}</Text>
              </View>
              <Slider
                min={1}
                max={5}
                maxTrackHeight="46rpx"
                maxTrackRadius="23rpx"
                maxTrackColor="linear-gradient(to right, #a3a1a1 0%, #f2eded 40%, #FFFFFF)"
                minTrackHeight="0rpx"
                value={brightness}
                onChange={(value) => {
                  onUsingSlider(true);
                }}
                onAfterChange={(value) => {
                  onUsingSlider(false);
                  handleBrightnessChange(value as number);
                }}
              />
            </View>
           </View>
        )}
        
        {/* 色温滑块 - 如果存在 temp_value DP点 */}
        {editTemp && (
          <View className={styles.lightSlider}>
            <View style={{ width: '100%'}}>
              <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', marginBottom: '16rpx' }}>
                <Text style={{ fontSize: '28rpx', color: '#333' }}>{Strings.getLang('colorTemperature')}</Text>
                <Text style={{ fontSize: '28rpx', color: '#666' }}>{temperature}</Text>
              </View>
              <Slider
                min={1}
                max={5}
                maxTrackHeight="46rpx"
                maxTrackRadius="23rpx"
                maxTrackColor="linear-gradient(to left, #FFA857 0%, #FFC489 25%, #FFDBBA 50%, #FFECE0 75%, #FFF9FD 100%)"
                minTrackHeight="0rpx"
                value={temperature} // 将色温值映射到0-100范围
                onChange={(value) => {
                  onUsingSlider(true);
                }}
                onAfterChange={(value) => {
                  onUsingSlider(false);
                  handleTemperatureChange(value);
                }}
              />
            </View>
          </View>
        )}
        
        {/* 色相滑块 - 如果存在 colour_data DP点 */}
      </View>
    </View>
  );
};

export default LightControl;