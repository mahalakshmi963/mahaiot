function simulateBinLevel() {
    // Simulated distance in cm (you will replace this with actual ESP32 data)
    let distance = Math.floor(Math.random() * 30); // random 0-30 cm

    let status = "";
    let color = "";

    if(distance > 20) {
        status = "Empty";
        color = "green";
    } else if(distance <= 20 && distance > 10) {
        status = "Half Full";
        color = "orange";
    } else {
        status = "Full";
        color = "red";
        alert("Bin is Full! Please empty it."); // Optional notification
    }

    document.getElementById("bin-status").innerText = status;
    document.getElementById("bin-status").style.color = color;
}