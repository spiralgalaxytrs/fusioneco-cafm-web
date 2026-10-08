import React from 'react';
import {
    IconWrench, IconCalendar, IconZap, IconPackage, IconUsers, IconCamera,
    IconBuilding, IconShoppingBag, IconHeart, IconHotel, IconLandmark, IconSettings,
    IconBarChart, IconSmartphone, IconLink, IconCheckCircle, IconClipboard,
    IconThermometer, IconWind, IconBell, IconMonitor, IconDatabase,
    IconDollarSign, IconStar, IconFileText, IconUserCheck, IconActivity,
    IconRefreshCw, IconTarget, IconShield, IconCpu, IconGlobe, IconTrendingUp,
    IconLayers, IconHexagon, IconAward, IconTrendingDown,
    IconLock, IconServer, IconFileCheck, IconBox, IconSparkles, IconKey,
    IconShoppingCart, IconHardHat, IconSend, IconCheck, IconMessageCircle, IconMapPin, IconLeaf,
} from '@/components/Icons';

// Map string keys to icon components
const iconMap: Record<string, React.FC<{ size?: number; color?: string; className?: string }>> = {
    wrench: IconWrench,
    calendar: IconCalendar,
    zap: IconZap,
    package: IconPackage,
    users: IconUsers,
    camera: IconCamera,
    building: IconBuilding,
    'shopping-bag': IconShoppingBag,
    heart: IconHeart,
    hotel: IconHotel,
    landmark: IconLandmark,
    settings: IconSettings,
    'bar-chart': IconBarChart,
    smartphone: IconSmartphone,
    link: IconLink,
    'check-circle': IconCheckCircle,
    clipboard: IconClipboard,
    thermometer: IconThermometer,
    wind: IconWind,
    bell: IconBell,
    monitor: IconMonitor,
    database: IconDatabase,
    'dollar-sign': IconDollarSign,
    star: IconStar,
    'file-text': IconFileText,
    'user-check': IconUserCheck,
    activity: IconActivity,
    'refresh-cw': IconRefreshCw,
    target: IconTarget,
    shield: IconShield,
    cpu: IconCpu,
    globe: IconGlobe,
    'trending-up': IconTrendingUp,
    'trending-down': IconTrendingDown,
    layers: IconLayers,
    hexagon: IconHexagon,
    award: IconAward,
    lock: IconLock,
    server: IconServer,
    'file-check': IconFileCheck,
    box: IconBox,
    sparkles: IconSparkles,
    key: IconKey,
    'shopping-cart': IconShoppingCart,
    'hard-hat': IconHardHat,
    send: IconSend,
    check: IconCheck,
    leaf: IconLeaf,
    message: IconMessageCircle,
    'map-pin': IconMapPin,
};

export function getIcon(key: string, size = 20, color?: string): React.ReactNode {
    const Component = iconMap[key];
    if (!Component) return <IconHexagon size={size} color={color} />;
    return <Component size={size} color={color} />;
}

export default iconMap;
