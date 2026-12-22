// Türkiye saatine göre açık/kapalı durumu (resmi tatiller hesaba katılmaz)
const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
  timeZone: 'Europe/Istanbul', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
}).formatToParts(new Date()).map(x => [x.type, x.value]));
const dk = +p.hour * 60 + +p.minute;
const acik = !['Sat', 'Sun'].includes(p.weekday) && ((dk >= 480 && dk < 720) || (dk >= 780 && dk < 1020));
const el = document.getElementById('durum');
el.textContent = acik ? 'Şu an mesai saatleri içindeyiz' : 'Şu an mesai saatleri dışındayız';
el.classList.toggle('open', acik);
el.hidden = false;
document.getElementById('yil').textContent = new Date().getFullYear();
