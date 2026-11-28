import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

export async function registerForPushNotifications() {
    if (!Device.isDevice) {
        console.warn('⚠️  Must use a real physical device — not a simulator');
        return null;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }

    if (finalStatus !== 'granted') {
        console.error('❌ Push permission denied');
        return null;
    }

    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('alerts', {
            name: 'Safety Alerts',
            importance: Notifications.AndroidImportance.MAX,
        });
    }

    const token = await Notifications.getExpoPushTokenAsync();
    console.log('✅ Your Expo Push Token:', token.data);
    return token.data;
}