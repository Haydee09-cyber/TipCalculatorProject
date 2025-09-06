
// (1) Validate service quality
function validateServiceQuality(qualityRaw) {
  if (qualityRaw == null) {            // user pressed Cancel
    alert("No service quality entered.");
    return null;
  }
  const quality = qualityRaw.trim().toLowerCase();
  const aliases = { okay: "ok", good: "ok" }; // allow a couple friendly synonyms
  const normalized = aliases[quality] ?? quality;

  const valid = ["great", "ok", "poor"];
  if (!valid.includes(normalized)) {
    alert("Invalid service quality. Please enter: great, ok, or poor.");
    return null;
  }
  return normalized;
}

// (2) Validate service amount (5.00–500.00 inclusive)
function validateServiceAmount(amountRaw) {
  if (amountRaw == null) {             // user pressed Cancel
    alert("No service amount entered.");
    return null;
  }
  const amount = Number(amountRaw);
  if (!Number.isFinite(amount) || amount < 5 || amount > 500) {
    alert("Invalid service amount. Enter a number between $5.00 and $500.00.");
    return null;
  }
  return amount;
}

// (3) Calculate the tip (you can also write this as an arrow function)
function calculateTip(amount, quality) {
  let pct = 0;
  switch (quality) {
    case "great": pct = 0.20; break;
    case "ok":    pct = 0.15; break;
    case "poor":  pct = 0.10; break;
  }
  return amount * pct;
}

// --- Main program flow ---
const amountInput  = prompt("Enter the dollar amount of the service (5.00 to 500.00):");
const amount = validateServiceAmount(amountInput);
if (amount === null) {
  // Stop on invalid
} else {
  const qualityInput = prompt('Enter service quality: "great", "ok", or "poor":');
  const quality = validateServiceQuality(qualityInput);

  if (quality === null) {
    // Stop on invalid
  } else {
    const tip = calculateTip(amount, quality);
    const total = amount + tip;

    const out = document.getElementById("output");
    out.innerHTML = `
      <h2>Tip Recommendation</h2>
      <p>Service Amount: <strong>$${amount.toFixed(2)}</strong></p>
      <p>Service Quality: <strong>${quality}</strong></p>
      <p>Recommended Tip: <strong>$${tip.toFixed(2)}</strong></p>
      <p>Total (Amount + Tip): <strong>$${total.toFixed(2)}</strong></p>
    `;
  }
}
