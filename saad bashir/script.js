// 1. Age to Days
function convertAge(){

  let age=document.getElementById("age").value;

  let days=age*365;

  document.getElementById("ageResult").innerHTML=
  age + " years = " + days + " days";
}


// 2. Hours to Seconds
function convertHours(){

  let hours=document.getElementById("hours").value;

  let seconds=hours*3600;

  document.getElementById("hourResult").innerHTML=
  hours + " hours = " + seconds + " seconds";
}


// 3. Find Next Number
function nextNumber(num){

  if(Number.isInteger(num)){
    return num+1;
  }

  else{
    return num+0.1;
  }
}

function findNext(){

  let value=parseFloat(
    document.getElementById("numberInput").value
  );

  let result=nextNumber(value);

  document.getElementById("nextResult").innerHTML=
  "Next Number = " + result;
}


// 4. Capitalize Name
function capitalizeName(){

  let name=document.getElementById("nameInput").value;

  let finalName=
  name.charAt(0).toUpperCase()+name.slice(1);

  document.getElementById("nameResult").innerHTML=
  finalName;
}


// 5. BMI Calculator
function calculateBMI(){

  let weight=document.getElementById("weight").value;

  let height=document.getElementById("height").value;

  let bmi=weight/(height*height);

  document.getElementById("bmiResult").innerHTML=
  "BMI = " + bmi.toFixed(2);
}


// 6. Random Array
function generateArray(){

  let arr=[];

  for(let i=0;i<5;i++){

    arr.push(
      Math.floor(Math.random()*100)
    );
  }

  let first=arr[0];

  let last=arr[arr.length-1];

  document.getElementById("arrayResult").innerHTML=
  "Array = ["+arr+"] <br>" +
  "First Element = "+first+" <br>" +
  "Last Element = "+last;
}