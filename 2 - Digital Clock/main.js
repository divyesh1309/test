function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Add leading zero if number < 10
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    document.getElementById("clock").textContent = `${hours}:${minutes}:${seconds}`;
}

// Call every second
setInterval(updateClock, 1000);
updateClock(); // Call immediately to avoid 1-sec delay

