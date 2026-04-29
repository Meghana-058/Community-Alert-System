function checkLocation() {
  const locationInput = document.getElementById('location-input').value.trim();
  const responseMessage = document.getElementById('response-message');

  // Placeholder for the research area
  const researchArea = "Sample Research Area"; // Replace with the specific area researched
  
  if (locationInput.toLowerCase() === researchArea.toLowerCase()) {
    // If the location matches the research area
    responseMessage.innerHTML = `
      <h3>Weather Alert for ${locationInput}</h3>
      <p>Estimated rainfall: Heavy showers expected within the next 24 hours.</p>
      <p>Potential water level: 2-3 feet in low-lying areas.</p>
      <h4>Precautions to Take:</h4>
      <ul>
        <li>Move your vehicle to higher ground to avoid water damage.</li>
        <li>Clear any standing water to prevent mosquito breeding.</li>
        <li>Stay indoors during high water levels.</li>
      </ul>
    `;
  } else {
    // If location does not match, redirect to a 'model in training' message
    responseMessage.innerHTML = `
      <h3>Location Not Supported Yet</h3>
      <p>Our model is currently being trained to cover more areas. Please check back later.</p>
    `;
  }
}

