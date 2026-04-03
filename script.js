function calculateBMI() {
  const height = parseFloat(document.getElementById('height').value);
  const weight = parseFloat(document.getElementById('weight').value);
  const scoreDisplay = document.getElementById('bmi-score');
  const classDisplay = document.getElementById('classification');

  if (isNaN(height) || isNaN(weight) || height <= 0) {
    alert("Please enter valid numbers!");
    return;
  }

  const bmi = weight / (height * height);
  const roundedBmi = bmi.toFixed(1);
  
  scoreDisplay.textContent = roundedBmi;

  let classification = "";
  let color = "";

  if (bmi < 18.5) {
    classification = "Underweight";
    color = "#ecc94b"; // Yellow
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    classification = "Normal weight";
    color = "#48bb78"; // Green
  } else if (bmi >= 25.0 && bmi <= 29.9) {
    classification = "Overweight";
    color = "#ed8936"; // Orange
  } else {
    classification = "Obese";
    color = "#f56565"; // Red
  }

  classDisplay.textContent = classification;
  classDisplay.style.color = color;
}