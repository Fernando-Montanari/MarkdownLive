import { useState, useEffect, useRef } from 'react';
import { marked } from 'marked';
import html2pdf from 'html2pdf.js';
import { FileText, Download, Layout } from 'lucide-react';
import './App.css';

const DEFAULT_MARKDOWN = `# 📝 MarkdownLive

Bem-vindo ao **MarkdownLive**, seu editor moderno e minimalista.

## Funcionalidades
- **Preview em tempo real**: Veja as mudanças enquanto digita.
- **Temas Customizados**: Escolha entre GitHub, Moderno ou Acadêmico.
- **Exportação PDF**: Salve seus documentos com estilo.

### Exemplo de código
\`\`\`javascript
function saudacao() {
  console.log("Olá, MarkdownLive!");
}
\`\`\`

> "A simplicidade é o último grau de sofisticação." - Leonardo da Vinci

---
Feito com ❤️ para criadores.
`;

type Theme = 'github' | 'moderno' | 'academico';

function App() {
  const [markdown, setMarkdown] = useState(DEFAULT_MARKDOWN);
  const [html, setHtml] = useState('');
  const [theme, setTheme] = useState<Theme>('github');
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parseMarkdown = async () => {
      const parsedHtml = await marked.parse(markdown);
      setHtml(parsedHtml);
    };
    parseMarkdown();
  }, [markdown]);

  const handleExportPdf = () => {
    if (!previewRef.current) return;

    const element = previewRef.current;
    const opt = {
      margin: 10,
      filename: 'documento-markdownlive.pdf',
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">
          <FileText size={24} />
          <span>MarkdownLive</span>
        </div>

        <div className="controls">
          <div className="control-group">
            <Layout size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            <select 
              className="theme-selector" 
              value={theme} 
              onChange={(e) => setTheme(e.target.value as Theme)}
            >
              <option value="github">Estilo GitHub</option>
              <option value="moderno">Design Moderno</option>
              <option value="academico">Acadêmico / Serif</option>
            </select>
          </div>

          <button className="btn-export" onClick={handleExportPdf}>
            <Download size={18} />
            Exportar PDF
          </button>
        </div>
      </header>

      <main className="main-content">
        <section className="editor-pane">
          <textarea
            className="markdown-input"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Comece a escrever aqui..."
          />
        </section>

        <section className="preview-pane">
          <div 
            ref={previewRef}
            className={`theme-content theme-${theme}`}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
