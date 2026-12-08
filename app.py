
from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/fort/<fort_name>")
def fort_details(fort_name):
    return render_template("fort.html", fort_name=fort_name)


if __name__ == "__main__":
    app.run(debug=True)
