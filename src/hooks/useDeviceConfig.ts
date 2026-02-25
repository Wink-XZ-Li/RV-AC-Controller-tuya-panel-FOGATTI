import { useDevInfo } from "@ray-js/panel-sdk";
import { isFeatureEnabled, MainUiConfig } from '@/utils/deviceConfig';

/**
 * 自定义Hook，用于获取设备配置信息
 * @returns 设备配置和功能启用状态
 */
export const useDeviceConfig = () => {
  const devInfo = useDevInfo();
  const pid = devInfo?.productId || '';

  const deviceConfig = {
    pid,
    sleep: isFeatureEnabled(pid, 'sleep'),
    heatMode: isFeatureEnabled(pid, 'heatMode'),
    autoMode: isFeatureEnabled(pid, 'autoMode'),

    turboSpeed: isFeatureEnabled(pid, 'turboSpeed'),
    autoSpeed: isFeatureEnabled(pid, 'autoSpeed'),
    offSpeed: isFeatureEnabled(pid, 'offSpeed'),

    light: isFeatureEnabled(pid, 'light'),
    editBrightness: isFeatureEnabled(pid, 'editBrightness'),
    editTemp: isFeatureEnabled(pid, 'editTemp'),
    editRGB: isFeatureEnabled(pid, 'editRGB'),
    filter: isFeatureEnabled(pid, 'filter'),
    furnace: isFeatureEnabled(pid, 'furnace'),
  };

  return deviceConfig;
};

/**
 * 自定义Hook，用于检查特定功能是否启用
 * @param feature 功能名称
 * @returns 功能是否启用
 */
export const useFeatureEnabled = (feature: keyof MainUiConfig) => {
  const devInfo = useDevInfo();
  const pid = devInfo?.productId || '';
  
  return isFeatureEnabled(pid, feature);
};