export const bookings = Object.freeze([Object.freeze({room:'A101',start:Date.parse('2035-01-01T10:00:00Z'),end:Date.parse('2035-01-01T11:00:00Z')})]);
export function checkAvailability(room,start,duration,now=Date.now()) {
  if (!['A101','B202'].includes(room) || !Number.isFinite(start) || start<=now) return {available:false,message:'Select a valid room and future start time.'};
  if (!Number.isFinite(duration) || duration<=0 || duration>120) return {available:false,message:'Duration must be greater than 0 and no more than 120 minutes.'};
  if (room==='B202') return {available:false,message:'Room is blocked.'};
  const end=start+duration*60000;
  if (bookings.some(b=>b.room===room && start<b.end && end>b.start)) return {available:false,message:'Room is unavailable due to an overlapping booking.'};
  return {available:true,message:'Room is available.'};
}
