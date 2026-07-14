function conv_temp() {
    let temp = parseFloat(document.getElementById("input").value);
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let result;

    if (isNaN(temp)) {
        document.getElementById("result").innerHTML =
            "Please enter a temperature";
        return;}

    if (from === to) {result = temp;}

    else if (from === "c" && to === "f") {
        result = (temp * 9/5) + 32;}
        
    else if (from === "c" && to === "k") {
        result = temp + 273.15;
    }

    else if (from === "f" && to === "c") {
        result = (temp - 32) * 5/9;
    }
    else if (from === "f" && to === "k") {
        result = (temp - 32) * 5/9 + 273.15;
    }

    else if (from === "k" && to === "c") {
        result = temp - 273.15;
    }
    else if (from === "k" && to === "f") {
        result = (temp - 273.15) * 9/5 + 32;
    }

    let unitSymbol = "";

    if (to === "c") {
        unitSymbol = "°C";
    }
    else if (to === "f") {
        unitSymbol = "°F";
    }
    else {
        unitSymbol = "K";
    }
    document.getElementById("result").innerHTML =result.toFixed(2) + " " + unitSymbol;}

function reset(){
    document.getElementById("input").value = "";
    document.getElementById("from").selectedIndex = 0;
    document.getElementById("to").selectedIndex = 0;
    document.getElementById("result").innerHTML = "(～￣▽￣)～";}

function cng_thm() {
    let theme = document.getElementById("thm").value;
    if(theme === "night"){document.body.classList.add("nig-mode");}
    else{document.body.classList.remove("nig-mode");}}