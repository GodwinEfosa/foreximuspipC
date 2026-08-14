/**
 * Tracking code functionality - logs to console for now
 */
(function () {
  'use strict';

  const trackingInput = document.getElementById('tracking-input');
  const trackingButton = document.getElementById('tracking-button');

  if (!trackingInput || !trackingButton) return;

  function handleTracking() {
    const value = trackingInput.value.trim();
    if (value) {
      console.log(`Tracking number entered: ${value}`);
      alert(`Tracking number "${value}" logged to console!`);
    } else {
      alert('Please enter a tracking number!');
    }
  }

  trackingButton.addEventListener('click', handleTracking);

  // Also handle enter key in input
  trackingInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      handleTracking();
    }
  });
})();



