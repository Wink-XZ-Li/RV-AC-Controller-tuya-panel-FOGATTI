import React, { useState, useEffect, useRef } from 'react';
import { Text, View, Button, Image, syncTimerTask, getLaunchOptionsSync } from '@ray-js/ray';
import {Svg, Icon} from '@ray-js/svg';
import { useActions, useDevInfo, useDpSchema, useProps } from "@ray-js/panel-sdk";
import styles from './topTemperatureView.module.less';
import Strings from '@/i18n';
import { IconStatus, IconType, SvgIcon } from '../BottomControlView/IconButton/iconBotton';
import RayCircleProgress from '@ray-js/circle-progress';

// 根据传入的参数，计算每个图标的坐标位置
function getIconPositions(iconCount, radius, centerX, centerY) {
    const angleGap = iconCount>7?20:22.5; // 每两个 icon 的夹角
    const positions = [];

    let angleList = [];

    // 偶数数量：对称排布，比如 2 -> [258.75, 281.25]
    // 奇数数量：中间放一个在90˚，比如 3 -> [90, 247.5, 292.5]
    const half = Math.floor(iconCount / 2);

    if (iconCount % 2 === 1) {
        angleList.push(90);
        for (let i = 1; i <= half; i++) {
            angleList.push(90 - i * angleGap);
            angleList.push(90 + i * angleGap);
        }
    } else {
        for (let i = 1; i <= half; i++) {
            angleList.push(90 - angleGap / 2 - (i - 1) * angleGap);
            angleList.push(90 + angleGap / 2 + (i - 1) * angleGap);
        }
    }

    // 计算每个图标的位置
    for (const deg of angleList) {
        const rad = deg * Math.PI / 180;
        const x = centerX + radius * Math.cos(rad);
        const y = centerY + radius * Math.sin(rad);
        positions.push({ x, y });
    }

    return positions;
}

export default function TopTemperatureView() {
    const dpSchema = useDpSchema();
    const devInfo = useDevInfo();
    // const dpState = useProps(state => state); // 获取所有dpState
    const actions = useActions();

    const switch_power = useProps(state => state)["switch"]
    const unit = useProps(state => state)["temp_unit_convert"]
    const unitRef = useRef(unit);

    const temp_c = useProps(state => state)['temp_set']
    const temp_f = useProps(state => state)['temp_set_f']
    const temp_cRef = useRef(temp_c);
    const temp_fRef = useRef(temp_f);
    const sleep = useProps(state => state)["sleep"]
    const fanSpeed = useProps(state => state)["fan_speed_enum"]
    const mode = useProps(state => state)["mode"]
    const unitMode = useRef(mode);

    // 每次 mode 变化时，手动更新 ref
    useEffect(() => {
        unitMode.current = mode;
    }, [mode]);

    const fault = useProps(state => state)['fault']
    // const isSupportTurboSpeed = useProps(state => state)["support_turbo_speed"]
    // const isSupportAutoMode = useProps(state => state)["support_auto_mode"]
    // const isSupportLighting = useProps(state => state)["support_lighting"]

    const [localTempPrt, setLocalTempPrt] = useState(0);
    const [isPressingAdd, setIsPressingAdd] = useState(false);
    const [isPressingReduce, setIsPressingReduce] = useState(false);

    // const [isTiming, setIsTiming] = useState(false);

    const setTempMin = unitRef.current==='c' ? 16 : 61;
    const setTempMax = unitRef.current==='c' ? 31 : 88;

    const tempColor = '#63676B';

    const disable = !switch_power || (fault !== 0)

    const {
        query: { deviceId }
      } = getLaunchOptionsSync();
    // 更新是否有定时器在运行；
    // const updateIsTiming = () => {
    //     syncTimerTask({
    //         deviceId: deviceId,
    //         category: 'timer',
    //         success: (info) => {
    //             // setIsTiming(false)
    //             console.log('syncTimerTask: ', info)
    //             const hasActive = info.timers?.some(timer => timer.status);
    //             setIsTiming(hasActive);
    //         },
    //         fail: (err) => {
    //             console.warn('syncTimerTask fail', err);
    //         },
    //     })
    // }
    
    // 圆环图标的顺序
    // const iconsArray = () => {
    //     let icons: IconType[] = [IconType.cool, IconType.dry, IconType.heat, IconType.airSupply, IconType.timing, IconType.sleep]
    //     if (isSupportAutoMode) {
    //         icons.splice(3, 0, IconType.autoMode)
    //     }
    //     console.log('isSupportAutoMode: ',isSupportAutoMode, '; icons.length: ', icons.length)
    //     return icons
    // }

    // let iconsArray_noAuto: IconType[] = [
    //     IconType.airSupply,//1
    //     IconType.dry,//2
    //     IconType.heat,//3
    //     IconType.timing,//4
    //     IconType.cool,//5
    //     IconType.sleep,//6
    //     IconType.low,//7
    // ]

    // let iconsArray_auto: IconType[] = [
    //     IconType.dry,//1
    //     IconType.airSupply,//2
    //     IconType.autoMode,//3
    //     IconType.heat,//4
    //     IconType.timing,//5
    //     IconType.cool,//6
    //     IconType.sleep,//7
    //     IconType.low,//8
    // ]

    let iconsArray_auto: IconType[] = [
        IconType.airSupply,//1
        IconType.dry,//2
        IconType.heat,//3
        IconType.autoMode,//4
        IconType.cool,//5
        IconType.sleep,//6
        IconType.low,//7
    ]

    // 圆环中图标位置
    const iconPositions = getIconPositions(iconsArray_auto.length, 160, 375, 375)
    
    // 根据unitRef的值返回温度单位
    const tempUnit = () : string => {
        if (unitRef.current === "c") {
            return "℃"
        } else if (unitRef.current === 'f') {
        // 如果unitRef的值为"f"，则返回"℉"
            return "℉"
        } else {
            return "_ _"
        }
    }

    // useEffect(() => {
    //     updateIsTiming();
    // //     console.log('updateIsTiming')
    // }, [deviceId])
    
    useEffect(() => {
        temp_cRef.current = temp_c;
        temp_fRef.current = temp_f;
        unitRef.current = unit;
        setLocalTempPrt(tempToProgress(unit==='c'?temp_c:temp_f))
    }, [temp_c, temp_f, unit]);
    
    // 定义一个函数handleMove，接收一个参数v
    const handleMove = (v: number) => {
        if (unitMode.current==='airSupply') {
            return
        } else {
        // 调用setLocalTempPrt函数，将参数v传入
            setLocalTempPrt(v);
        }
    };
    // 处理结束函数
    const handleEnd = (v: number) => {
        console.log('mode: ', unitMode.current)
        if (unitMode.current==='airSupply') {
            return
        } else {
            // 设置本地温度
            setLocalTempPrt(v);
            // 将进度转换为温度
            const temp = progressToTemp(v);
            // 设置温度
            setTemp(temp);
        }
    };

    // 进度条值 -> 温度值
    function progressToTemp(progress: number): number {
        const min = unitRef.current === 'c' ? 16 : 61;
        const max = unitRef.current === 'c' ? 31 : 88;
        const temp = Math.round(min + progress * (max - min) / 100);
        return temp;
      }
    
    // 温度值 -> 进度条值
    function tempToProgress(temp: number): number {
        console.log('tempToProgress: ', unitRef)
        const min = unitRef.current==='c' ? 16 : 61
        const max = unitRef.current==='c' ? 31 : 88
        const pro = (temp - min) * (100) / (max - min)
        console.log('tempToProgress: ', pro)
        return pro
    }

    // 设置温度函数
    function setTemp(temp: number) {
        // 如果温度小于最小温度或大于最大温度，则返回
        if (temp < (unitRef.current==='c' ? 16 : 61) || temp > (unitRef.current==='c' ? 31 : 88)) {
            return;
        }
        // 如果当前单位为摄氏度，则设置温度
        if (unitRef.current === 'c') {   
            actions["temp_set"].set(temp)
        // 否则，设置华氏度温度
        } else {
            actions["temp_set_f"].set(temp)
        }
    }

    // 添加温度
    function addTemp() {
        // 获取当前温度
        var temp = unitRef.current==='c'?temp_cRef.current:temp_fRef.current
        // 温度加1
        temp += 1;
        // 设置温度
        setTemp(temp);
    }

    // 减少温度
    function reduceTemp() {
        var temp = unitRef.current==='c'?temp_cRef.current:temp_fRef.current
        temp -= 1;
        setTemp(temp);
    }

    // 长按温度➕
    React.useEffect(() => {
        let timerId;
        var temp = unit==='c'?temp_c:temp_f
        const incrementTemperature = () => {
        temp+=1
        if (temp===setTempMax+1) {return}
        setTemp(temp)
        timerId = setTimeout(incrementTemperature, 500); // 每100毫秒递增一次温度
        };

        if (isPressingAdd) {
        timerId = setTimeout(incrementTemperature, 500); // 按钮按下后，延迟500毫秒启动递增温度的定时器
        } else {
        clearTimeout(timerId); // 按钮释放后清除定时器
        }

        return () => clearTimeout(timerId); // 组件卸载时清除定时器
    }, [isPressingAdd]);

    // 长按温度➖
    React.useEffect(() => {
        let timerId;
        var temp = unit==='c'?temp_c:temp_f
        const setIsPressingReduce = () => {
        temp-=1
        if (temp===setTempMin-1) {return}
        setTemp(temp)
        timerId = setTimeout(setIsPressingReduce, 500); // 每100毫秒递增一次温度
        };

        if (isPressingReduce) {
        timerId = setTimeout(setIsPressingReduce, 500); // 按钮按下后，延迟500毫秒启动递增温度的定时器
        } else {
        clearTimeout(timerId); // 按钮释放后清除定时器
        }

        return () => clearTimeout(timerId); // 组件卸载时清除定时器
    }, [isPressingReduce]);

    const cricleView = (
        <View className={`${styles.newTempView}`}>
            {/* 漫反射背景 */}
            <Image className={styles.bgColor} src= {require('src/images/bgColor.png')} ></Image>
            {/* 白色圆环 */}
            <View className={styles.whiteCircle}></View>
            {/* 温度滑条 */}
            <View className={styles.sliderView}>
                <RayCircleProgress
                className={styles.slider} 
                value={localTempPrt}
                startDegree={180}
                offsetDegree={180}
                ringRadius={135}
                innerRingRadius={128}
                thumbBorderWidth={16}
                colorList={[
                    { offset: 0, color: 'rgb(111,207,242)'},
                    { offset: 0.1, color: 'rgb(111,207,242)'},
                    { offset: 0.3, color: 'rgb(115,204,237)'},
                    { offset: 0.48, color: 'rgb(170,158,153)'},
                    { offset: 0.6, color: 'rgb(248,95,49)'},
                  ]}
                onTouchMove={handleMove}
                onTouchEnd={handleEnd}
                />
            </View>
            {/* 调温按钮 */}
            <View className={styles.tempBtn}>
                <Button 
                onClick={reduceTemp}
                onLongClick={() => {
                    setIsPressingReduce(true)
                }}
                onTouchEnd={() => {
                    setIsPressingReduce(false)
                }}
                >
                    <Svg width='60' height='60' viewBox="0 0 7.8 0.53">
                    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="0.3" /> 
                        <feOffset dx="0.2" dy="0.2" result="offsetblur" />       
                        <feFlood flood-color="rgba(0,0,0,0.3)" />             
                        <feComposite in2="offsetblur" operator="in" />
                        <feMerge>
                        <feMergeNode />
                        <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <linearGradient id="id0" gradientUnits="userSpaceOnUse" x1="0.17" y1="0.53" x2="7.51" y2="-0">
                        <stop offset="0" style="stop-opacity:1; stop-color:#5D9FFF"/>
                        <stop offset="0.321569" style="stop-opacity:1; stop-color:#7CC0F7"/>
                        <stop offset="1" style="stop-opacity:1; stop-color:#9BE1EF"/>
                    </linearGradient>
                        <path fill='url(#id0)' filter='url(#shadow)' d="M0.27 0l7.26 0c0.07,0 0.14,0.03 0.19,0.08 0.05,0.05 0.08,0.11 0.08,0.19 0,0.07 -0.03,0.14 -0.08,0.19 -0.05,0.05 -0.11,0.08 -0.19,0.08l-7.26 0c-0.07,0 -0.14,-0.03 -0.19,-0.08 -0.05,-0.05 -0.08,-0.11 -0.08,-0.19 0,-0.07 0.03,-0.14 0.08,-0.19 0.05,-0.05 0.11,-0.08 0.19,-0.08z"/>
                    </Svg>
                </Button>
                <Button 
                onClick={addTemp}
                onLongClick={() => {
                    setIsPressingAdd(true)
                }}
                onTouchEnd={() => {
                    setIsPressingAdd(false)
                }}
                >
                    <Svg width='60' height='60' viewBox="0 0 9.79 9.79">
                    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="0.3" /> 
                        <feOffset dx="0.2" dy="0.2" result="offsetblur" />       
                        <feFlood flood-color="rgba(0,0,0,0.3)" />             
                        <feComposite in2="offsetblur" operator="in" />
                        <feMerge>
                        <feMergeNode />
                        <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <linearGradient id="id0" gradientUnits="userSpaceOnUse" x1="0.19" y1="4.93" x2="9.46" y2="4.88">
                        <stop offset="0" style="stop-opacity:1; stop-color:#5D9FFF"/>
                        <stop offset="0.321569" style="stop-opacity:1; stop-color:#7CC0F7"/>
                        <stop offset="1" style="stop-opacity:1; stop-color:#9BE1EF"/>
                    </linearGradient>
                        <path fill='url(#id0)' filter='url(#shadow)' d="M4.56 9.46l0 -4.23 -4.23 0c-0.09,0 -0.18,-0.04 -0.24,-0.1 -0.06,-0.06 -0.1,-0.14 -0.1,-0.24 0,-0.09 0.04,-0.18 0.1,-0.24 0.06,-0.06 0.14,-0.1 0.24,-0.1l4.23 0 0 -4.23c0,-0.09 0.04,-0.18 0.1,-0.24 0.06,-0.06 0.14,-0.1 0.24,-0.1 0.09,0 0.18,0.04 0.24,0.1 0.06,0.06 0.1,0.14 0.1,0.24l0 4.23 4.23 0c0.09,0 0.18,0.04 0.24,0.1 0.06,0.06 0.1,0.14 0.1,0.24 0,0.09 -0.04,0.18 -0.1,0.24 -0.06,0.06 -0.14,0.1 -0.24,0.1l-4.23 0 0 4.23c0,0.09 -0.04,0.18 -0.1,0.24 -0.06,0.06 -0.14,0.1 -0.24,0.1 -0.09,0 -0.18,-0.04 -0.24,-0.1 -0.06,-0.06 -0.1,-0.14 -0.1,-0.24z"/>
                    </Svg>
                </Button>
            </View>
            {/* 温度字段 */}
            <View className={styles.setTemp}>
                <View className={styles.tempTextGroup}>
                    <Text className={styles.tempUnit} style={{opacity: 0}}>{tempUnit()}</Text>
                    <Text className={styles.tempNum} style={{color: tempColor}}>{progressToTemp(localTempPrt)}</Text>
                    <Text className={styles.tempUnit} style={{color: tempColor}}>{tempUnit()}</Text>
                </View>
                <Text className={styles.tempStr}>Setting Temperature</Text>
            </View>
            {/* 图标 */}
            <View className={styles.icons}>
            {iconPositions.map((pos, index) => {
                // IconType.cool, IconType.dry, IconType.heat, IconType.autoMode, IconType.airSupply, IconType.timing, IconType.sleep
                var status = IconStatus.on;
                if (iconsArray_auto[index] === IconType.cool) {
                    status = mode==='cool'?IconStatus.on:IconStatus.off;
                }
                else if (iconsArray_auto[index] === IconType.dry) {
                    status = mode==='dry'?IconStatus.on:IconStatus.off;
                }
                else if (iconsArray_auto[index] === IconType.heat) {
                    status = mode==='heat'?IconStatus.on:IconStatus.off;
                }
                else if (iconsArray_auto[index] === IconType.autoMode) {
                    status = mode==='autoMode'?IconStatus.on:IconStatus.off;
                }
                else if (iconsArray_auto[index] === IconType.airSupply) {
                    status = mode==='airSupply'?IconStatus.on:IconStatus.off;
                }
                else if (iconsArray_auto[index] === IconType.low) {
                    let type = IconType.low;
                    if (fanSpeed === 'low') {
                        type = IconType.low;
                    }
                    else if (fanSpeed === 'middle') {
                        type = IconType.medium;
                    }
                    else if (fanSpeed === 'high') {
                        type = IconType.high;
                    }
                    else if (fanSpeed === 'turbo') {
                        type = IconType.trubo;
                    }
                    else if (fanSpeed === 'auto') {
                        type = IconType.autoSpeed;
                    }
                    return (
                        <SvgIcon
                        iconType={type}
                        iconStatus={IconStatus.on}
                        left={(pos.x - 37 / 2)+'rpx'}
                        top={(pos.y - 37 / 2)+'rpx'}
                        width={18.5} height={18.5}
                        />
                    )
                }
                // else if (iconsArray_auto[index] === IconType.timing) {
                //     status = isTiming?IconStatus.on:IconStatus.off;
                //     // console.log('isTiming: ', isTiming)
                // }
                else if (iconsArray_auto[index] === IconType.sleep) {
                    status = sleep?IconStatus.on:IconStatus.off;
                }
                return (
                    <SvgIcon
                    iconType={iconsArray_auto[index]}
                    iconStatus={status}
                    left={(pos.x - 37 / 2)+'rpx'}
                    top={(pos.y - 37 / 2)+'rpx'}
                    width={18.5} height={18.5}
                    />
                )
                
            })}
            </View>
        </View>
    )

    return (
        cricleView
    )
}


