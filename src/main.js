import './style.css'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark.css' // Import highlight.js style

// Configure marked to use highlight.js
marked.setOptions({
  highlight: function (code, lang) {
    const language = hljs.getLanguage(lang) ? lang : 'plaintext';
    return hljs.highlight(code, { language }).value;
  },
  langPrefix: 'hljs language-', // highlight.js css expects a top-level 'hljs' class.
  breaks: true, // Enable line breaks
  gfm: true // Enable GitHub Flavored Markdown
});

const editor = document.querySelector('#editor');
const preview = document.querySelector('#preview');

const defaultMarkdown = `# Bem-vindo ao Markdown Editor!

Comece a digitar no editor para ver suas alterações renderizadas em tempo real.

## Recursos
- **Pré-visualização em tempo real**: Veja as alterações enquanto digita.
- **Realce de sintaxe**: Blocos de código são realçados automaticamente.
- **Compatível com GitHub**: Suporta recursos do GFM, como tabelas e listas de tarefas.

### Exemplo de código
\`\`\`javascript
function hello() {
  console.log("Olá, Mundo!");
}
\`\`\`

### Listas
1. Lista ordenada
2. Outro item
   - Sublista não ordenada
   - Outro subitem

### Tabelas
| Coluna 1 | Coluna 2 |
|----------|----------|
| Dado 1   | Dado 2   |
| Dado 3   | Dado 4   |
| Dado 5   | Dado 6   |

> "Eu teria escrito uma carta mais curta, mas não tive tempo." - Blaise Pascal

[Exemplo de Link](https://betoschneider.com)

Boa escrita!
`;

const render = () => {
  const markdown = editor.value;
  const rawHtml = marked.parse(markdown);
  const cleanHtml = DOMPurify.sanitize(rawHtml);
  preview.innerHTML = cleanHtml;
};

// Initial render
editor.value = defaultMarkdown;
render();

// Event listener
editor.addEventListener('input', render);

// Theme Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or system preference
const savedTheme = localStorage.getItem('theme');
const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
  htmlElement.setAttribute('data-theme', 'light');
}

themeToggleBtn.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';

  if (newTheme === 'light') {
    htmlElement.setAttribute('data-theme', 'light');
  } else {
    htmlElement.removeAttribute('data-theme');
  }

  localStorage.setItem('theme', newTheme);
});

// Print Button Logic
const printBtn = document.getElementById('print-btn');
printBtn.addEventListener('click', () => {
  window.print();
});

// Collapse/Expand Editor Logic
const collapseBtn = document.getElementById('collapse-btn');
const editorPane = document.querySelector('.editor-pane');

collapseBtn.addEventListener('click', () => {
  const collapsed = editorPane.classList.toggle('collapsed');
  const label = collapsed ? 'Expandir editor' : 'Recolher editor';

  collapseBtn.setAttribute('aria-expanded', String(!collapsed));
  collapseBtn.setAttribute('aria-label', label);
  collapseBtn.setAttribute('title', label);
});
