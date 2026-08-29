let codes = document.getElementById("codes");
let play  = document.getElementById("play");
let remove  = document.getElementById("remove");
let result  = document.getElementById("result");

//codes.value
play.onclick = () =>{
    result.innerHTML = codes.value;
    localStorage.setItem("RESULT", codes.value);
}
remove.onclick = () =>{
    result.innerHTML = "";
    //codes.value = "";
}

onload = () =>{
    codes.value = localStorage.getItem("RESULT");
    localStorage.setItem("RESULT", );
    result.innerHTML = codes.value;
}