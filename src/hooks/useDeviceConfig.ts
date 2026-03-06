import { useDevInfo } from "@ray-js/panel-sdk";
import { isFeatureEnabled, MainUiConfig, getProductConfig } from '@/utils/deviceConfig';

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
 * 自定义Hook：usePidConfig
 * 用于获取产品ID相关的配置信息
 * @returns {Object} 返回包含产品ID和配置信息的对象
 */
export const usePidConfig = () => {
  // 使用自定义Hook useDevInfo 获取设备信息
  const devInfo = useDevInfo();
  // 从设备信息中获取产品ID，如果不存在则为空字符串
  const pid = devInfo?.productId || '';
  // 根据产品ID获取对应的配置信息
  const config = getProductConfig(pid)
  // 构造并返回包含产品ID和配置信息的对象
  const pidConfig = {
    pid,          // 产品ID
    note: config.note,  // 产品备注
    Id: config.Id,      // 产品ID
    brand: config.brand // 产品品牌
  }
  return pidConfig  // 返回产品配置对象
}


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