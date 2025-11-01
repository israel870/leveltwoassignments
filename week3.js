let randNum = Math.floor(Math.random()*10);
 let input1 =Number (document.getElementById('input1'));

console.log(randNum);
function submit(){
    // alert("You've clicked me"); 
    if(input1.value == randNum){
    alert('You are correct');
} else{
    alert('you are wrong');
  
}
}

