function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

if(user=="ayggg" && pass=="271223"){

localStorage.setItem("username",user);

window.location="girlfriend-day.html";

}else{

document.getElementById("pesan").innerHTML="Username atau Password Salah";

}

}
function lanjutHome(){
    location.href="home.html";
}
function lanjutHome(){
    location.href="girlfriend-day.html";
}