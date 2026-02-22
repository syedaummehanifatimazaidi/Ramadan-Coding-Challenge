function nextPrayerIndex(currentMinutes, prayerMinutes) {
    let index = prayerMinutes.findIndex(time => time > currentMinutes);
    return index === -1 ? 0 : index;
}

const prayerNames = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
const prayerTimes = [315, 735, 1005, 1125, 1245]; 

function getLivePrayerData() {
    const now = new Date();
    const currentTotalMinutes = (now.getHours() * 60) + now.getMinutes();
    const index = nextPrayerIndex(currentTotalMinutes, prayerTimes);
    
    let nextTime = prayerTimes[index];
    
    // Raat ke waqt rollover logic
    if (index === 0 && currentTotalMinutes > prayerTimes[prayerTimes.length - 1]) {
        nextTime += 1440; 
    }

    const diff = nextTime - currentTotalMinutes;
    const h = Math.floor(diff / 60);
    const m = diff % 60;

    return {
        index: index,
        name: prayerNames[index],
        currentTime: now.getHours() + ":" + now.getMinutes().toString().padStart(2, '0'),
        remaining: `${h}h ${m}m`
    };
}