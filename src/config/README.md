# 配置文件说明

此目录包含项目的各种配置文件，采用 TypeScript 格式以提供更好的类型安全和开发体验。

## deviceConfigs.ts

包含了所有设备型号的配置信息，替代了之前的 `IdOdConfig.json` 文件。主要特性包括：

- 类型安全：所有配置项都有明确的 TypeScript 接口定义
- 详细注释：每个配置项都有清晰的说明
- 易于维护：使用纯 TypeScript 对象而非 JSON，支持注释和复杂逻辑

## 使用方法

设备配置可以通过以下方式使用：

```typescript
import deviceConfigs from './config/deviceConfigs';
import { getProductConfig, getMainUiConfig, isFeatureEnabled } from './utils/deviceConfig';

// 获取特定产品的配置
const config = getProductConfig(productId);

// 检查特定功能是否启用
const isLightEnabled = isFeatureEnabled(productId, 'light');
```

## 迁移说明

从 `IdOdConfig.json` 迁移到 `deviceConfigs.ts` 后，我们获得了以下优势：
- 更好的 IDE 支持和自动补全
- 编译时类型检查
- 详细的代码注释
- 更易维护的配置管理