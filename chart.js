// The form submits with GET, so the answers are in the URL (?age=..&weight=..).
// Prefer those; fall back to localStorage; never crash if both are missing
// (e.g. someone opens result.html directly).
function loadFormData() {
    const params = new URLSearchParams(window.location.search);
    if ([...params.keys()].length > 0) {
        return Object.fromEntries(params.entries());
    }
    try {
        return JSON.parse(localStorage.getItem("formData")) || {};
    } catch (e) {
        return {};
    }
}

const formData = loadFormData();
console.log(formData);

const putResults = [
    document.getElementById('putResultAge'),
    document.getElementById('putResultBMI'),
    document.getElementById('putResultCalories'),
    document.getElementById('putResultHeight'),
    document.getElementById('putResultMeat'),
    document.getElementById('putResultPlant'),
    document.getElementById('putResultSugar'),
    document.getElementById('putResultWeight'),
];

const formDateValues = [
    formData.age,
    formData.bmi,
    formData.calories,
    formData.height,
    formData.meat,
    formData.plants,
    formData.sugar,
    formData.weight
];

console.log(formDateValues)

for (let index = 0; index < formDateValues.length; index++) {
    putResults[index].value = formDateValues[index] ?? "";
}


const ctx = document.getElementById('myChart');
new Chart(ctx, {
    type: 'radar',
    data: {
        labels: [
            'Age',
            'Weight_Kg',
            'Height_Cm',
            'Sugar_Grams',
            'Kcal total / 10',
            'Meat_Products_Grams',
            'Bmi',
            'Plant_Products_Grams'
        ],
        datasets: [{
            label: 'Average Male',
            data: [45, 88, 182, 58, 218, 55, 26, 33],
            fill: true,
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            borderColor: 'rgb(255, 99, 132)',
            pointBackgroundColor: 'rgb(255, 99, 132)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgb(255, 99, 132)'
        }, {
            label: 'Average Female',
            data: [44, 74, 169, 42, 167, 37, 25, 25],
            fill: true,
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            borderColor: 'rgb(54, 162, 235)',
            pointBackgroundColor: 'rgb(54, 162, 235)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgb(54, 162, 235)'
        },
        {
            label: 'Your Results',
            data: [formData.age, formData.weight, formData.height,
                formData.sugar, formData.calories / 10, formData.meat,
                formData.bmi, formData.plants
            ],
            fill: true,
            backgroundColor: 'rgba(0, 200, 30, 0.2)',
            borderColor: 'rgb(0, 200, 30)',
            pointBackgroundColor: 'rgb(0, 255, 30)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgb(0, 255, 30)'
        }]
    },
});



