const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"
const API_KEY = ""

const input = document.getElementById('pergunta')
const botao = document.getElementById('btnEnviar')
const carregando = document.getElementById('carregando')
const divResposta = document.getElementById('resposta')

function escrevendoInput(){
    // console.log(input.value);
    
}

async function chamadaAoGemini(evento){
    evento.preventDefault()
    const prompt = `${input.value}
    NÃO ME RESPONDA NADA ALÉM DO HTML. Preciso que voce gere os textos dentro de uma div utilizando as classes de estilizacao do framework Bulma. Não insira as crases na resposta enviada. Não quero que tenha a classe de notification. Detalha a resposta em tópicos`
    console.log("teste");
    
    try {
        carregando.style.display = "block"
        divResposta.innerHTML = ''

        console.log("teste2");
        const resposta = await fetch (`${API_URL}?key=${API_KEY}`, {
            method: "POST",
            headers: {
                "Content-Type": "aplication/json"
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }]
            })
        })

        const dados = await resposta.json()
        let conteudo = dados.candidates[0].content.parts[0].text
        conteudo = conteudo.replace('```html', '')
        conteudo = conteudo.replace('```', '')

        divResposta.style.display = 'block'
        divResposta.innerHTML = conteudo
        console.log(conteudo);
        carregando.style.display = 'none'
    } catch(error){
        console.log("Ocorreu um erro ao tratar a API do GEMINI: ", error);
        
    }
}

input.addEventListener('input', escrevendoInput)
botao.addEventListener('click', chamadaAoGemini)
