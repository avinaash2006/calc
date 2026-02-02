function calculate() {
    var height1 = prompt("Enter your height:");
    var weight = prompt("Enter your weight:");
    var height = height1 / 100; 
    var bmi = weight / (height * height);
    document.getElementById("result").innerHTML = "Your BMI is: " + bmi.toFixed(2);
}