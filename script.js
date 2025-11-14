
let showResult = document.getElementById('showResult');

const calculateBMI = () => {
    const age = document.getElementById('age').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value / 100);

    if (isNaN(age) || age <= 0) {
        showResult.textContent = "Please Enter a valid age";
        return;
    }

    if (isNaN(weight) || weight <= 0 || isNaN(height) || height === 0 ){
        showResult.textContent = "Please Enter valid values for weight and height";
        return;
    }

    const BMI = weight / (height * height);

    const BMICategory = getBMICategory(BMI);

    showResult.innerHTML = `
        <h3> Your age is : ${age} </h3>
        <h3> Your BMI is : ${BMI.toFixed(1)} </h3>
        <h3> You are : ${BMICategory} </h3>
    `;
};


const getBMICategory = (BMI) => {
    if (BMI < 18.5) {
        return 'Underweight';
    }
    else if (BMI > 18.5 && BMI < 25) {
        return 'Normal Weight';
    }
    else if (BMI >= 25 && BMI < 30) {
        return 'Over Weight';
    }
    else{
        return 'Obesity';
    }
};