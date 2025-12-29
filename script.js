function getInputs() {
  return {
    g: parseFloat(document.getElementById("gasolina").value),
    e: parseFloat(document.getElementById("etanol").value),
    d: parseFloat(document.getElementById("distancia").value),
    tanque: parseFloat(document.getElementById("tanque").value),
    kgRod: parseFloat(document.getElementById("kgRod").value),
    keRod: parseFloat(document.getElementById("keRod").value),
    kgCid: parseFloat(document.getElementById("kgCid").value),
    keCid: parseFloat(document.getElementById("keCid").value),
  };
}

function validarInputs(inputs) {
  for (const key in inputs) {
    if (isNaN(inputs[key]) || inputs[key] <= 0) {
      return false;
    }
  }
  return true;
}

function calcular() {
  const inputs = getInputs();
  const r = document.getElementById("resultado");

  if (!validarInputs(inputs)) {
    r.innerHTML = `<div class="card cinza">⚠️ Por favor, preencha todos os campos com valores válidos e maiores que zero.</div>`;
    return;
  }

  const { g, e, d, tanque, kgRod, keRod, kgCid, keCid } = inputs;

  // 1. Regra dos 70% (Referência Rápida)
  const razaoPreco = e / g;
  const regra70 = razaoPreco <= 0.7;

  // 2. Cálculos Rodovia
  const gRodCusto = (d / kgRod) * g;
  const eRodCusto = (d / keRod) * e;
  const autoGRod = kgRod * tanque;
  const autoERod = keRod * tanque;
  const tanquesGRod = (d / autoGRod);
  const tanquesERod = (d / autoERod);
  
  const economiaRod = Math.abs(gRodCusto - eRodCusto);
  const melhorRod = eRodCusto < gRodCusto ? "ETANOL" : "GASOLINA";
  const classeRod = eRodCusto < gRodCusto ? "verde" : "amarelo";

  // 3. Cálculos Cidade
  const gCidCusto = (d / kgCid) * g;
  const eCidCusto = (d / keCid) * e;
  const autoGCid = kgCid * tanque;
  const autoECid = keCid * tanque;
  const tanquesGCid = (d / autoGCid);
  const tanquesECid = (d / autoECid);
  
  const economiaCid = Math.abs(gCidCusto - eCidCusto);
  const melhorCid = eCidCusto < gCidCusto ? "ETANOL" : "GASOLINA";
  const classeCid = eCidCusto < gCidCusto ? "verde" : "amarelo";

  // 4. Montagem do Resultado
  r.innerHTML = `
    <div class="card ${regra70 ? 'verde' : 'amarelo'}">
      <h2>📊 Análise Rápida (Preço)</h2>
      <p>Razão Etanol/Gasolina: <b>${(razaoPreco * 100).toFixed(2)}%</b></p>
      <p>Regra dos 70%: ${regra70 ? '✅ Etanol Vantajoso' : '❌ Gasolina Vantajosa'}</p>
    </div>

    <div class="card ${classeRod}">
      <h2>🚗 Rodovia (Viagem de ${d} km)</h2>
      <div class="info-grid">
        <div class="info-item">
          <b>Gasolina</b><br>
          Custo: R$ ${gRodCusto.toFixed(2)}<br>
          Autonomia: ${autoGRod.toFixed(0)} km<br>
          Tanques: ${tanquesGRod.toFixed(1)}
        </div>
        <div class="info-item">
          <b>Etanol</b><br>
          Custo: R$ ${eRodCusto.toFixed(2)}<br>
          Autonomia: ${autoERod.toFixed(0)} km<br>
          Tanques: ${tanquesERod.toFixed(1)}
        </div>
      </div>
      <p class="decisao">👉 **${melhorRod}** é mais vantajoso financeiramente.<br>Economia de **R$ ${economiaRod.toFixed(2)}**.</p>
    </div>

    <div class="card ${classeCid}">
      <h2>🏙️ Cidade (Percurso de ${d} km)</h2>
      <div class="info-grid">
        <div class="info-item">
          <b>Gasolina</b><br>
          Custo: R$ ${gCidCusto.toFixed(2)}<br>
          Autonomia: ${autoGCid.toFixed(0)} km<br>
          Tanques: ${tanquesGCid.toFixed(1)}
        </div>
        <div class="info-item">
          <b>Etanol</b><br>
          Custo: R$ ${eCidCusto.toFixed(2)}<br>
          Autonomia: ${autoECid.toFixed(0)} km<br>
          Tanques: ${tanquesECid.toFixed(1)}
        </div>
      </div>
      <p class="decisao">👉 **${melhorCid}** é mais vantajoso financeiramente.<br>Economia de **R$ ${economiaCid.toFixed(2)}**.</p>
    </div>
  `;
}

function salvarParametros() {
  const inputs = getInputs();
  if (!validarInputs(inputs)) {
    alert("Por favor, preencha todos os campos com valores válidos antes de salvar.");
    return;
  }
  localStorage.setItem('tanque', inputs.tanque);
  localStorage.setItem('kgRod', inputs.kgRod);
  localStorage.setItem('keRod', inputs.keRod);
  localStorage.setItem('kgCid', inputs.kgCid);
  localStorage.setItem('keCid', inputs.keCid);
  alert("Parâmetros salvos!");
}

function carregarParametros() {
  document.getElementById("tanque").value = localStorage.getItem('tanque') || 50;
  document.getElementById("kgRod").value = localStorage.getItem('kgRod') || 15;
  document.getElementById("keRod").value = localStorage.getItem('keRod') || 11;
  document.getElementById("kgCid").value = localStorage.getItem('kgCid') || 15;
  document.getElementById("keCid").value = localStorage.getItem('keCid') || 10;
}

window.onload = carregarParametros;
