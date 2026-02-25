import idodConfig from '../config/deviceConfigs';

export interface MainUiConfig {
  sleep: boolean;
  heatMode: boolean;
  autoMode: boolean;

  turboSpeed: boolean;
  autoSpeed: boolean;
  offSpeed: boolean;

  light: boolean;
  editBrightness: boolean;
  editTemp: boolean;
  editRGB: boolean;
  filter: boolean;
  furnace: boolean;
}

export interface ProductConfig {
  note: string;
  Id: string;
  brand: string;
  materials: string;
  odConfig: any;
  mainUiConfig: MainUiConfig;
}

/**
 * 根据产品ID获取设备配置
 * @param productId 产品ID
 * @returns 产品配置对象
 */
export const getProductConfig = (productId: string): ProductConfig | null => {
  if (!productId || !idodConfig[productId]) {
    return null;
  }
  
  return idodConfig[productId];
};

/**
 * 根据产品ID获取UI配置
 * @param productId 产品ID
 * @returns UI配置对象
 */
export const getMainUiConfig = (productId: string): MainUiConfig => {
  const config = getProductConfig(productId);
  if (!config) {
    // 返回默认配置
    return {
      sleep: false,
      heatMode: false,
      autoMode: false,
      
      turboSpeed: false,
      autoSpeed: false,
      offSpeed: false,
      
      light: false,
      editBrightness: false,
      editTemp: false,
      editRGB: false,
      filter: false,
      furnace: false
    };
  }
  
  return config.mainUiConfig;
};

/**
 * 检查某个功能是否可用
 * @param productId 产品ID
 * @param feature 功能名称
 * @returns 是否可用
 */
export const isFeatureEnabled = (productId: string, feature: keyof MainUiConfig): boolean => {
  const uiConfig = getMainUiConfig(productId);
  return uiConfig[feature] || false;
};