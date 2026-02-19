/**
 * World Time Application
 * Uses JavaScript Intl.DateTimeFormat - no external APIs, never fails
 */

// DOM Elements
const timeDisplay = document.getElementById('time-display');
const periodDisplay = document.getElementById('period-display');
const dateDisplay = document.getElementById('date-display');
const timezoneDisplay = document.getElementById('timezone-display');
const countrySelect = document.getElementById('country-select');
const statusIndicator = document.getElementById('status-indicator');
const statusText = document.getElementById('status-text');

// Formatters - created once per timezone for efficiency
let dateFormatter = null;
let currentTimezone = null;
let updateInterval = null;

/**
 * Update the clock display using Intl.DateTimeFormat - runs every second
 */
function updateClock() {
    const timezone = countrySelect.value;
    
    // Recreate date formatter if timezone changed
    if (timezone !== currentTimezone) {
        currentTimezone = timezone;
        dateFormatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    const now = new Date();
    
    // Time: Intl.DateTimeFormat with timezone
    const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });
    const parts = timeStr.split(' ');
    const time = parts[0] || '--:--:--';
    const period = parts[1] || '';
    
    timeDisplay.textContent = time;
    periodDisplay.textContent = period;
    dateDisplay.textContent = dateFormatter.format(now);
    timezoneDisplay.textContent = timezone.replace(/_/g, ' ');
}

/**
 * Initialize and start the clock
 */
function init() {
    // Show time instantly - no loading
    updateClock();
    
    // Update every second
    updateInterval = setInterval(updateClock, 1000);
    
    // Handle country change - instant update
    countrySelect.addEventListener('change', () => {
        updateClock();
    });
    
    setStatus('Live', 'synced');
}

/**
 * Set status message
 */
function setStatus(message, state = 'synced') {
    if (statusText) statusText.textContent = message;
    if (statusIndicator) statusIndicator.className = 'status-indicator ' + state;
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
