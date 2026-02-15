console.log("this is an external file")

let username = "amadi";
alert("magnificent " + username);
console.log("howdy partner " + username);

function sayHello() {
    alert("hello ");
}
sayHello();

function great(name) {
    alert("hello " +name);
}
great("felix");

function toggleText() {
  let text = document.getElementById("hiddenText");
  if (text.style.display === "none") {
    text.style.display = "block";
  } else {
    text.style.display = "none";
  }
}

function checkAge() {
  let age = document.getElementById("ageInput").value;
  if (age >= 18) {
    document.getElementById("result").innerText = "You are an adult.";
  } else {
    document.getElementById("result").innerText = "You are a minor.";
  }
}