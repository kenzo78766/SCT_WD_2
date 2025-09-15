// Stopwatch Application JavaScript
class StopwatchApp {
  constructor() {
    // DOM elements
    this.timeDisplay = document.getElementById('time-display');
    this.statusIndicator = document.getElementById('status-indicator');
    this.startPauseBtn = document.getElementById('start-pause-btn');
    this.lapBtn = document.getElementById('lap-btn');
    this.resetBtn = document.getElementById('reset-btn');
    this.clearLapsBtn = document.getElementById('clear-laps-btn');
    this.exportBtn = document.getElementById('export-btn');
    this.lapList = document.getElementById('lap-list');
    this.lapPlaceholder = document.getElementById('lap-placeholder');
    this.themeToggle = document.getElementById('theme-toggle');
    this.shortcutsToggle = document.getElementById('shortcuts-toggle');
    this.shortcuts = document.getElementById('shortcuts');
    
    // Time display elements
    this.hoursElement = document.querySelector('.time-hours');
    this.minutesElement = document.querySelector('.time-minutes');
    this.secondsElement = document.querySelector('.time-seconds');
    this.millisecondsElement = document.querySelector('.time-milliseconds');
    
    // Statistics elements
    this.totalLapsElement = document.getElementById('total-laps');
    this.averageLapElement = document.getElementById('average-lap');
    this.bestLapElement = document.getElementById('best-lap');
    
    // Button icons
    this.playIcon = document.getElementById('play-icon');
    this.pauseIcon = document.getElementById('pause-icon');
    this.btnText = this.startPauseBtn.querySelector('.btn-text');
    
    // Stopwatch state
    this.isRunning = false;
    this.isPaused = false;
    this.startTime = null;
    this.elapsedTime = 0;
    this.pausedDuration = 0;
    this.laps = [];
    this.intervalId = null;
    
    // Initialize application
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadTheme();
    this.loadLapsFromStorage();
    this.updateDisplay();
    this.updateStatistics();
    this.updateLapList();
    this.updateButtonStates();
    this.updateStatusIndicator();
    console.log('Stopwatch app initialized successfully');
  }

  setupEventListeners() {
    // Control buttons with proper event handling
    this.startPauseBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('Start/Pause button clicked');
      this.toggleStopwatch();
    });
    
    this.lapBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('Lap button clicked');
      this.recordLap();
    });
    
    this.resetBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('Reset button clicked');
      this.resetStopwatch();
    });
    
    this.clearLapsBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.clearAllLaps();
    });
    
    this.exportBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.exportLaps();
    });
    
    // Theme toggle
    this.themeToggle?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.toggleTheme();
    });
    
    // Shortcuts toggle
    this.shortcutsToggle?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.toggleShortcuts();
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    
    // Page visibility handling
    document.addEventListener('visibilitychange', () => this.handleVisibilityChange());
    
    console.log('Event listeners set up successfully');
  }

  toggleStopwatch() {
    if (this.isRunning) {
      this.pauseStopwatch();
    } else {
      this.startStopwatch();
    }
  }

  startStopwatch() {
    console.log('Starting stopwatch...');
    
    const now = Date.now();
    
    if (this.isPaused) {
      // Resume from pause - adjust start time by the paused duration
      this.startTime = now - this.elapsedTime;
      this.isPaused = false;
      console.log('Resuming from pause');
    } else {
      // Start fresh
      this.startTime = now;
      this.elapsedTime = 0;
      this.pausedDuration = 0;
      console.log('Starting fresh');
    }
    
    this.isRunning = true;
    this.startTimer();
    this.updateButtonStates();
    this.updateStatusIndicator();
    
    this.showNotification('Stopwatch started', 'success');
  }

  pauseStopwatch() {
    console.log('Pausing stopwatch...');
    
    this.isRunning = false;
    this.isPaused = true;
    this.stopTimer();
    
    this.updateButtonStates();
    this.updateStatusIndicator();
    
    this.showNotification('Stopwatch paused', 'warning');
  }

  resetStopwatch() {
    console.log('Resetting stopwatch...');
    
    this.isRunning = false;
    this.isPaused = false;
    this.startTime = null;
    this.elapsedTime = 0;
    this.pausedDuration = 0;
    
    this.stopTimer();
    this.updateButtonStates();
    this.updateStatusIndicator();
    this.updateDisplay();
    
    // Clear laps
    this.laps = [];
    this.updateLapList();
    this.updateStatistics();
    this.saveLapsToStorage();
    
    this.showNotification('Stopwatch reset', 'info');
  }

  recordLap() {
    console.log('Recording lap, isRunning:', this.isRunning);
    
    if (!this.isRunning) {
      this.showNotification('Start the stopwatch to record laps', 'warning');
      return;
    }
    
    const currentTime = this.elapsedTime;
    const lapNumber = this.laps.length + 1;
    const splitTime = this.laps.length > 0 ? currentTime - this.laps[this.laps.length - 1].time : currentTime;
    
    const lap = {
      number: lapNumber,
      time: currentTime,
      split: splitTime,
      timestamp: new Date()
    };
    
    this.laps.push(lap);
    console.log('Lap recorded:', lap);
    
    this.updateLapList();
    this.updateStatistics();
    this.saveLapsToStorage();
    
    this.showNotification(`Lap ${lapNumber} recorded`, 'success');
  }

  clearAllLaps() {
    if (this.laps.length === 0) {
      this.showNotification('No laps to clear', 'info');
      return;
    }
    
    this.laps = [];
    this.updateLapList();
    this.updateStatistics();
    this.saveLapsToStorage();
    
    this.showNotification('All laps cleared', 'info');
  }

  exportLaps() {
    if (this.laps.length === 0) {
      this.showNotification('No laps to export', 'warning');
      return;
    }
    
    let exportText = 'Stopwatch Lap Times\n';
    exportText += '==================\n\n';
    exportText += `Total Laps: ${this.laps.length}\n`;
    exportText += `Export Date: ${new Date().toLocaleString()}\n\n`;
    exportText += 'Lap#\tLap Time\tSplit Time\n';
    exportText += '----\t--------\t----------\n';
    
    this.laps.forEach(lap => {
      exportText += `${lap.number}\t${this.formatTime(lap.time)}\t${this.formatTime(lap.split)}\n`;
    });
    
    // Copy to clipboard
    navigator.clipboard.writeText(exportText).then(() => {
      this.showNotification('Lap times copied to clipboard', 'success');
    }).catch(() => {
      // Fallback: create downloadable file
      this.downloadTextFile(exportText, 'stopwatch-laps.txt');
      this.showNotification('Lap times downloaded', 'success');
    });
  }

  downloadTextFile(text, filename) {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  startTimer() {
    this.stopTimer(); // Clear any existing timer
    
    const updateTimer = () => {
      if (this.isRunning && this.startTime) {
        this.elapsedTime = Date.now() - this.startTime;
        this.updateDisplay();
      }
    };
    
    // Update immediately
    updateTimer();
    
    // Set up interval for regular updates (every 10ms for smooth animation)
    this.intervalId = setInterval(updateTimer, 10);
    
    console.log('Timer started with interval ID:', this.intervalId);
  }

  stopTimer() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      console.log('Timer stopped');
    }
  }

  updateDisplay() {
    const time = Math.max(0, this.elapsedTime);
    const hours = Math.floor(time / (1000 * 60 * 60));
    const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((time % (1000 * 60)) / 1000);
    const milliseconds = Math.floor(time % 1000);
    
    if (this.hoursElement) {
      this.hoursElement.textContent = hours.toString().padStart(2, '0');
    }
    if (this.minutesElement) {
      this.minutesElement.textContent = minutes.toString().padStart(2, '0');
    }
    if (this.secondsElement) {
      this.secondsElement.textContent = seconds.toString().padStart(2, '0');
    }
    if (this.millisecondsElement) {
      this.millisecondsElement.textContent = milliseconds.toString().padStart(3, '0');
    }
    
    // Add running animation class
    if (this.isRunning) {
      this.timeDisplay?.classList.add('running');
    } else {
      this.timeDisplay?.classList.remove('running');
    }
  }

  updateButtonStates() {
    console.log('Updating button states - isRunning:', this.isRunning);
    
    if (!this.startPauseBtn) return;
    
    if (this.isRunning) {
      // Show pause state
      if (this.playIcon) this.playIcon.style.display = 'none';
      if (this.pauseIcon) this.pauseIcon.style.display = 'block';
      if (this.btnText) this.btnText.textContent = 'Pause';
      this.startPauseBtn.classList.add('running');
      
      // Enable lap button
      if (this.lapBtn) {
        this.lapBtn.disabled = false;
        this.lapBtn.classList.remove('disabled');
      }
    } else {
      // Show start state
      if (this.playIcon) this.playIcon.style.display = 'block';
      if (this.pauseIcon) this.pauseIcon.style.display = 'none';
      if (this.btnText) this.btnText.textContent = 'Start';
      this.startPauseBtn.classList.remove('running');
      
      // Disable lap button
      if (this.lapBtn) {
        this.lapBtn.disabled = true;
        this.lapBtn.classList.add('disabled');
      }
    }
    
    console.log('Button states updated - Start button text:', this.btnText?.textContent);
  }

  updateStatusIndicator() {
    if (!this.statusIndicator) return;
    
    this.statusIndicator.classList.remove('running', 'paused');
    
    if (this.isRunning) {
      this.statusIndicator.textContent = 'Running';
      this.statusIndicator.classList.add('running');
    } else if (this.isPaused) {
      this.statusIndicator.textContent = 'Paused';
      this.statusIndicator.classList.add('paused');
    } else {
      this.statusIndicator.textContent = 'Ready';
    }
  }

  updateLapList() {
    if (!this.lapList || !this.lapPlaceholder) return;
    
    if (this.laps.length === 0) {
      this.lapPlaceholder.classList.remove('hidden');
      this.lapList.innerHTML = '';
      return;
    }
    
    this.lapPlaceholder.classList.add('hidden');
    
    // Find fastest and slowest laps
    let fastestLap = null;
    let slowestLap = null;
    
    if (this.laps.length > 1) {
      fastestLap = this.laps.reduce((prev, current) => 
        prev.split < current.split ? prev : current
      );
      slowestLap = this.laps.reduce((prev, current) => 
        prev.split > current.split ? prev : current
      );
    }
    
    this.lapList.innerHTML = this.laps.map(lap => {
      let className = 'lap-item';
      if (lap === fastestLap && this.laps.length > 2) className += ' fastest';
      if (lap === slowestLap && this.laps.length > 2) className += ' slowest';
      
      return `
        <div class="${className}">
          <span class="lap-number">Lap ${lap.number}</span>
          <span class="lap-time">${this.formatTime(lap.time)}</span>
          <span class="lap-split">+${this.formatTime(lap.split)}</span>
          <div class="lap-indicator"></div>
        </div>
      `;
    }).reverse().join('');
  }

  updateStatistics() {
    if (this.totalLapsElement) {
      this.totalLapsElement.textContent = this.laps.length;
    }
    
    if (this.laps.length === 0) {
      if (this.averageLapElement) this.averageLapElement.textContent = '--:--:--';
      if (this.bestLapElement) this.bestLapElement.textContent = '--:--:--';
      return;
    }
    
    // Calculate average lap time
    const totalTime = this.laps.reduce((sum, lap) => sum + lap.split, 0);
    const averageTime = totalTime / this.laps.length;
    if (this.averageLapElement) {
      this.averageLapElement.textContent = this.formatTime(averageTime);
    }
    
    // Find best lap time
    const bestLap = this.laps.reduce((prev, current) => 
      prev.split < current.split ? prev : current
    );
    if (this.bestLapElement) {
      this.bestLapElement.textContent = this.formatTime(bestLap.split);
    }
  }

  formatTime(milliseconds) {
    const time = Math.max(0, milliseconds);
    const hours = Math.floor(time / (1000 * 60 * 60));
    const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((time % (1000 * 60)) / 1000);
    const ms = Math.floor(time % 1000);
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
    } else {
      return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
    }
  }

  handleKeyboard(event) {
    // Ignore if user is typing in an input field
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
      return;
    }
    
    switch (event.code) {
      case 'Space':
        event.preventDefault();
        this.toggleStopwatch();
        break;
      case 'KeyR':
        event.preventDefault();
        this.resetStopwatch();
        break;
      case 'KeyL':
        event.preventDefault();
        this.recordLap();
        break;
      case 'KeyC':
        event.preventDefault();
        this.clearAllLaps();
        break;
    }
  }

  handleVisibilityChange() {
    // Timer will continue running even when page is hidden
    // This ensures accurate timing when user returns to the tab
    if (document.hidden && this.isRunning) {
      console.log('Page hidden, timer continues in background');
    } else if (!document.hidden && this.isRunning) {
      console.log('Page visible, ensuring timer is running');
      // Restart timer to ensure it's running properly
      this.startTimer();
    }
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-color-scheme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-color-scheme', newTheme);
    localStorage.setItem('stopwatch-theme', newTheme);
    
    this.showNotification(`Switched to ${newTheme} theme`, 'info');
  }

  loadTheme() {
    const savedTheme = localStorage.getItem('stopwatch-theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-color-scheme', savedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.setAttribute('data-color-scheme', prefersDark ? 'dark' : 'light');
    }
  }

  toggleShortcuts() {
    console.log('Toggling shortcuts...');
    if (this.shortcuts) {
      this.shortcuts.classList.toggle('expanded');
      console.log('Shortcuts expanded:', this.shortcuts.classList.contains('expanded'));
    }
  }

  saveLapsToStorage() {
    try {
      localStorage.setItem('stopwatch-laps', JSON.stringify(this.laps));
    } catch (error) {
      console.warn('Could not save laps to localStorage:', error);
    }
  }

  loadLapsFromStorage() {
    try {
      const savedLaps = localStorage.getItem('stopwatch-laps');
      if (savedLaps) {
        this.laps = JSON.parse(savedLaps);
        // Convert timestamp strings back to Date objects
        this.laps.forEach(lap => {
          if (typeof lap.timestamp === 'string') {
            lap.timestamp = new Date(lap.timestamp);
          }
        });
      }
    } catch (error) {
      console.warn('Could not load laps from localStorage:', error);
      this.laps = [];
    }
  }

  showNotification(message, type = 'info') {
    const container = document.getElementById('notification-container');
    if (!container) return;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    container.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    // Auto remove
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 300);
    }, 3000);
  }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing stopwatch app...');
  
  // Initialize main application
  window.stopwatchApp = new StopwatchApp();
  
  // Handle system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('stopwatch-theme')) {
      document.documentElement.setAttribute('data-color-scheme', e.matches ? 'dark' : 'light');
    }
  });
  
  console.log('Stopwatch app fully initialized and ready to use');
});