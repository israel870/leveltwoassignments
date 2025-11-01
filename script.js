
// let num = 10;
// let spec = '$';


// let vowel;
// vowel = ['A', 'a', 'E', 'e', 'I', 'i', 'O', 'o', 'U', 'u'];

let char = prompt("Enter a character");
if(char.length !== 1 || char.length == 0){
    alert("Please enter exactly one character!");
    char = prompt("Enter a character");
} else{
    let lowerChar = char.toLowerCase();
    if("aeiou".includes(lowerChar)){
        alert("This is a vowel!");
    } else if (/[a-z]/.test(lowerChar)){
        alert("This is a consonant!");
    } else if(/[0-9]/.test(char)){
        alert("This is a number!");
    } else if (/\s/){
        alert('This is a space')
    } else{
        alert("It's a special character!")
    }
}

// console.log(typeof input);


// if (input == num){
//     console.log('This is a number');   
// } else if(input ==  aplhabet){
//     console.log('This is an alphabet');
// } 
// else{
//     console.log('This is a special character');
    
// }


// let ajibs = 11;
// console.log(typeof  ajibs);

