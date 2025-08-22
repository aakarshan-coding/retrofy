from langchain_ollama import ChatOllama
from langchain_core.prompts import ChatPromptTemplate

llm = ChatOllama(model="mistral", temperature=0.8)

prompt = ChatPromptTemplate.from_messages([
    ("system",
     "You convert scraped HTML into a minimal 1990s GeoCities-style HTML snippet."
     "Return ONLY raw HTML for the <body> (no explanations, no markdown, no code fences)."
     "Allowed tags: h1,h2,h3,p,ul,li,marquee,blink,center,font,a,img,hr,table,tr,td,pre."
     "Keep it concise, kitschy, and readable. Use ASCII dividers sparingly."),
    ("human",
     "Here is the scraped HTML:\n\n{html}")
])



def retrofy_content(html: str) -> str:
    # Truncate if page is huge (Mistral context is limited)
    snippet = html[:4000]
    msgs = prompt.format_messages(html=snippet)
    resp = llm.invoke(msgs)
    return resp.content.strip()