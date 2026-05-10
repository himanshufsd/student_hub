from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Home route
@app.route('/')
def home():
    return render_template('index.html')

# API route
@app.route('/submit', methods=['POST'])
def submit():
    data = request.json
    name = data.get('name')

    return jsonify({
        "message": f"Hello {name}, data received successfully!"
    })

if __name__ == '__main__':
    app.run(debug=True)