let train = {
    name: "Rajdhani Express",
    seats: 5
};

function login() {
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if (u === "user" && p === "123") {
        window.location = "dashboard.html";
    } else {
        alert("Invalid Login");
    }
}

function addTrain() {
    let name = document.getElementById("trainName").value;
    let seats = document.getElementById("seats").value;

    train.name = name;
    train.seats = seats;

    document.getElementById("adminMsg").innerHTML =
        "Train Added Successfully!";
}
function adminLogout(){
    localStorage.removeItem("adminLogin");
    window.location = "admin-login.html";
}

function bookSeat() {
    if (train.seats > 0) {
        train.seats--;
        document.getElementById("trainInfo").innerHTML =
            train.name + " | Seats Left: " + train.seats;
        alert("Seat Booked Successfully");
    } else {
        alert("No Seats Available");
    }
}

window.onload = () => {
    let info = document.getElementById("trainInfo");
    if (info) {
        info.innerHTML = train.name + " | Seats Left: " + train.seats;
    }
};
