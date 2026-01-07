# 🛍️ Digital Store – Projeto Front-end

Este projeto é uma aplicação **Front-end de e-commerce** desenvolvida com **React + TypeScript**, como parte de um desafio de um curso, seguindo fielmente o **design do Figma** e os **requisitos mínimos da documentação do Digital Store**.

O objetivo foi construir uma aplicação moderna, responsiva e bem estruturada, simulando um cenário real de loja virtual.

---

## 🔗 Demo
👉 **Link do projeto em produção:**  
_([https://projeto-final-react-gt-3-0-digital.vercel.app/])_

---

## 🎨 Design
- Layout baseado no Figma oficial do projeto **DRIP STORE – Digital College**
- Fidelidade visual ao design (cores, espaçamentos, tipografia)
- Totalmente **responsivo (desktop e mobile)**

---

## 🚀 Funcionalidades

### 🏠 Home
- Hero/banner principal com destaque de ofertas
- Seção de coleções em destaque
- Categorias em destaque
- Listagem de produtos em alta
- Banner promocional

### 📦 Listagem de Produtos
- Grid de produtos
- Ordenação por **menor** e **maior preço**
- Campo de busca (via query string)
- Filtros (visual + drawer no mobile)
- Layout responsivo com sidebar (desktop) e menu lateral (mobile)

### 🔍 Detalhe do Produto
- Navegação dinâmica por `id`
- Galeria de imagens com miniaturas
- Informações do produto (nome, referência, avaliação, preço)
- Seleção de tamanho e cor
- Produtos recomendados

### 📱 Navegação
- Header fixo (sticky) em todas as páginas
- Menu hambúrguer no mobile
- Drawer lateral para menu e filtros

---

## 🧠 Conceitos e Boas Práticas
- Componentização e reaproveitamento de componentes
- Fonte única de dados (`PRODUCTS`)
- Rotas dinâmicas com React Router
- Tipagem com TypeScript
- Organização de pastas escalável
- Estados controlados com React Hooks

---

## 🛠️ Tecnologias Utilizadas
- **React**
- **TypeScript**
- **Vite**
- **React Router DOM**
- **Tailwind CSS**

---

## 📂 Estrutura de Pastas (resumo)
```txt
src/
├── assets/
├── components/
│   ├── common/
│   ├── home/
│   ├── layout/
│   ├── product/
│   └── products/
├── data/
├── layouts/
├── pages/
├── routes/
├── types/
````

## ▶️ Como Rodar o Projeto Localmente
### Pré-requisitos: 
Node.js (versão 18 ou superior)
npm ou yarn

### Passos:
Clone o repositório
git clone https://github.com/seu-usuario/seu-repositorio.git

### Acesse a pasta:
cd digital-store

### Instale as dependências:
npm install

### Rode o projeto:
npm run dev

### O projeto estará disponível em:

http://localhost:5173


