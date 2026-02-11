document.getElementById("show").onclick= function(){
    document.getElementById("time").innerHTML=Date();
}
document.getElementById("hidden").onclick= function(){
    document.getElementById("time").innerHTML=""
}
document.getElementById("turnon").onclick= function(){
    document.getElementById("img").src = "img/pic_bulbon.gif";
}
document.getElementById("turnoff").onclick= function(){
    document.getElementById("img").src = "img/pic_bulboff.gif";
}