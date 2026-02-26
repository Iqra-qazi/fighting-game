alert("For char 1=Q,Z,F")
alert("For char2=I,G")
var char1 = document.getElementById("char1")
var char2 = document.getElementById("char2")
var left =0;
document.addEventListener("keydown",animatedchar)
function animatedchar(){
    console.log(event.keyCode);
    if(event.keyCode == 90 && left < 1500)
    {
      left=  left+10;
char1.style.left=left+"px"
char1.src="https://www.fightersgeneration.com/characters/alex-walk.gif"
char1.style.transform="scaleX(1)"
    }
    if(event.keyCode== 70 && left>10)
    {
        left=left-10
        char1.style.left=left+"px"
        char1.style.transform="scaleX(-1)"
}
if(event.keyCode==81){
    char1.src="https://www.fightersgeneration.com/characters/alex-wins2.gif"
    setTimeout(()=>{
        char1.src="https://www.fightersgeneration.com/characters/alex-ts-stance.gif"
    },1000)
}
if(event.keyCode==83){
    char1.src="https://www.fightersgeneration.com/characters/alex-intocrouch.gif"
}
}
document.addEventListener("keydown",animatedchar2);
var right = 0
function animatedchar2(event){
    if(event.keyCode==71 && right <1500){
right=right+10;
char2.style.right=right+"px";
char2.src="https://www.fightersgeneration.com/np6/char2/anims/alfred-walk.gif";
  char2.style.transform="scaleX(-1)"
    }
    if(event.keyCode==73 && right>10){
        right=right-10;
        char2.style.right=right+"px"
        
    }
}