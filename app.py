from flask import Flask, render_template
import content

app = Flask(__name__)

@app.get("/")
def home():
    return render_template("index.html", c=content)

if __name__ == "__main__":
    app.run()
