(() => {
  const categories = {
    engenharia: "Engenharia de Dados",
    analise: "Análise de Dados",
  };

  const projects = [
    {
      name: "Samsung Supply Chain Dashboard",
      repo: "samsung-supply-chain-dashboard",
      category: "analise",
      problem: "Queria analisar a operação da cadeia de suprimentos em um dashboard.",
      solution: "Tratei os dados no Power Query, montei o modelo no Power BI e escrevi as medidas em DAX.",
      stack: ["Power BI", "Power Query", "DAX", "Modelagem de dados"],
      diagram: ["Power Query", "Modelo", "Dashboard"],
    },
    {
      name: "Estudo de Caso - Cyclistic - Google Data Analytics Capstone",
      repo: "cyclistic-case-study",
      category: "analise",
      problem: "No estudo de caso, a Cyclistic quer converter ciclistas casuais em assinantes.",
      solution: "Preparei os dados de viagens para comparar o uso dos dois grupos e orientar o marketing.",
      stack: ["Análise exploratória", "Análise de negócio"],
      diagram: ["Viagens", "Padrões de uso", "Estratégia"],
    },
    {
      name: "Mastering SQL Server",
      repo: "Mastering-SQL-Server",
      category: "engenharia",
      problem: "Exercícios de consulta, estrutura e desempenho no SQL Server.",
      solution: "Incluí exemplos de SELECT, índices, particionamento e otimização de consultas.",
      stack: ["SQL Server", "Índices", "Particionamento"],
      diagram: ["Consultas", "Estrutura", "Otimização"],
    },
    {
      name: "lakehouse-project-airflow",
      repo: "lakehouse-project-airflow",
      category: "engenharia",
      problem: "CRM e ERP fornecem dados separados.",
      solution: "Integrei as fontes num lakehouse com Airflow e MinIO, da camada Bronze à Gold.",
      stack: ["Airflow", "MinIO", "Delta Lake", "DuckDB"],
      diagram: ["CRM / ERP", "Bronze / Silver", "Gold"],
    },
    {
      name: "data-warehouse",
      repo: "data-warehouse",
      category: "engenharia",
      problem: "Os dados de origem precisavam de um modelo para consulta.",
      solution: "Montei um data warehouse em SQL com tabelas fato e dimensão.",
      stack: ["SQL", "Data warehouse", "Modelagem dimensional"],
      diagram: ["Fontes", "Warehouse", "Análises"],
    },
  ];

  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const escape = (value) => value.replace(/[&<>"']/g, (character) => entities[character]);

  function renderProjects() {
    return projects.map(({ name, repo, category, problem, solution, stack, diagram }, index) => {
      const number = String(index + 1).padStart(2, "0");
      const title = escape(name);
      const url = `https://github.com/ileomelo/${encodeURIComponent(repo)}`;
      return `
          <li class="project" data-category="${escape(category)}">
            <article class="project-card" data-cursor-label>
              <span class="project-index" aria-hidden="true">${number}</span>
              <div class="project-copy">
                <p class="eyebrow project-category">${escape(categories[category])}</p>
                <h3><a class="project-link" href="${url}" target="_blank" rel="noopener noreferrer"
                      aria-label="${title}, ver no GitHub (abre em nova aba)">${title}</a></h3>
                <p class="project-summary">${escape(problem)} <span aria-hidden="true">→</span> ${escape(solution)}</p>
                <ul class="tags" aria-label="Tecnologias e competências">
                  ${stack.map((tag) => `<li>${escape(tag)}</li>`).join("")}
                </ul>
              </div>
              <div class="project-aside" aria-hidden="true">
                <span class="project-arrow">↗</span>
                <ol class="project-flow">
                  ${diagram.map((step) => `<li>${escape(step)}</li>`).join("")}
                </ol>
                <span class="project-cta">Ver no GitHub</span>
              </div>
            </article>
          </li>`;
    }).join("");
  }

  // O navegador e a cópia estática usam o mesmo renderizador e o mesmo array.
  if (typeof document !== "undefined") {
    document.querySelector("#project-list").innerHTML = renderProjects();
    return;
  }

  // Node só é necessário para atualizar ou conferir os cards de fallback.
  const { readFileSync, writeFileSync } = require("node:fs");
  const { resolve } = require("node:path");
  const path = resolve(__dirname, "../index.html");
  const html = readFileSync(path, "utf8");
  const region = /(<!-- projetos:início -->)[\s\S]*?(\r?\n[ \t]*<!-- projetos:fim -->)/u;
  if (!region.test(html)) throw new Error("Marcadores dos projetos ausentes no index.html.");
  const updated = html.replace(region, (_, start, end) => start + renderProjects() + end);

  if (process.argv.includes("--check")) {
    if (html.replace(/\r\n/g, "\n") !== updated.replace(/\r\n/g, "\n")) {
      console.error("Cards estáticos desatualizados. Rode node js/projects.js.");
      process.exitCode = 1;
    }
  } else {
    writeFileSync(path, updated);
  }
})();
