import { getFreeMemory } from './memory-5-lesson.js';
import { getProcessInfo } from './process-5-lesson.js';
import { getUptime } from './uptime-5-lesson.js';

export function getSystemInfo() {
    return [
        getFreeMemory(),
        getProcessInfo(),
        getUptime()
    ].join('\n');
}
