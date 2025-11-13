"""
3D Air Purification Chemistry Presentation
A Flask-based interactive presentation with 3D molecular visualizations
"""

from flask import Flask, render_template, send_from_directory
import os

app = Flask(__name__)

@app.route('/')
def index():
    """Main presentation page"""
    return render_template('presentation.html')

@app.route('/static/<path:path>')
def send_static(path):
    """Serve static files"""
    return send_from_directory('static', path)

if __name__ == '__main__':
    print("\n" + "="*60)
    print("🧪 Chemistry Behind Air Purification - 3D Presentation")
    print("="*60)
    print("\n📊 Starting presentation server...")
    print("🌐 Open your browser and navigate to: http://localhost:5000")
    print("\n⌨️  Controls:")
    print("   • Arrow Keys / Space: Navigate slides")
    print("   • Mouse: Rotate 3D models")
    print("   • ESC: Exit fullscreen")
    print("\n" + "="*60 + "\n")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
