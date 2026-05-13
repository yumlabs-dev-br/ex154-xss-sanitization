const express = require('express');
const sanitizeHtml = require('sanitize-html');
const app = express();
app.use(express.json());

const allowedTags = ['b', 'i', 'u', 'p', 'h1', 'h2', 'h3', 'ul', 'ol', 'li', 'a'];

// TODO: POST /posts { conteudo: string }
// Sanitize conteudo removendo tags/atributos perigosos
// Tags permitidas: b, i, u, p, h1-h3, ul, ol, li, a (href http/https apenas)
// Retorna 201 { id, conteudo: <sanitizado> }

// GET /posts → lista todos os posts (com conteúdo sanitizado)

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
