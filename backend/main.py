from fastapi import FastAPI, Query, HTTPException
from fastapi.responses import HTMLResponse
from pydantic import HttpUrl
import requests
from bs4 import BeautifulSoup
from retro_transformer import retrofy_content 
from fastapi.middleware.cors import CORSMiddleware



app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001"    
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/scrape")
def scrape_website(url: HttpUrl):

    try:
        #get website HTML
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        html_content = response.text

        #parse the HTML
        soup = BeautifulSoup(html_content, "html.parser")

        print('content', html_content)
        data = {
            "title": soup.title.string if soup.title else "",
            "headings": [h.get_text(strip=True) for h in soup.find_all(["h1", "h2", "h3"])],
            "paragraphs": [p.get_text(strip=True) for p in soup.find_all("p")],
            "links": [a.get("href") for a in soup.find_all("a", href=True)],
            "images": [img.get("src") for img in soup.find_all("img", src=True)]
        }

        return {"url": url, "content": data}

    except Exception as e:
        return {"error": str(e)}

@app.get("/retrofy", response_class=HTMLResponse)
def retrofy_website(url: HttpUrl):
    try:
        # fetch raw HTML
        resp = requests.get(str(url), timeout=10, headers={"User-Agent": "retrofy/1.0"})
        resp.raise_for_status()
        html_content = resp.text

        # pass to LangChain model
        retro_html = retrofy_content(html_content)

        # return model output as the page
        return HTMLResponse(retro_html)

    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error processing {url}: {e}")


RETRO_CSS = """
body {
  background: url('https://i.imgur.com/3j7Q7.gif'); /* tiled stars bg fallback */
  background-color: #000022;
  color: #00ffcc;
  font-family: "Comic Sans MS", "Courier New", cursive;
}
a { color: #ff66ff; text-decoration: underline; }
.center { text-align: center; }
.container {
  max-width: 900px;
  margin: 20px auto;
  padding: 16px;
  border: 4px ridge #ffcc00;
  background: rgba(0,0,0,0.6);
}
.header {
  text-align: center;
  margin-bottom: 12px;
}
hr { border: 0; height: 3px; background: linear-gradient(90deg,#ff0,#0ff,#f0f); }
.blink { animation: blinky 1s step-start infinite; }
@keyframes blinky { 50% { visibility: hidden; } }
"""

HTML_SHELL = """<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Retrofy Preview</title>
  <style>{css}</style>
</head>
<body>
  <div class="container">
    <div class="header">
      <marquee behavior="alternate" scrollamount="6">✨ Welcome to the 90s ✨</marquee>
      <hr>
    </div>
    {body_html}
    <hr>
    <div class="center">Made with 💾 Retrofy</div>
  </div>
</body>
</html>
"""


@app.get("/render", response_class=HTMLResponse)
def render_retro(url: HttpUrl):
  try:
      resp = requests.get(str(url), timeout=10, headers={"User-Agent": "retrofy/1.0"})
      resp.raise_for_status()
      return resp.text
  except Exception as e:
      raise HTTPException(status_code=400, detail=f"Error fetching {url}: {e}")

