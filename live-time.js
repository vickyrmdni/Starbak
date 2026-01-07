// Live local time updater — updates element with id "liveTime"
function startLiveTime(id = 'liveTime') {
    const el = document.getElementById(id);
    if (!el) return;

    function pad(n){ return n.toString().padStart(2,'0'); }
    function update(){
        const now = new Date();
        const date = now.toLocaleDateString();
        const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        el.textContent = `${date} ${time}`;
    }

    update();
    return setInterval(update, 1000);
}

document.addEventListener('DOMContentLoaded', () => startLiveTime());
