import React, { useState, useEffect, useRef } from 'react';
import { Text, View, Button, Picker, showModal, vibrateShort, openTimerPage, navigateTo, getLaunchOptionsSync } from '@ray-js/ray';
import {Svg, Icon} from '@ray-js/svg';
import { useActions, useDevice, useDevInfo, useDpSchema, useProps } from "@ray-js/panel-sdk";
import styles from './bottomControlView.module.less';
import Slider from '@ray-js/components-ty-slider';
import IconButton, { IconStatus, IconType, SvgIcon } from './IconButton/iconBotton';
import { createSelectorQuery } from '@ray-js/ray';
import { useDeviceConfig } from '@/hooks/useDeviceConfig';
import LightControl from '@/components/LightControl/LightControl';


type BottomControlViewProps = {
    onCollapsedHeight?: (v: number) => void;
    onSetContentIndex?: (v: number) => void;
    onMaxHeight?: (v: number) => void;
    onUsingSlider: (v: boolean) => void;
};

export default function BottomControlView(props: BottomControlViewProps) {
    const dpSchema = useDpSchema();
    // const devId = useDevice(d => d.devInfo.devId);
    const {
        query: { deviceId }
      } = getLaunchOptionsSync();

    // const dpState = useProps(state => state); // 获取所有dpState
    const actions = useActions();

    // 获取设备配置
    const { 
        pid, 
        sleep: showSleep, 
        light: showLight, editBrightness, editTemp, editRGB, 
        filter: showFilter, 
        heatMode: showHeatMode,
        autoMode: showAutoMode,
        turboSpeed: showTurboSpeed,
        offSpeed: showOffSpeed,
        furnace: showFurnace
    } = useDeviceConfig();

    const switch_power = useProps(state => state)["switch"]
    const temp_c = useProps(state => state)['temp_set']
    const temp_f = useProps(state => state)['temp_set_f']
    const mode = useProps(state => state)["mode"]
    const fanSpeed = useProps(state => state)["fan_speed_enum"]
    const furnaceSwitch = useProps(state => state)["heat"]
    const sleep = useProps(state => state)["sleep"]
    const filter_health = useProps(state => state)["filter_health"]
    // 扫风档位
    const gearVertical = useProps(state => state)["gear_vertical"]
    const swing = useProps(state => state)["switch_horizontal"]

    const unit = useProps(state => state)["temp_unit_convert"]
    
    const unitRef = useRef(unit);
    
    const fault = useProps(state => state)['fault']
    const disable = !switch_power || (fault !== 0)

    // 灯光控制
    const light = useProps(state => state)["light"]
    const colorTemp = useProps(state => state)["color_temp"]
    const brightness = useProps(state => state)["brightness"]

    // 1: 风速；2: 模式；3: 扫风；其他：隐藏
    const [controlContentIndex, setControlContentIndex] = useState(0);

    // 小三角定位
    const [triangleLeft, setTriangleLeft] = useState(0);

    useEffect(() => {
        if (disable) {
            setControlContentIndex(0);
        }
      }, [disable]);

    useEffect(() => {
        unitRef.current = unit;
    }, [unit]);

    useEffect(() => {
        createSelectorQuery()
            .select('#collapsedMarker')
            .boundingClientRect(rect => {
                if (rect?.height) {
                    props.onCollapsedHeight?.(rect.height);
                }
            })
            .exec();
    }, []);

    // 用于更新内容索引，判断抽屉是否要自动弹出；
    useEffect(() => {
        props.onSetContentIndex(controlContentIndex)
    }, [controlContentIndex]);

    // 更新最大高度，用于收缩空白区域
    useEffect(() => {
        setTimeout(() => {
        createSelectorQuery()
            .select('#subDrawer')
            .boundingClientRect(rect => {
                if (rect?.height) {
                    props.onMaxHeight?.(rect.height);
                }
            })
            .exec();
        }, 200);
    }, [controlContentIndex]);

    // 生成小三角形
    useEffect(() => {
        let targetId = '';
        if (controlContentIndex === 1) {
            targetId = '#speedBtn';
        } else if (controlContentIndex === 2) {
            targetId = '#modeBtn';
        } else if (controlContentIndex === 3) {
            targetId = '#swingBtn';
        } else {
            setTriangleLeft(0);
            return;
        }
    
        createSelectorQuery()
            .select(targetId)
            .boundingClientRect(rect => {
                if (rect) {
                    // 计算三角形的 left 值，让它居中在按钮下方
                    const center = rect.left + rect.width / 2;
                    setTriangleLeft(center - 14); // -6 是为了让小三角居中（假设三角形宽度 12px）
                }
            })
            .exec();
    }, [controlContentIndex]);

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

/**
 * 打开定时器页面函数
 * 用于配置设备的定时器相关参数
 */
    function myOpenTimerPage() {
        const setTempCRangeKeys = Array.from({ length: 16 }, (_, i) => i + 16);
        const setTempFRangeKeys = Array.from({ length: 28 }, (_, i) => i + 61);

        openTimerPage({
            deviceId,
            category: 'timer',
            data: [
                {
                    dpName: 'Switch',
                    dpId: 1,
                    rangeKeys: [true, false],
                    selected: switch_power?0:1,
                    rangeValues: ['On', 'Off']
                },
                unitRef.current==='c'&&{
                    dpName: 'Set Temperature('+tempUnit()+')',
                    dpId: 2,
                    selected: setTempCRangeKeys.findIndex(item=>item===temp_c),
                    rangeKeys:setTempCRangeKeys,
                    rangeValues: Array.from({ length: 16 }, (_, i) => (i + 16).toString())
                },
                unitRef.current==='f'&&{
                    dpName: 'Set Temperature('+tempUnit()+')',
                    dpId: 24,
                    selected: setTempFRangeKeys.findIndex(item=>item===temp_f),
                    rangeKeys: setTempFRangeKeys,
                    rangeValues: Array.from({ length: 28 }, (_, i) => (i + 61).toString())
                },
                // {
                //     dpName: 'Speed',
                //     dpId: 5,
                //     selected: speedRangeKeys.findIndex(item=>item===fanSpeed),
                //     rangeKeys: speedRangeKeys,
                //     rangeValues: ['Low', 'Middle', 'High']
                // },
                // {
                //     dpName: 'Mode',
                //     dpId: 4,
                //     selected: modeRangeKeys.findIndex(item=>item===mode),
                //     rangeKeys: modeRangeKeys,
                //     rangeValues: ['Cool', 'Heat', 'Air Supply', 'Dry', 'Auto']
                // }
            ].filter(Boolean)
            ,
            success: () => {
                console.log('openTimerPage success');
            },
            fail: (error) => {
                console.log('openTimerPage fail', error);
            }
        })
    }

    // 如果是干燥模式，风速不可调
    if (mode==='dry') {
        if (controlContentIndex === 1) {
            setControlContentIndex(0);
        }
    }

    return (
        <View className={styles.view}>
            <View id="subDrawer" style={{backdropFilter: 'blur(8px)'}}>
                <View id="collapsedMarker">
                    {/* 滑动图标 */}
                    <View className={styles.dragHandle}>
                        <View className={styles.handleIndicator} />
                    </View>
                
                    {/* 主控制group */}
                    <View className={styles.controlGroup} style={(controlContentIndex !== 0)&&{marginBottom: '0px'}}>
                        {/* <IconButton 
                        iconType={IconType.swing} 
                        iconStatus={swing ? IconStatus.selected : IconStatus.on} 
                        disabled={!switch_power&&fault !== 0}
                        onclick={() =>{
                            actions["switch_horizontal"].set(!swing);
                        }}/> */}

                        <IconButton iconType={IconType.timing} iconStatus={IconStatus.on} onclick={() =>{
                            myOpenTimerPage()
                        }}/>
                        
                        <IconButton 
                        id='speedBtn' 
                        iconType={IconType.speed} 
                        iconStatus={controlContentIndex === 1 ? IconStatus.selected : IconStatus.on} 
                        disabled={disable || mode==='dry'}
                        onclick={() =>{
                            if (controlContentIndex !== 1) {
                                setControlContentIndex(1);
                            } else {
                                setControlContentIndex(0);
                            }  
                        }}/>
                        <IconButton 
                        id='modeBtn' 
                        iconType={IconType.mode} 
                        iconStatus={controlContentIndex === 2 ? IconStatus.selected : IconStatus.on} 
                        disabled={disable}
                        onclick={() =>{
                            if (controlContentIndex !== 2) {
                                setControlContentIndex(2);
                            } else {
                                setControlContentIndex(0);
                            }
                        }}/>
                        <IconButton 
                        iconType={IconType.power} 
                        iconStatus={switch_power ? IconStatus.selected : IconStatus.on} 
                        disabled={!switch_power&&fault !== 0}
                        onclick={() =>{
                            actions["switch"].set(!switch_power);
                        }}/>
                    </View>

                    {(controlContentIndex !== 0) && (
                        <View className={styles.triangleIndicator} style={{ left: `${triangleLeft}px` }} />
                    )}
                </View>

                {/* 扫风控制 */}
                <View className={`${controlContentIndex===3?styles.controlGroupShow:styles.controlGroupCollapse} ${controlContentIndex===3&&styles.swingHeight}`} id='swingMarker'>
                    <IconButton iconType={IconType.swing30} iconStatus={gearVertical === '30' ? IconStatus.selected : IconStatus.on} onclick={() =>{
                        if (gearVertical !== '30') {actions["gear_vertical"].set('30')}
                    }}/>
                    <IconButton iconType={IconType.swing60} iconStatus={gearVertical === '60' ? IconStatus.selected : IconStatus.on} onclick={() =>{
                        if (gearVertical !== '60') {actions["gear_vertical"].set('60')}
                    }}/>
                    <IconButton iconType={IconType.swing90} iconStatus={gearVertical === '90' ? IconStatus.selected : IconStatus.on} onclick={() =>{
                        if (gearVertical !== '90') {actions["gear_vertical"].set('90')}
                    }}/>
                    <IconButton iconType={IconType.swingAuto} iconStatus={gearVertical === 'auto' ? IconStatus.selected : IconStatus.on} onclick={() =>{
                        if (gearVertical !== 'auto') {actions["gear_vertical"].set('auto')}
                    }}/>
                </View>

                {/* 模式控制 */}
                <View className={`${controlContentIndex===2?styles.controlGroupShow:styles.controlGroupCollapse} ${controlContentIndex===2&&(showHeatMode&&showAutoMode)&&styles.modeHeight}`} id='modeMarker'>
                    <IconButton 
                    iconType={IconType.cool} 
                    iconStatus={mode === 'cool' ? IconStatus.selected : IconStatus.on} 
                    disabled={furnaceSwitch}
                    onclick={() =>{
                        if (mode !== 'cool') {actions["mode"].set('cool')}
                    }}/>
                    {showHeatMode && <IconButton iconType={IconType.heat} iconStatus={mode === 'heat' ? IconStatus.selected : IconStatus.on} onclick={() =>{
                        if (mode !== 'heat') {actions["mode"].set('heat')}
                    }}/>}
                    <IconButton iconType={IconType.airSupply} iconStatus={mode === 'airSupply' ? IconStatus.selected : IconStatus.on} onclick={() =>{
                        if (mode !== 'airSupply') {actions["mode"].set('airSupply')}
                    }}/>
                    <IconButton 
                    iconType={IconType.dry} 
                    iconStatus={mode === 'dry' ? IconStatus.selected : IconStatus.on} 
                    disabled={furnaceSwitch}
                    onclick={() =>{
                        if (mode !== 'dry') {actions["mode"].set('dry')}
                    }}/>
                    {showAutoMode && <IconButton iconType={IconType.autoMode} iconStatus={mode === 'autoMode' ? IconStatus.selected : IconStatus.on} onclick={() =>{
                        if (mode !== 'autoMode') {actions["mode"].set('autoMode')}
                    }}/>}
                </View>

                {/* 风速控制 */}
                {(!showOffSpeed||!(showOffSpeed&&(mode=='airSupply'||furnaceSwitch&&mode=='heat')))&&
                <View className={`${controlContentIndex===1?styles.speedGroupShow:styles.speedGroupCollapse} ${controlContentIndex===1&&styles.speedHeight}`} id='speedMarker'> 
                    <View style={{touchAction: 'pan-x'}}>
                        <Slider
                            min={0}
                            max={showTurboSpeed ? 3 : 2}
                            maxTrackHeight="46rpx"
                            maxTrackRadius="23rpx"
                            maxTrackColor="#ffffff"
                            minTrackHeight="46rpx"
                            minTrackColor="linear-gradient(to right, #8adcec, #4c99fa)"
                            hideThumbButton={fanSpeed === 'auto'}
                            value={fanSpeed === 'turbo' ? 3 : (fanSpeed === 'low' ? 0 : (fanSpeed === 'middle' ? 1 : 2))}
                            onChange={() => {
                              props.onUsingSlider(true)  
                            }}
                            onAfterChange={(value) => {
                                props.onUsingSlider(false)  
                                if (value === 0) {actions["fan_speed_enum"].set('low')}
                                else if (value === 1) {actions["fan_speed_enum"].set('middle')}
                                else if (value === 2) {actions["fan_speed_enum"].set('high')}
                                else if (value === 3) {actions["fan_speed_enum"].set('turbo')}
                            }}
                            
                        />
                    </View>
                    <View className={styles.speedGroupIconRow}>
                        <View style={{width: "20px", height:"20px", display: 'flex'}}>
                            <SvgIcon iconType={IconType.low} iconStatus={IconStatus.on} width={18.5} height={18.5}/>
                        </View>
                        <View style={{width: "20px", height:"20px", display : 'flex'}}>
                            <SvgIcon iconType={IconType.medium} iconStatus={IconStatus.on} width={18.5} height={18.5}/>
                        </View>
                        <View style={{width: "20px", height:"20px", display : 'flex'}}>
                            <SvgIcon iconType={IconType.high} iconStatus={IconStatus.on} width={18.5} height={18.5}/>
                        </View>
                        {showTurboSpeed &&
                        <View style={{width: "20px", height:"20px", display : 'flex'}}>
                            <SvgIcon iconType={IconType.turbo} iconStatus={IconStatus.on} width={18.5} height={18.5}/>
                        </View>
                        }
                    </View>
                </View>}

                {/* 风速控制 送风模式，风速可关闭；当取暖器联动开启，制热模式，风速可关闭 */}
                {showOffSpeed&&(mode=='airSupply'||furnaceSwitch&&mode=='heat')&&
                <View className={`${controlContentIndex===1?styles.speedGroupShow:styles.speedGroupCollapse} ${controlContentIndex===1&&styles.speedHeight}`} id='speedMarker'> 
                    <View style={{touchAction: 'pan-x'}}>
                        <Slider
                            min={0}
                            max={4}//{showTurboSpeed ? 4 : 3}
                            maxTrackHeight="46rpx"
                            maxTrackRadius="23rpx"
                            maxTrackColor="#ffffff"
                            minTrackHeight="46rpx"
                            minTrackColor="linear-gradient(to right, #8adcec, #4c99fa)"
                            hideThumbButton={fanSpeed === 'auto'}
                            value={fanSpeed === 'turbo' ? 4 : (fanSpeed === 'low' ? 1 : (fanSpeed === 'middle' ? 2 : (fanSpeed === 'high' ? 3 : 0)))}
                            onChange={() => {
                              props.onUsingSlider(true)  
                            }}
                            onAfterChange={(value) => {
                                props.onUsingSlider(false)
                                if (value === 0) {actions["fan_speed_enum"].set('off')}
                                else if (value === 1) {actions["fan_speed_enum"].set('low')}
                                else if (value === 2) {actions["fan_speed_enum"].set('middle')}
                                else if (value === 3) {actions["fan_speed_enum"].set('high')}
                                else if (value === 4) {actions["fan_speed_enum"].set('turbo')}
                            }}
                        />
                    </View>
                    <View className={styles.speedGroupIconRow}>
                        <View style={{width: "20px", height:"20px", display: 'flex',color: 'black'}}>
                            off
                        </View>
                        <View style={{width: "20px", height:"20px", display: 'flex'}}>
                            <SvgIcon iconType={IconType.low} iconStatus={IconStatus.on} width={18.5} height={18.5}/>
                        </View>
                        <View style={{width: "20px", height:"20px", display : 'flex'}}>
                            <SvgIcon iconType={IconType.medium} iconStatus={IconStatus.on} width={18.5} height={18.5}/>
                        </View>
                        <View style={{width: "20px", height:"20px", display : 'flex'}}>
                            <SvgIcon iconType={IconType.high} iconStatus={IconStatus.on} width={18.5} height={18.5}/>
                        </View>
                        {showTurboSpeed &&
                        <View style={{width: "20px", height:"20px", display : 'flex'}}>
                            <SvgIcon iconType={IconType.turbo} iconStatus={IconStatus.on} width={18.5} height={18.5}/>
                        </View>
                        }
                    </View>
                </View>}
                
                {/* 副控制 + 灯光 group */}
                {(showLight || showSleep) && 
                <View className={styles.lightControlGroup}>
                    <View style={{gridTemplateColumns: "repeat(4, 1fr)", gap: "60rpx", display: 'grid'}}>
                        {showLight && 
                        <IconButton 
                        iconType={IconType.lighting} 
                        iconStatus={light ? IconStatus.selected : IconStatus.on} 
                        disabled={fault !== 0}
                        onclick={() =>{
                            actions["light"].set(!light);
                        }}/>}
                        {showSleep && 
                        <IconButton 
                        iconType={IconType.sleep} 
                        iconStatus={sleep ? IconStatus.selected : IconStatus.on} 
                        disabled={disable||(mode !== 'heat' && mode !== 'cool')}
                        onclick={() =>{
                            actions["sleep"].set(!sleep);
                        }}/>}
                        {showFurnace && 
                        <IconButton 
                        iconType={IconType.heatLink} 
                        iconStatus={furnaceSwitch ? IconStatus.selected : IconStatus.on}
                        disabled={switch_power&&(mode==='cool'||mode==='dry')} 
                        onclick={() =>{
                            actions["heat"].set(!furnaceSwitch);
                        }}/>}
                    </View>

                    {/* 灯光控制组件 - 根据设备配置显示不同类型的灯光控制 */}
                    {showLight &&
                    <LightControl editBrightness={editBrightness} editTemp={editTemp}
                    onUsingSlider={props.onUsingSlider}
                    />}
                </View>}

                {/* 滤芯 */}
                {showFilter && <View className={styles.filter}>
                    <Button 
                        className={styles.sectionBtn}
                        onClick={ () => {
                            navigateTo({url: '/pages/filter/FilterView'})
                        }}
                    >
                        <View className={styles.sectionTitle} style={{marginBottom: '5%'}}>
                            <Text className={styles.filterIcon}>{filter_health}%</Text>
                            <Text className={styles.sectionTitleText}>Filter</Text>
                        </View>

                        <Svg style={{marginRight: '0',  width: '49px', height:'19px'}} viewBox="0 0 5.17 9.44">
                            <path fill='black' fill-rule='nonzero' d="M5.04 4.44l-4.56 -4.44 -0.47 0.48 4.37 4.24 -4.37 4.24 0.47 0.49 4.57 -4.45c0.02,-0.02 0.05,-0.05 0.06,-0.07 0.11,-0.18 0.07,-0.34 -0.07,-0.49z"/>
                        </Svg>
                    </Button>
                </View>}
 
                {/* 图表 */}
                <View className={styles.filter}>
                    <Button 
                        className={styles.sectionBtn}
                        onClick={ () => {
                            navigateTo({url: '/pages/history/index'})
                        }}
                    >
                        <View className={styles.sectionTitle} style={{marginBottom: '5%'}}>
                            <Svg 
                            className={styles.reportIcon}
                            style={{padding: '5px'}}
                            width='40px' height='40px'
                            viewBox="0 0 25.17 25.17">
                                <defs>
                                    <linearGradient id="id0" gradientUnits="userSpaceOnUse" x1="12.06" y1="1.3" x2="12.1" y2="22.63">
                                        <stop offset="0" style="stop-opacity:1; stop-color:#5D9FFF"/>
                                        <stop offset="0.411765" style="stop-opacity:1; stop-color:#7CC0F7"/>
                                        <stop offset="1" style="stop-opacity:1; stop-color:#9BE1EF"/>
                                    </linearGradient>
                                </defs>
                                <path fill="url(#id0)" d="M24.3 22.13l-21.87 0c-0.19,0 -0.36,-0.08 -0.49,-0.2 -0.13,-0.13 -0.2,-0.3 -0.2,-0.49l0 -4 6.1 -8.13c0.08,-0.1 0.17,-0.17 0.26,-0.21 0.09,-0.04 0.16,-0.06 0.23,-0.06 0.08,-0.01 0.17,-0.01 0.26,0.02l0 0c0.1,0.03 0.19,0.08 0.28,0.16l4.3 4.12c0.24,0.23 0.52,0.4 0.83,0.52 0.3,0.12 0.63,0.17 0.96,0.15 0.33,-0.01 0.65,-0.1 0.94,-0.24 0.29,-0.14 0.56,-0.34 0.78,-0.59l8.27 -9.43c0.16,-0.18 0.23,-0.41 0.21,-0.63 -0.01,-0.22 -0.11,-0.44 -0.29,-0.59l-0.02 -0.02c-0.18,-0.15 -0.4,-0.21 -0.61,-0.2 -0.22,0.01 -0.43,0.11 -0.59,0.29 -2.54,2.94 -6.03,6.44 -8.28,9.44 -0.07,0.07 -0.14,0.12 -0.21,0.16l-0.01 0c-0.09,0.04 -0.17,0.06 -0.24,0.07 -0.09,0.01 -0.2,0 -0.3,-0.04 -0.08,-0.03 -0.16,-0.08 -0.24,-0.15l-4.3 -4.12c-0.25,-0.24 -0.55,-0.42 -0.87,-0.53 -0.32,-0.11 -0.67,-0.16 -1.01,-0.13 -0.34,0.03 -0.68,0.13 -0.97,0.29 -0.3,0.16 -0.56,0.39 -0.77,0.67l-4.71 6.28 0 -12.37c0,-0.24 -0.1,-0.46 -0.25,-0.61 -0.16,-0.16 -0.37,-0.25 -0.61,-0.25 -0.24,0 -0.46,0.1 -0.61,0.25 -0.16,0.16 -0.25,0.37 -0.25,0.61l0 19.26c0,0.67 0.27,1.28 0.71,1.72 0.44,0.44 1.05,0.71 1.72,0.71l21.87 0c0.24,0 0.46,-0.1 0.61,-0.25 0.16,-0.16 0.25,-0.38 0.25,-0.62 0,-0.24 -0.1,-0.46 -0.25,-0.62 -0.15,-0.16 -0.37,-0.25 -0.61,-0.25z"/>
                            </Svg>
                            <Text className={styles.sectionTitleText}>Consumption Report</Text>
                        </View>

                        <Svg style={{marginRight: '0',  width: '49px', height:'19px'}} viewBox="0 0 5.17 9.44">
                            <path fill='black' fill-rule='nonzero' d="M5.04 4.44l-4.56 -4.44 -0.47 0.48 4.37 4.24 -4.37 4.24 0.47 0.49 4.57 -4.45c0.02,-0.02 0.05,-0.05 0.06,-0.07 0.11,-0.18 0.07,-0.34 -0.07,-0.49z"/>
                        </Svg>
                    </Button>
                </View>
                <View style={{height: "4.5px"}}></View>
            </View>
        </View>
    )
}