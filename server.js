const express = require('express')

const app = express()

// Permite receber JSON
app.use(express.json())

// =========================
// ROTA PRINCIPAL
// =========================
app.get('/', (req, res) => {
    res.send('API funcionando com sucesso!')
})

// =========================
// ROTA DE USUÁRIO
// =========================
app.get('/usuario', (req, res) => {

    const usuario = {
        nome: 'Lucas',
        curso: 'Defesa Cibernética',
        linguagem: 'JavaScript'
    }

    res.json(usuario)
})

// =========================
// LISTA DE HACKERS
// =========================
app.get('/hackers', (req, res) => {

    const hackers = [
        'Kevin Mitnick',
        'Anonymous',
        'ZeroCool',
        'Elliot Alderson'
    ]

    res.json(hackers)
})

// =========================
// LOGIN
// =========================
app.post('/login', (req, res) => {

    const { usuario, senha } = req.body

    if(usuario === 'lucas' && senha === '123'){

        return res.status(200).json({
            sucesso: true,
            mensagem: 'Login realizado com sucesso'
        })
    }

    res.status(401).json({
        sucesso: false,
        mensagem: 'Usuário ou senha incorretos'
    })
})

// =========================
// CALCULADORA
// =========================
app.get('/somar/:n1/:n2', (req, res) => {

    const n1 = Number(req.params.n1)
    const n2 = Number(req.params.n2)

    const resultado = n1 + n2

    res.json({
        resultado
    })
})

// =========================
// PORTA DO SERVIDOR
// =========================
const PORT = 3000

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})