import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const file = path.join(__dirname, 'state.json');

const baseAgents = [
    { id: "ivan-insights", name: "Ivan Insights", icon: "🧠", status: "idle", deliverTo: null, desk: { col: 1, row: 1 } },
    { id: "carlos-carrossel", name: "Carlos Carrossel", icon: "📝", status: "idle", deliverTo: null, desk: { col: 2, row: 1 } },
    { id: "renata-revisao", name: "Renata Revisão", icon: "✅", status: "idle", deliverTo: null, desk: { col: 3, row: 1 } },
    { id: "daniela-design", name: "Daniela Design", icon: "🎨", status: "idle", deliverTo: null, desk: { col: 1, row: 2 } },
    { id: "vitor-visual", name: "Vítor Visual", icon: "👁️", status: "idle", deliverTo: null, desk: { col: 2, row: 2 } },
    { id: "pedro-publicador", name: "Pedro Publicador", icon: "📱", status: "idle", deliverTo: null, desk: { col: 3, row: 2 } }
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function run() {
  const setState = (stepCurrent, stepLabel, workAgentId, doneAgentIds) => {
    const agents = baseAgents.map(a => {
      let status = "idle";
      if (doneAgentIds.includes(a.id)) status = "done";
      if (a.id === workAgentId) status = "working";
      return { ...a, status };
    });
    const state = {
      squad: "rjprojetos",
      status: "running",
      step: { current: stepCurrent, total: 6, label: stepLabel },
      agents,
      handoff: null,
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    fs.writeFileSync(file, JSON.stringify(state, null, 2));
  };

  setState(1, "Estratégia (Gatilho)", "ivan-insights", []); await sleep(3500);
  setState(2, "Ideação e Copy", "carlos-carrossel", ["ivan-insights"]); await sleep(3500);
  setState(3, "Revisão Técnica NBR", "renata-revisao", ["ivan-insights", "carlos-carrossel"]); await sleep(4000);
  setState(4, "Renderização Gráfica", "daniela-design", ["ivan-insights", "carlos-carrossel", "renata-revisao"]); await sleep(4000);
  setState(5, "QA Visual Píxel a Píxel", "vitor-visual", ["ivan-insights", "carlos-carrossel", "renata-revisao", "daniela-design"]); await sleep(4000);
  setState(6, "Postagem API Meta", "pedro-publicador", ["ivan-insights", "carlos-carrossel", "renata-revisao", "daniela-design", "vitor-visual"]); await sleep(4000);

  // Finished
  const finalState = {
      squad: "rjprojetos",
      status: "completed",
      step: { current: 6, total: 6, label: "Conteúdo Publicado!" },
      agents: baseAgents.map(a => ({...a, status: "done"})),
      handoff: null,
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
  };
  fs.writeFileSync(file, JSON.stringify(finalState, null, 2));
}

run();
