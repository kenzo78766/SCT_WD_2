https://kenzo78766.github.io/SCT_WD_2/

# Interactive Stopwatch Application

A precision stopwatch web application with lap timing, statistics tracking, and modern UI design, developed as part of an internship project at **SkillCraft Technology**.

## 🚀 Features

- **High-Precision Timing**: Accurate millisecond-level time measurement (HH:MM:SS.mmm format)
- **Start/Pause/Reset Controls**: Intuitive timing controls with visual feedback
- **Lap Time Recording**: Track multiple lap times with split intervals
- **Lap Statistics**: Automatic highlighting of fastest and slowest laps
- **Real-time Updates**: Smooth 60fps time display updates
- **Keyboard Shortcuts**: Quick controls using spacebar, R, L, and C keys
- **Theme Toggle**: Switch between light and dark modes
- **Responsive Design**: Optimized for desktop and mobile devices
- **Export Functionality**: Save lap times to clipboard or download as text file
- **Local Storage**: Automatically saves and restores lap times
- **Performance Statistics**: Display total laps, average lap time, and best lap time

## 🛠️ Technologies Used

- **HTML5**: Semantic structure and accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **Vanilla JavaScript**: ES6+ classes and high-precision timing APIs
- **Local Storage API**: Persistent data storage for lap times
- **Responsive Web Design**: Mobile-first approach with media queries

## 📁 Project Structure

```
interactive-stopwatch/
├── index.html          # Main HTML structure and layout
├── style.css           # CSS styles, themes, and animations
├── app.js             # JavaScript functionality and logic
└── README.md          # Project documentation
```

## 🎯 Getting Started

### Prerequisites

- A modern web browser supporting ES6+ (Chrome, Firefox, Safari, Edge)
- No additional dependencies or installations required

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/interactive-stopwatch.git
   ```

2. **Navigate to project directory**
   ```bash
   cd interactive-stopwatch
   ```

3. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or serve using a local development server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js live-server
   npx live-server
   
   # Using PHP
   php -S localhost:8000
   ```

4. **Access the application**
   - Open `http://localhost:8000` in your browser (if using a local server)
   - Or directly open the `index.html` file

## 🎮 How to Use

### Basic Operations

1. **Start Timing**: Click the "Start" button or press `Spacebar`
2. **Pause/Resume**: Click "Pause" or press `Spacebar` while running
3. **Record Lap**: Click "Lap" button or press `L` while running
4. **Reset**: Click "Reset" button or press `R` to reset everything
5. **Clear Laps**: Use "Clear Laps" button or press `C` to remove all lap records

### Keyboard Shortcuts

- `Spacebar`: Start/Pause stopwatch
- `R`: Reset stopwatch and clear all data
- `L`: Record a lap time (only when running)
- `C`: Clear all lap times
- `E`: Export lap times
- `T`: Toggle theme (light/dark mode)

### Features Guide

**Lap Timing**: Record intermediate times while the stopwatch continues running. Each lap shows both the total elapsed time and the split time since the last lap.

**Statistics Display**: View comprehensive statistics including total number of laps, average lap time, and your best (fastest) lap time.

**Theme Switching**: Toggle between light and dark modes using the theme button in the header for comfortable viewing in any lighting condition.

**Export Data**: Save your lap times as a text file or copy them to clipboard for use in other applications.

## 🎨 Customization

### Timing Precision
Modify the update interval in `app.js`:
```javascript
this.updateInterval = 10; // Update every 10ms (adjustable)
```

### Color Themes
Edit CSS custom properties in `style.css`:
```css
:root {
  --color-primary: #3b82f6;    /* Main accent color */
  --color-success: #10b981;    /* Start button color */
  --color-warning: #f59e0b;    /* Pause button color */
  --color-danger: #ef4444;     /* Reset button color */
}
```

### Time Display Format
Customize the time format by modifying the `formatTime()` function in `app.js`:
```javascript
formatTime(milliseconds) {
  // Customize hours, minutes, seconds, milliseconds display
}
```

## 📱 Browser Support

- ✅ Chrome 60+ (Recommended for best performance)
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari 12+, Chrome Mobile 60+)

## 🔧 Technical Details

### Timing Accuracy
- Uses `performance.now()` for high-precision timing
- Updates every 10ms for smooth visual feedback
- Handles browser tab visibility changes to maintain accuracy
- Compensates for JavaScript execution delays

### Performance Optimizations
- Efficient DOM updates using minimal re-rendering
- Throttled scroll and resize event handlers
- Optimized lap list rendering for large datasets
- Smooth CSS transitions without blocking JavaScript

### Data Persistence
- Automatic local storage of lap times
- Theme preference persistence
- Graceful fallback if local storage is unavailable

## 🎪 Use Cases

This stopwatch is perfect for:

- **Sports Training**: Track lap times, intervals, and performance metrics
- **Cooking**: Precise timing for recipes and cooking processes  
- **Productivity**: Time blocking, Pomodoro technique, task timing
- **Education**: Science experiments, presentations, study sessions
- **General Timing**: Any activity requiring accurate time measurement

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes with proper testing
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Development Guidelines

- Follow ES6+ JavaScript standards
- Maintain responsive design principles
- Test across multiple browsers and devices
- Keep accessibility in mind (ARIA labels, keyboard navigation)
- Document any new features or changes

## 🐛 Known Issues & Roadmap

### Current Limitations
- No cloud sync across devices
- Limited to browser-based storage
- No audio notifications for lap milestones

### Planned Features
- [ ] Sound notifications and alerts
- [ ] Cloud storage integration
- [ ] Multiple stopwatch instances
- [ ] Advanced analytics and charts
- [ ] Custom lap naming and categories

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **SkillCraft Technology** - For providing the internship opportunity and project requirements
- **MDN Web Docs** - For comprehensive web API documentation
- **Can I Use** - For browser compatibility information
- **Google Fonts** - For typography resources
- **CSS-Tricks** - For modern CSS techniques and best practices

## 📞 Contact & Support

**Internship Project at SkillCraft Technology**

- Project Type: Frontend Development Internship
- Company: SkillCraft Technology  
- Focus Areas: JavaScript, DOM Manipulation, User Interface Design
- Technologies: HTML5, CSS3, Vanilla JavaScript, Web APIs

For questions about this project or internship opportunities at SkillCraft Technology, please reach out through appropriate channels.

---

**Built with ⏱️ and ❤️ during internship at SkillCraft Technology**
