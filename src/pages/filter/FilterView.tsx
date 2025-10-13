import React, { useRef, useState } from 'react';
import { View, setNavigationBarTitle, Button, openURL, showActionSheet, showModal, Image } from '@ray-js/ray';
import { useActions, useDevInfo, useDpSchema, useProps } from "@ray-js/panel-sdk";
import styles from './FilterView.module.less';
import Svg from '@ray-js/svg';

export default function FilterView() {
    const devInfo = useDevInfo();
    const pid = devInfo['productId'];
    const dpState = useProps(state => state);
    const actions = useActions();

    const filter_unclean_days = dpState['filter_unclean_days'];
    const reset_filter_timer = dpState['reset_filter_timer'];
    const filter_health = dpState['filter_health'];

    setNavigationBarTitle({title: "Filter Clean"})
    return (
        <View className={styles.view}>
            <View className={styles.view2}>
            <View className={styles.section}>
                <Image className={styles.image} src= {require('src/images/filter.png')} />
            </View>
            <View className={`${styles.textSection} ${styles.section}`}>
                <View className={styles.row}>
                    <View>Filter Status</View>
                    <View className={styles.content}>Remaining {filter_health}%</View>
                </View>
                {/* <View className={styles.row}>
                    <View>Days Used</View>
                    <View className={styles.content}>{filter_unclean_days} Days</View>
                </View> */}
            </View>
            </View>
            <Button 
                className={`${styles.section} ${styles.reset}`}
                onClick={ () => {
                    showModal({
                        title: 'Reset Filter', 
                        content: 'Are you sure you want to reset the filter?',
                        cancelText: 'Cancel',
                        confirmText: 'Confirm',
                        showCancel: true,
                        success: (res) => {
                            if (res.confirm) {
                                console.log('User clicked confirm');
                                actions['reset_filter_timer'].set(true);
                            }
                        }
                    })
                }}
            >
                <View style={{display: 'flex', padding: '40rpx',textAlign: 'center', fontSize: 'x-large', fontWeight: 'normal'}}>Reset</View>
            </Button>
        </View>
    )
}