# Chef IA

## Descrição do Projeto
O **Chef IA** é uma aplicação Full-Stack interativa e inteligente criada para ajudar a evitar o desperdício de alimentos. O usuário insere os ingredientes que possui na geladeira, e o sistema utiliza Inteligência Artificial generativa para criar uma receita harmoniosa e única, retornando o nome do prato, tempo de preparo estimado, passo a passo detalhado e dicas exclusivas do chef. 

O grande diferencial desta aplicação é o foco em performance e privacidade: o processamento da Inteligência Artificial ocorre 100% localmente na máquina do usuário, eliminando a dependência de internet para a geração das receitas ou custos com APIs externas (como a da OpenAI).

---

## Tecnologias Utilizadas
Este projeto foi desenvolvido utilizando as seguintes tecnologias:

**Frontend:**
* **Angular (v19):** Framework principal para a construção da interface reativa.
* **HTML5 & CSS3:** Estruturação semântica e estilização moderna e responsiva da interface.
* **TypeScript:** Tipagem estática e construção da lógica de componentes e serviços.

**Backend:**
* **Python 3.x:** Linguagem base do servidor.
* **FastAPI:** Framework moderno e de alta performance para a criação da API Rest e gerenciamento das requisições via rotas HTTP.
* **Uvicorn:** Servidor web ASGI ultra-rápido para rodar a aplicação Python.

**Inteligência Artificial:**
* **Ollama:** Plataforma para execução de Large Language Models (LLMs) locais.
* **Llama 3.1 (8B):** Modelo fundacional open-source da Meta utilizado para o processamento de linguagem natural e geração estruturada das receitas na forma de objetos JSON puros.

---

## Instruções para Execução do Sistema

Para rodar este projeto localmente, certifique-se de ter o [Node.js](https://nodejs.org/), o [Python 3](https://www.python.org/) e o [Ollama](https://ollama.ai/) instalados na sua máquina.


### 1. Preparando a Inteligência Artificial
Certifique-se de que o aplicativo do Ollama está aberto e rodando em segundo plano no seu computador. Em seguida, baixe o modelo da IA abrindo um terminal e executando o comando: ollama pull llama3.1:8b


### 2. Rodando o Backend (Python)
Abra um terminal, navegue até a pasta raiz do projeto clonado e inicie o servidor local:

### Entre na pasta do backend
cd backend

### Crie e ative o ambiente virtual (Mac/Linux)
python3 -m venv venv
source venv/bin/activate

### Instale as dependências necessárias
pip install fastapi uvicorn ollama

### Inicie o servidor da API
python3 main.py


### 3. Rodando o Frontend (Angular)
Abra um novo terminal (mantendo o terminal do backend rodando intocado), navegue até a pasta do frontend e inicie a interface de usuário:

### A partir da raiz do projeto, entre na pasta do frontend
cd frontend

### Instale as dependências do Node
npm install

### Inicie a aplicação Angular
ng serve


A interface do Chef IA estará disponível para uso no seu navegador no endereço: http://localhost:4200


Desenvolvido por:

Marcos Dantas dos Santos - 2415050004
Juan Bezerra Cordeiro - 2415050008

```







