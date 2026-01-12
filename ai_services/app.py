from flask import Flask, jsonify
from flask_cors import CORS
from threading import Thread
from camera import start_camera, aim_data

app = Flask(__name__)
CORS(app)

@app.route("/aim", methods=["GET"])
def get_aim():
    """
    Returns normalized aim coordinates
    {
      x: 0.0 - 1.0
      y: 0.0 - 1.0
    }
    """
    return jsonify(aim_data)

if __name__ == "__main__":
    # Run camera in background thread
    t = Thread(target=start_camera)
    t.daemon = True
    t.start()

    print("🚀 Flask AI Service running on http://localhost:8000")
    app.run(host="0.0.0.0", port=8000)
