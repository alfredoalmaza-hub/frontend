import { defineStore } from 'pinia'
import { ref } from 'vue'


export const useDashboardStore = defineStore('dashboard', () => {
const totalServers = ref(0)
const presentToday = ref(0)
const newRecruits = ref(0)
const attendanceRate = ref(0)


const recentAttendance = ref([])
const upcomingEvents = ref([
{ id: 1, title: 'Sunday Mass', date: 'Nov 24', time: '10:00 AM' },
{ id: 2, title: 'Training Session', date: 'Nov 26', time: '3:00 PM' },
{ id: 3, title: 'Special Service', date: 'Nov 30', time: '6:00 PM' }
])


function setStats({ total, present, recruits }) {
if (total !== undefined) totalServers.value = total
if (present !== undefined) presentToday.value = present
if (recruits !== undefined) newRecruits.value = recruits
attendanceRate.value = total ? Math.round((present / total) * 100) : 0
}


return {
totalServers,
presentToday,
newRecruits,
attendanceRate,
recentAttendance,
upcomingEvents,
setStats
}
})
