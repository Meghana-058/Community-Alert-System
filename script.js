function showAlerts() {
    const city = document.getElementById('city').value.trim();
    const precautionList = document.getElementById('precautionList');

    // Clear previous alerts
    precautionList.innerHTML = '';

    // Example data for weather precautions
    const precautions = {
        "Rustumbada": [
            "Stay indoors during heavy rainfall.",
            "Use mosquito repellent to avoid mosquito bites.",
            "Ensure your home drainage is clear of debris."
        ],
        "ConeruCenter": [
            "Carry an umbrella during sudden rain showers.",
            "Stay hydrated during hot weather.",
            "Avoid walking on flooded streets."
        ],
        "ZPCenter": [
            "Keep important items in waterproof containers.",
            "Use mosquito nets to prevent mosquito-borne diseases.",
            "Avoid traveling during stormy weather."
        ]
    };

    if (precautions[city]) {
        precautions[city].forEach(precaution => {
            const listItem = document.createElement('li');
            listItem.textContent = precaution;
            precautionList.appendChild(listItem);
        });
    } else if (city) {
        const noAlert = document.createElement('li');
        noAlert.textContent = "No weather precautions available for this area.";
        precautionList.appendChild(noAlert);
    } else {
        const emptyAlert = document.createElement('li');
        emptyAlert.textContent = "Please enter a area name.";
        precautionList.appendChild(emptyAlert);
    }
}