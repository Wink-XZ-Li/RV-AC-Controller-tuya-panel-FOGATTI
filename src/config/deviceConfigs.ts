// 包含不同产品型号的详细配置信息

// 定义接口类型
export interface OdConfigItem {
  sku: string;
  coding: string;
}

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
  /** 配置说明 */
  note: string;
  /** 产品ID */
  Id: string;
  /** 品牌名称 */
  brand: string;
  /** 材料信息 */
  materials: string;
  /** 主界面配置 */
  mainUiConfig: MainUiConfig;
}

export interface DeviceConfigMap {
  [productId: string]: ProductConfig;
}

/**
 * 设备配置映射表
 * 键值为产品的productId
 */
export const deviceConfigs: DeviceConfigMap = {
  /**
   * FOGATTI房车空调线控器
   * 支持睡眠模式、制热模式、自动模式
   * 不支持强劲风速、自动风速
   * 支持灯光、过滤功能
   * 不支持亮度调节、色温调节、RGB调节、壁炉功能
   */
  mmg4y0smgfpkmgge: {
    note: "FOGATTI房车空调线控器",
    Id: "1",
    brand: "FOGATTI",
    materials: "",
    mainUiConfig: {
      sleep: true,           // 支持睡眠模式
      heatMode: true,        // 支持制热模式
      autoMode: true,        // 支持自动模式

      turboSpeed: false,     // 不支持强劲风速
      autoSpeed: false,      // 不支持自动风速
      offSpeed: false,      // 不支持关闭送风

      light: true,           // 支持灯光
      editBrightness: false, // 不支持亮度调节
      editTemp: false,       // 不支持色温调节
      editRGB: false,        // 不支持RGB调节
      filter: true,          // 支持过滤功能
      furnace: false         // 不支持壁炉功能
    }
  },

  /**
   * FOGATTI房车空调-单冷不带灯
   * 不支持睡眠模式、自动模式、灯光、亮度调节、色温调节、RGB调节
   * 支持制热模式（可能是指制冷）、强劲风速、壁炉功能（可能指压缩机）
   */
  rtjt7vtjt6dunoqd: {
    note: "FOGATTI房车空调-单冷不带灯",
    Id: "1",
    brand: "FOGATTI",
    materials: "",
    mainUiConfig: {
      sleep: true,          // 不支持睡眠模式
      heatMode: true,        // 支持制热模式（可能是制冷）
      autoMode: false,       // 不支持自动模式

      turboSpeed: true,      // 支持强劲风速
      autoSpeed: false,      // 不支持自动风速
      offSpeed: true,        // 支持关闭送风
      
      light: false,          // 不支持灯光
      editBrightness: false, // 不支持亮度调节
      editTemp: false,       // 不支持色温调节
      editRGB: false,        // 不支持RGB调节
      filter: false,         // 不支持过滤功能
      furnace: true          // 支持壁炉功能（可能指压缩机功能）
    }
  },

  /**
   * KingRVer房车空调-单冷不带灯
   * 不支持睡眠模式、制热模式、自动模式、灯光、亮度调节、色温调节、RGB调节、过滤功能
   * 支持强劲风速、壁炉功能（可能指压缩机）
   */
  "": {
    note: "KingRVer房车空调-单冷不带灯",
    Id: "2",
    brand: "KingRVer",
    materials: "",
    mainUiConfig: {
      sleep: true,          // 不支持睡眠模式
      heatMode: false,       // 不支持制热模式
      autoMode: false,       // 不支持自动模式
      offSpeed: true,        // 支持关闭送风

      turboSpeed: true,      // 支持强劲风速
      autoSpeed: false,      // 不支持自动风速
      
      light: false,          // 不支持灯光
      editBrightness: false, // 不支持亮度调节
      editTemp: false,       // 不支持色温调节
      editRGB: false,        // 不支持RGB调节
      filter: false,         // 不支持过滤功能
      furnace: true          // 支持壁炉功能（可能指压缩机功能）
    }
  },

  /**
   * FOGATTI房车空调-单冷带亮度色温可调灯
   * 不支持睡眠模式、制热模式、自动模式、色温调节、RGB调节
   * 支持强劲风速、灯光、亮度调节、壁炉功能
   */
  t9t7lj3rhajwsheo: {
    note: "FOGATTI房车空调-单冷带亮度色温可调灯",
    Id: "1",
    brand: "FOGATTI",
    materials: "",
    mainUiConfig: {
      sleep: true,          // 不支持睡眠模式
      heatMode: false,       // 不支持制热模式
      autoMode: false,       // 不支持自动模式

      turboSpeed: true,      // 支持强劲风速
      autoSpeed: false,      // 不支持自动风速
      offSpeed: true,        // 支持关闭送风
      
      light: true,           // 支持灯光
      editBrightness: true,  // 支持亮度调节
      editTemp: false,       // 不支持色温调节
      editRGB: false,        // 不支持RGB调节
      filter: false,         // 不支持过滤功能
      furnace: true          // 支持壁炉功能
    }
  },

    /**
   * KingRVer房车空调-单冷带亮度色温可调灯
   * 不支持睡眠模式、制热模式、自动模式、色温调节、RGB调节
   * 支持强劲风速、灯光、亮度调节、壁炉功能
   */
  cczbgdmzrrvl4vaz: {
    note: "KingRVer房车空调-单冷带亮度色温可调灯",
    Id: "2",
    brand: "KingRVer",
    materials: "",
    mainUiConfig: {
      sleep: true,          // 不支持睡眠模式
      heatMode: false,       // 不支持制热模式
      autoMode: false,       // 不支持自动模式

      turboSpeed: true,      // 支持强劲风速
      autoSpeed: false,      // 不支持自动风速
      offSpeed: true,        // 支持关闭送风
      
      light: true,           // 支持灯光
      editBrightness: true,  // 支持亮度调节
      editTemp: false,       // 不支持色温调节
      editRGB: false,        // 不支持RGB调节
      filter: false,         // 不支持过滤功能
      furnace: true          // 支持壁炉功能
    }
  },

  /**
   * FOGATTI房车空调-冷暖带亮度色温可调灯
   * 不支持睡眠模式、自动模式、色温调节、RGB调节
   * 支持制热模式、强劲风速、灯光、亮度调节、壁炉功能
   */
  bxud7iebvak5uolk: {
    note: "FOGATTI房车空调-冷暖带亮度色温可调灯",
    Id: "1",
    brand: "FOGATTI",
    materials: "",
    mainUiConfig: {
      sleep: true,          // 不支持睡眠模式
      heatMode: true,        // 支持制热模式
      autoMode: false,       // 不支持自动模式

      turboSpeed: true,      // 支持强劲风速
      autoSpeed: false,      // 不支持自动风速
      offSpeed: true,        // 支持关闭送风

      light: true,           // 支持灯光
      editBrightness: true,  // 支持亮度调节
      editTemp: false,       // 不支持色温调节
      editRGB: false,        // 不支持RGB调节
      filter: false,         // 不支持过滤功能
      furnace: true          // 支持壁炉功能
    }
  },

  /**
   * KingRVer房车空调-冷暖带亮度色温可调灯
   * 不支持睡眠模式、自动模式、色温调节、RGB调节
   * 支持制热模式、强劲风速、灯光、亮度调节、壁炉功能
   */
  hyozflwormkccynw: {
    note: "KingRVer房车空调-冷暖带亮度色温可调灯",
    Id: "2",
    brand: "KingRVer",
    materials: "",
    mainUiConfig: {
      sleep: true,          // 不支持睡眠模式
      heatMode: true,        // 支持制热模式
      autoMode: false,       // 不支持自动模式

      turboSpeed: true,      // 支持强劲风速
      autoSpeed: false,      // 不支持自动风速
      offSpeed: true,        // 支持关闭送风

      light: true,           // 支持灯光
      editBrightness: true,  // 支持亮度调节
      editTemp: false,       // 不支持色温调节
      editRGB: false,        // 不支持RGB调节
      filter: false,         // 不支持过滤功能
      furnace: true          // 支持壁炉功能
    }
  },

  /**
   * FOGATTI房车空调-冷暖带色温可调灯
   * 不支持睡眠模式、自动模式、亮度调节、RGB调节
   * 支持制热模式、强劲风速、灯光、色温调节、壁炉功能
   */
  euihfxmzqhzv0bya: {
    note: "FOGATTI房车空调-冷暖带色温可调灯",
    Id: "1",
    brand: "FOGATTI",
    materials: "",
    mainUiConfig: {
      sleep: true,          // 不支持睡眠模式
      heatMode: true,        // 支持制热模式
      autoMode: false,       // 不支持自动模式
      
      turboSpeed: true,      // 支持强劲风速
      autoSpeed: false,      // 不支持自动风速
      offSpeed: true,        // 支持关闭送风
      
      light: true,           // 支持灯光
      editBrightness: false, // 不支持亮度调节
      editTemp: true,        // 支持色温调节
      editRGB: false,        // 不支持RGB调节
      filter: false,         // 不支持过滤功能
      furnace: true          // 支持壁炉功能
    }
  },

  /**
   * KingRVer房车空调-冷暖带色温可调灯
   * 不支持睡眠模式、自动模式、亮度调节、RGB调节
   * 支持制热模式、强劲风速、灯光、色温调节、壁炉功能
   */
  vzsefovko0uvjksm: {
    note: "KingRVer房车空调-冷暖带色温可调灯",
    Id: "2",
    brand: "KingRVer",
    materials: "",
    mainUiConfig: {
      sleep: true,          // 不支持睡眠模式
      heatMode: true,        // 支持制热模式
      autoMode: false,       // 不支持自动模式
      
      turboSpeed: true,      // 支持强劲风速
      autoSpeed: false,      // 不支持自动风速
      offSpeed: true,        // 支持关闭送风
      
      light: true,           // 支持灯光
      editBrightness: false, // 不支持亮度调节
      editTemp: true,        // 支持色温调节
      editRGB: false,        // 不支持RGB调节
      filter: false,         // 不支持过滤功能
      furnace: true          // 支持壁炉功能
    }
  },

  uforlynlgj5xx3zg: {
    note: "FOGATTI房车空调-冷暖带亮度色温可调灯-适配格力主机",
    Id: "null",
    brand: "FOGATTI",
    materials: "",
    mainUiConfig: {
      sleep: true,          // 不支持睡眠模式
      heatMode: true,        // 支持制热模式
      autoMode: false,       // 不支持自动模式
      
      turboSpeed: true,      // 支持强劲风速
      autoSpeed: false,      // 不支持自动风速
      offSpeed: false,        // 支持关闭送风
      
      light: true,           // 支持灯光
      editBrightness: true, // 不支持亮度调节
      editTemp: false,        // 支持色温调节
      editRGB: false,        // 不支持RGB调节
      filter: false,         // 不支持过滤功能
      furnace: false          // 支持壁炉功能
    }
  }
};

export default deviceConfigs;