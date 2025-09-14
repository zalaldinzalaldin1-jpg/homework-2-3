import os from 'os';

export function getUptime() {
    const uptime = os.uptime();
    return `Tizim ishlayotgan vaqt: ${Math.floor(uptime / 60)} daqiqa`;
}
