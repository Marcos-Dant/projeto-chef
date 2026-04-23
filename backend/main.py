from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import ollama
import json
import re

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/gerar-receita")
async def gerar_receita(dados: dict):
    
    ingredientes = dados.get("ingredientes", [])
    prompt = f"Crie uma receita única usando estes ingredientes: {', '.join(ingredientes)}."
    
    try:
        response = ollama.chat(model='llama3.1:8b', messages=[
            {
                'role': 'system', 
                'content': 'Você é um Chef. Responda APENAS com JSON puro. Sem texto antes, sem texto depois, sem markdown. Estrutura exata: {"nome": "string", "tempo": "string", "passos": ["passo 1", "passo 2"], "dica": "string"}'
            },
            {'role': 'user', 'content': prompt},
        ])
        
        texto_resposta = response['message']['content']
        print(f"RESPOSTA DA IA: {texto_resposta}") 
        
       
        match = re.search(r'\{.*\}', texto_resposta, re.DOTALL)
        if match:
            texto_limpo = match.group(0)
        else:
            texto_limpo = texto_resposta
            
        return json.loads(texto_limpo)
    
    except Exception as e:
        return {
            "nome": "Deu um errinho na IA 😅", 
            "tempo": "-", 
            "passos": [f"A IA tentou responder, mas o formato falhou. Detalhe: {str(e)}", "Tente clicar no botão novamente!"], 
            "dica": "Modelos locais às vezes formatam o texto de jeito estranho."
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)