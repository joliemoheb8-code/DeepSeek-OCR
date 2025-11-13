# Quick Start Guide

## 🚀 Running the Presentation

### Step 1: Navigate to the project directory
```bash
cd air_purification_presentation
```

### Step 2: Install dependencies (if not already installed)
```bash
python3 -m pip install -r requirements.txt
```

### Step 3: Start the presentation server
```bash
python3 app.py
```

### Step 4: Open in your browser
Navigate to: **http://localhost:5000**

## 🎮 Controls

| Action | Keys |
|--------|------|
| Next Slide | Arrow Right, Arrow Down, Space, or click "Next" button |
| Previous Slide | Arrow Left, Arrow Up, or click "Previous" button |
| Exit Fullscreen | ESC |

## 📊 Presentation Structure

### 8 Interactive Slides:

1. **Title Slide** 🌍
   - Rotating Earth with floating air molecules
   - Sets the stage for the chemistry journey

2. **Air Composition & Pollution** 💨
   - Animated gas molecules (N₂, O₂, pollutants)
   - Shows incomplete combustion chemistry
   - WHO statistics on air pollution

3. **Physical Filtration - HEPA** 🔬
   - 3D filter mesh visualization
   - Particles being trapped in real-time
   - EPA efficiency standards

4. **Activated Carbon Adsorption** ⚫
   - Honeycomb carbon structure
   - VOC molecules being adsorbed
   - Surface chemistry visualization

5. **Photocatalysis** ⚡
   - TiO₂ crystal lattice with UV light
   - Pollutant degradation animation
   - Reactive oxygen species formation

6. **Electrostatic Precipitation** ⚡
   - Charged particles in electric field
   - Positive and negative plate attraction
   - Plasma chemistry demonstration

7. **Biological Filtration** 🦠
   - Growing bacterial colonies
   - Pollutant metabolism visualization
   - Enzymatic reactions

8. **Real-World Applications** 🏙️
   - City scene with air purifiers
   - Before/after air quality
   - Future technologies

## 🎨 Features

- **Interactive 3D Graphics**: All slides feature real-time 3D animations using Three.js
- **Scientific Accuracy**: Based on peer-reviewed research and EPA/WHO standards
- **Educational Content**: Chemical equations, mechanisms, and evidence-based data
- **Modern Design**: Glassmorphism UI with gradient backgrounds
- **Responsive**: Works on desktop and tablet browsers

## 🔧 Troubleshooting

### Port 5000 already in use?
Change the port in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=8080)  # Use port 8080 instead
```

### 3D animations not showing?
- Ensure you're using a modern browser (Chrome 90+, Firefox 88+, Safari 14+)
- Check that WebGL is enabled in your browser
- Try disabling browser extensions that might block WebGL

### Server won't start?
- Make sure Flask is installed: `python3 -m pip install Flask`
- Check Python version: `python3 --version` (requires 3.7+)

## 📚 Educational Use

This presentation is perfect for:
- University chemistry courses
- Environmental science programs
- Engineering students
- Public health education
- Corporate training sessions
- Science fairs and exhibitions

## 🎓 Customization Tips

### Add your own slides:
1. Add a new slide in `templates/presentation.html`
2. Create the 3D scene in `static/presentation.js`
3. Update `totalSlides` variable

### Change colors:
Edit the CSS in `templates/presentation.html` to match your institution's branding.

### Add more content:
Modify the text sections in each slide to include additional information or local examples.

## 📖 References

All scientific data is sourced from:
- World Health Organization (WHO)
- Environmental Protection Agency (EPA)
- Environmental Science & Technology journal
- Applied Catalysis B: Environmental
- Bioresource Technology journal
- Centers for Disease Control (CDC)

## 💡 Tips for Presenting

1. **Practice navigation** before your actual presentation
2. **Explain the 3D animations** as they play - they're designed to illustrate chemical processes
3. **Pause on evidence slides** to let the audience read the statistics
4. **Use the chemical equations** to explain the underlying chemistry
5. **Encourage questions** - the interactive nature makes it great for discussion

## 🌟 Enjoy Your Presentation!

The 3D visualizations bring chemistry to life. Have fun presenting!
