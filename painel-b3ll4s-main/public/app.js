(() => {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function gerarNumeroAleatorio() { let n = ''; for (let i = 0; i < 11; i++) n += Math.floor(Math.random() * 10); return n; }
  function gerarNumeroCrv() { let n = ''; for (let i = 0; i < 11; i++) n += Math.floor(Math.random() * 10); return n; }

  const modules = { crlv: 'Emitir CRLV', 'crlv-verde': 'Emitir CRLV (VERDE)', dpvat: 'Emitir DPVAT', dut: 'Emitir Recibo (DUT)', atpve: 'Emitir ATPV-e', 'cnh-nova': 'Emitir CNH (NOVA)', 'cnh-antiga': 'Emitir CNH (ANTIGA)', 'crv-cdt': 'Emitir CRV CDT' };
  const requestedModule = new URLSearchParams(window.location.search).get('mod') || 'crlv';
  const currentModule = Object.prototype.hasOwnProperty.call(modules, requestedModule) ? requestedModule : 'crlv';
  
  document.querySelectorAll('.module-link').forEach(link => {
    if (link.dataset.module === currentModule) link.setAttribute('aria-current', 'page');
    link.addEventListener('click', () => document.body.classList.remove('sidebar-open'));
  });

  if (currentModule === 'atpve') {
    document.querySelector('#main-content').innerHTML = `
      <section class="intro"><h1>Emitir ATPV-e</h1></section>
      <form id="atpve-form" autocomplete="off">
        <section class="card atpve-card">
          <div class="card-heading"><div><h2>Consulta do vendedor</h2></div></div>
          <label for="seller-consultation">Consulta completa do vendedor</label>
          <textarea id="seller-consultation" rows="7" required></textarea>
        </section>
        <section class="card atpve-card">
          <div class="card-heading" style="display: flex; justify-content: space-between; align-items: center;">
            <div><h2>Dados do comprador</h2></div>
            <label class="atpve-check" style="margin: 0; padding: 8px 12px; background: #000; border-color: #333;">
              <input id="gerar-atpve-branco" type="checkbox"><span>Gerar ATPV em branco</span>
            </label>
          </div>
          <div class="atpve-fields">
            <div class="field"><label for="buyer-name">Nome</label><input id="buyer-name" autocomplete="off"></div>
            <div class="field"><label for="buyer-cpf">CPF</label><input id="buyer-cpf" autocomplete="off" inputmode="numeric"></div>
            <div class="field"><label for="buyer-email">E-mail</label><input id="buyer-email" type="email" autocomplete="off"></div>
            <div class="field"><label for="seller-email-form">E-mail do Vendedor</label><input id="seller-email-form" type="email" autocomplete="off"></div>
            <div class="field"><label for="buyer-city-state">Cidade</label><input id="buyer-city-state" autocomplete="off"></div>
            <div class="field"><label for="buyer-state">UF</label><input id="buyer-state" autocomplete="off" maxlength="2"></div>
            <div class="field"><label for="buyer-street-number">Rua/Número</label><input id="buyer-street-number" autocomplete="off"></div>
            <div class="field"><label for="buyer-district">Bairro</label><input id="buyer-district" autocomplete="off"></div>
            <div class="field"><label for="vehicle-mileage">Quilometragem</label><input id="vehicle-mileage" autocomplete="off" inputmode="numeric"></div>
            <div class="field"><label for="vehicle-value">Valor do veículo</label><input id="vehicle-value" autocomplete="off" inputmode="decimal"></div>
            <label class="atpve-check"><input id="seller-gov-signature" type="checkbox"><span>Assinatura do vendedor GOV</span></label>
          </div>
        </section>
        <div class="form-actions"><span id="atpve-message" role="status"></span><button class="primary-button" type="submit">Gerar Documento</button></div>
      </form>`;
    const inputsComprador = ['buyer-name', 'buyer-email', 'buyer-city-state', 'buyer-state', 'buyer-street-number', 'buyer-district'];
    inputsComprador.forEach(id => { const input = document.getElementById(id); if (input) input.addEventListener('input', () => { input.value = input.value.toUpperCase(); }); });
    const cpfInput = document.getElementById('buyer-cpf'); if (cpfInput) cpfInput.addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11); });
    const checkBranco = document.getElementById('gerar-atpve-branco');
    if (checkBranco) {
      checkBranco.addEventListener('change', (e) => {
        const isBlank = e.target.checked;
        const fieldsToToggle = ['buyer-name', 'buyer-cpf', 'buyer-email', 'buyer-city-state', 'buyer-state', 'buyer-street-number', 'buyer-district', 'vehicle-mileage', 'vehicle-value'];
        fieldsToToggle.forEach(id => { const input = document.getElementById(id); if (input) input.style.opacity = isBlank ? '0.5' : '1'; });
      });
    }
  } else if (currentModule === 'crlv-verde') {
    document.querySelector('#main-content').innerHTML = `
      <section class="intro"><h1>Emitir CRLV (VERDE)</h1></section>
      <form id="crlv-verde-form" autocomplete="off">
        <section class="card">
          <div class="card-heading"><div><h2>Dados da consulta</h2><p>Cole os dados da consulta.</p></div></div>
          <label for="consultation-verde">Consulta completa</label>
          <textarea id="consultation-verde" rows="7" style="resize:none !important"></textarea>
          <div class="fields-grid dates-grid">
            <div class="field"><label for="exercise-verde">Exercício</label><input id="exercise-verde" type="text" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" required></div>
            <div class="field"><label for="issue-date-verde">Data de emissão</label><input id="issue-date-verde" type="date" min="1900-01-01" required></div>
            <div class="field"><label for="lotacao-verde">Lotação (Opcional)</label><input id="lotacao-verde" type="text" placeholder="Ex: 02P ou 05P"></div>
            <div class="field"><label for="numero-crv-verde">Número do CRV (Opcional)</label><input id="numero-crv-verde" type="text" inputmode="numeric" maxlength="11" placeholder="Deixe em branco p/ aleatório"></div>
            <div class="field"><label for="motor-verde">Motor (Opcional)</label><input id="motor-verde" type="text" placeholder="Deixe em branco p/ consulta"></div>
            <div class="field"><label for="carroceria-verde">Carroceria (Opcional)</label><input id="carroceria-verde" type="text" placeholder="Ex: SEDAN"></div>
          </div>
        </section>
        <div class="form-actions"><span id="crlv-verde-message" role="status"></span><button class="primary-button" type="submit"><span aria-hidden="true">↗</span> Gerar CRLV Verde</button></div>
      </form>`;
    const now = new Date(); document.querySelector('#exercise-verde').value = now.getFullYear().toString();
    document.querySelector('#issue-date-verde').value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); 
    const crvVerdeInput = document.getElementById('numero-crv-verde'); if (crvVerdeInput) crvVerdeInput.addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11); });
  } else if (currentModule === 'dpvat') {
    document.querySelector('#main-content').innerHTML = `
      <section class="intro"><h1>Emitir DPVAT</h1></section>
      <form id="dpvat-form" autocomplete="off">
        <section class="card">
          <div class="card-heading"><div><h2>Dados da consulta</h2><p>Cole os dados da consulta.</p></div></div>
          <label for="consultation-dpvat">Consulta completa</label>
          <textarea id="consultation-dpvat" rows="7" style="resize:none !important"></textarea>
          <div class="fields-grid dates-grid">
            <div class="field"><label for="exercise-dpvat">Exercício</label><input id="exercise-dpvat" type="text" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" required></div>
            <div class="field"><label for="issue-date-dpvat">Data de emissão</label><input id="issue-date-dpvat" type="date" min="1900-01-01" required></div>
            <div class="field"><label for="cat-tarif-dpvat">Cat. Tarifária (Opcional)</label><input id="cat-tarif-dpvat" type="text" placeholder="Ex: 01" maxlength="2"></div>
          </div>
        </section>
        <div class="form-actions"><span id="dpvat-message" role="status"></span><button class="primary-button" type="submit"><span aria-hidden="true">↗</span> Gerar DPVAT</button></div>
      </form>`;
    const now = new Date(); document.querySelector('#exercise-dpvat').value = now.getFullYear().toString();
    document.querySelector('#issue-date-dpvat').value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); 
  } else if (currentModule === 'dut') {
    document.querySelector('#main-content').innerHTML = `
      <section class="intro"><h1>Emitir Recibo (DUT)</h1></section>
      <form id="dut-form" autocomplete="off">
        <section class="card">
          <div class="card-heading"><div><h2>Dados da consulta (Opcional)</h2><p>Cole a consulta e clique no botão abaixo.</p></div></div>
          <textarea id="consultation-dut" rows="3" style="resize:none !important"></textarea>
          <button type="button" id="autofill-dut" style="margin-top: 10px; padding: 10px; background: #1351b4; color: white; border: none; border-radius: 4px; cursor: pointer; width: 100%;">Preencher Campos Abaixo</button>
        </section>

        <section class="card">
          <div class="card-heading"><div><h2>Dados Manuais</h2><p>Preencha os campos ou use o botão acima.</p></div></div>
          <div class="fields-grid dates-grid">
            <div class="field"><label for="exercise-dut">Exercício</label><input id="exercise-dut" type="text" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" required></div>
            <div class="field"><label for="issue-date-dut">Data de emissão</label><input id="issue-date-dut" type="date" min="1900-01-01" required></div>
            
            <div class="field"><label>RENAVAM</label><input id="dut-renavam"></div>
            <div class="field"><label>NOME</label><input id="dut-nome"></div>
            <div class="field" style="grid-column: span 2;"><label>ENDEREÇO</label><input id="dut-endereco"></div>
            <div class="field"><label>CPF/CNPJ</label><input id="dut-cpf"></div>
            <div class="field"><label>PLACA</label><input id="dut-placa"></div>
            <div class="field"><label>CHASSI</label><input id="dut-chassi"></div>
            <div class="field"><label>ESPÉCIE</label><input id="dut-especie"></div>
            <div class="field"><label>COMBUSTÍVEL</label><input id="dut-combustivel"></div>
            <div class="field"><label>MARCA/MODELO</label><input id="dut-marca-modelo"></div>
            <div class="field"><label>ANO FAB</label><input id="dut-ano-fab"></div>
            <div class="field"><label>ANO MOD</label><input id="dut-ano-mod"></div>
            <div class="field"><label>CAP/POT/CIL</label><input id="dut-cap-pot-cil"></div>
            <div class="field"><label>CATEGORIA</label><input id="dut-categoria" value="PARTICULAR"></div>
            <div class="field"><label>COR PREDOMINANTE</label><input id="dut-cor"></div>
            <div class="field"><label>LOCAL DE EMPLACAMENTO</label><input id="dut-local"></div>
          </div>
        </section>
        <div class="form-actions"><span id="dut-message" role="status"></span><button class="primary-button" type="submit"><span aria-hidden="true">↗</span> Gerar DUT</button></div>
      </form>`;
    const now = new Date();
    document.querySelector('#exercise-dut').value = now.getFullYear().toString();
    document.querySelector('#issue-date-dut').value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); 

    document.getElementById('autofill-dut').addEventListener('click', () => {
      const texto = document.getElementById('consultation-dut').value;
      const dados = extrairDadosConsulta(texto);
      
      // Tratamento especial para o LOCAL sem dois pontos
      if (!dados['LOCAL'] && !dados['LOCAL DE EMPLACAMENTO']) {
        const linhas = texto.split(/\r?\n/);
        for (const linha of linhas) {
          const limpa = linha.replace(/[•*]/g, '').trim();
          if (limpa.toUpperCase().startsWith('LOCAL ')) {
            dados['LOCAL'] = limpa.substring(6).trim(); // Remove a palavra "LOCAL " e pega o resto
            break;
          }
        }
      }
      
      document.getElementById('dut-renavam').value = dados['RENAVAM'] || '';
      document.getElementById('dut-nome').value = dados['NOME'] || '';
      document.getElementById('dut-endereco').value = dados['ENDERECO'] || dados['ENDEREÇO'] || '';
      document.getElementById('dut-cpf').value = dados['CPF/CNPJ'] || dados['CPF'] || '';
      document.getElementById('dut-placa').value = dados['PLACA'] || '';
      document.getElementById('dut-chassi').value = dados['CHASSI'] || '';
      document.getElementById('dut-especie').value = dados['ESPECIE'] || '';
      document.getElementById('dut-combustivel').value = dados['COMBUSTIVEL'] || '';
      document.getElementById('dut-marca-modelo').value = dados['MARCA/MODELO'] || '';
      document.getElementById('dut-ano-fab').value = dados['ANO - FABRICAÇÃO'] || dados['ANO FAB'] || '';
      document.getElementById('dut-ano-mod').value = dados['ANO - MODELO'] || dados['ANO MOD'] || '';
      document.getElementById('dut-cap-pot-cil').value = dados['CAP/POT/CIL'] || '';
      document.getElementById('dut-categoria').value = dados['CATEGORIA'] || 'PARTICULAR';
      document.getElementById('dut-cor').value = dados['COR'] || dados['COR PREDOMINANTE'] || '';
      
      document.getElementById('dut-local').value = dados['LOCAL'] || dados['LOCAL DE EMPLACAMENTO'] || dados['MUNICIPIO'] || '';
      
      document.getElementById('dut-message').textContent = 'Campos preenchidos!';
    });
  } else if (currentModule !== 'crlv') {
    document.querySelector('#main-content').innerHTML = `<section class="intro"><h1>${escapeHtml(modules[currentModule])}</h1></section><section class="card module-placeholder"><h2>Módulo em preparação</h2><p>Este módulo será configurado em uma etapa própria. O gerador de demonstração CRLV já está disponível.</p><a href="?mod=crlv">← Voltar ao módulo CRLV</a></section>`;
  }

  const crvManualInput = document.getElementById('numero-crv-manual');
  if (crvManualInput) crvManualInput.addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11); });

  function extrairDadosConsulta(texto) {
    const dados = {};
    const linhas = texto.split(/\r?\n/);
    const limpar = (str) => str.replace(/[•*]/g, '').trim();
    linhas.forEach(linha => {
      const limpa = limpar(linha);
      if (!limpa) return;
      const indexDoisPontos = limpa.indexOf(':');
      if (indexDoisPontos === -1) return;
      const chave = limpa.substring(0, indexDoisPontos).trim().toUpperCase();
      const valor = limpa.substring(indexDoisPontos + 1).trim();
      if (!chave || !valor) return;
      if (chave === 'CPF/CNPJ' || chave === 'NOME') { if (!dados[chave]) dados[chave] = valor; } else { dados[chave] = valor; }
    });
    if (!dados['E-MAIL'] && !dados['EMAIL']) {
      const emailMatch = texto.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
      if (emailMatch) dados['E-MAIL'] = emailMatch[0];
    }
    return dados;
  }

  async function gerarPdfCrlv(dados, exercicio, dataEmissao) {
    try {
      const { PDFDocument, StandardFonts, rgb } = PDFLib;
      const response = await fetch('/crlv-template.pdf');
      if (!response.ok) throw new Error('PDF não encontrado.');
      const pdfBytes = await response.arrayBuffer();
      const pdfDoc = await PDFDocument.load(pdfBytes);
      const page = pdfDoc.getPages()[0];
      const font = await pdfDoc.embedFont(StandardFonts.CourierBold);
      const desenhar = (texto, x, y, size = 10) => { if(!texto || texto === 'SEM INFORMAÇÃO') return; page.drawText(String(texto), { x, y, size, font, color: rgb(0, 0, 0) }); };
      let lotacao = dados['LOTAÇÃO'] || dados['LOTACAO'] || '';
      if (!lotacao) {
        const tipoVeiculo = (dados['TIPO DE VEICULO'] || '').toUpperCase();
        if (tipoVeiculo.includes('MOTO')) lotacao = '02P'; else if (tipoVeiculo.includes('CARRO') || tipoVeiculo.includes('AUTOMOVEL') || tipoVeiculo.includes('CAMIONETA')) lotacao = '05P';
      }
      let marca = dados['MARCA'] || ''; let modelo = dados['MODELO'] || '';
      if (!marca && !modelo && dados['MARCA/MODELO']) { const partes = dados['MARCA/MODELO'].split('/'); marca = partes[0].trim(); modelo = partes[1] ? partes[1].trim() : ''; }
      const numeroCrvGerado = (dados['NUMERO_CRV_MANUAL'] && dados['NUMERO_CRV_MANUAL'].trim()) ? dados['NUMERO_CRV_MANUAL'].trim() : gerarNumeroCrv();
      desenhar(dados['RENAVAM'], 31, 733); desenhar(dados['PLACA'], 31, 706); desenhar(exercicio, 104, 706); desenhar(dados['ANO - FABRICAÇÃO'], 33, 681); desenhar(dados['ANO - MODELO'], 103, 681);    
      page.drawRectangle({ x: 31, y: 638, width: 120, height: 18, color: rgb(1, 1, 1) });
      desenhar(numeroCrvGerado, 31, 657); desenhar(gerarNumeroAleatorio(), 30, 578); 
      const marcaModeloJunto = `${marca} ${modelo}`.trim();
      desenhar(marcaModeloJunto, 32, 543); desenhar(dados['ESPECIE'] + ' ' + (dados['TIPO DE VEICULO'] || ''), 31, 508); desenhar(dados['PLACA'], 31, 475); desenhar(dados['CHASSI'], 135, 475); desenhar(dados['COR'], 32, 438); desenhar(dados['COMBUSTIVEL'], 103, 438); 
      desenhar('PARTICULAR', 318, 757); desenhar('.', 520, 747); desenhar(`${dados['POTENCIA'] || ''} / ${dados['CILINDRADAS'] || ''}`, 318, 720);
      desenhar(dados['MOTOR'], 316, 695); desenhar(lotacao, 540, 697); desenhar(dados['CARROCERIA'] || 'NÃO APLICAVEL', 315, 670);  
      desenhar(dados['NOME'], 315, 645); desenhar(dados['CPF/CNPJ'], 464, 613); desenhar(dados['MUNICIPIO'] + ' ' + (dados['ESTADO'] || ''), 315, 579); desenhar(dataEmissao, 511, 580); desenhar('SEM OBSERVAÇÕES', 31, 398); 
      const params = new URLSearchParams({ nome: dados['NOME'] || '', placa: dados['PLACA'] || '', renavam: dados['RENAVAM'] || '', marcaModelo: marcaModeloJunto, chassi: dados['CHASSI'] || '', cor: dados['COR'] || '', categoria: 'PARTICULAR', tipo: dados['TIPO DE VEICULO'] || '', ano: `${dados['ANO - FABRICAÇÃO'] || ''}/${dados['ANO - MODELO'] || ''}`, combustivel: dados['COMBUSTIVEL'] || '', cilindradas: dados['CILINDRADAS'] || '', potencia: dados['POTENCIA'] || '', lotacao: lotacao, motor: dados['MOTOR'] || '', local: `${dados['MUNICIPIO'] || ''} ${dados['ESTADO'] || ''}`, cpf: dados['CPF/CNPJ'] || '', crv: numeroCrvGerado, exercicio: exercicio });
      const urlDetalhes = `${window.location.origin}/detalhes.html?${params.toString()}`;
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(urlDetalhes)}`;
      const qrImageBytes = await fetch(qrApiUrl).then(res => res.arrayBuffer());
      const qrImage = await pdfDoc.embedPng(qrImageBytes);
      page.drawRectangle({ x: 168, y: 650, width: 100, height: 100, color: rgb(1, 1, 1) });
      page.drawImage(qrImage, { x: 168, y: 650, width: 100, height: 100 });
      const pdfBytesFinal = await pdfDoc.save(); return new Blob([pdfBytesFinal], { type: 'application/pdf' });
    } catch (error) { console.error(error); alert("Erro ao gerar PDF ou QR Code: " + error.message); return null; }
  }

  async function gerarPdfCrlvVerde(dados, exercicio, dataEmissao) {
    try {
      const { PDFDocument, StandardFonts, rgb } = PDFLib;
      const [frenteResponse, versoResponse] = await Promise.all([ fetch('/crlv-verde-frente.png'), fetch('/crlv-verde-verso.png') ]);
      if (!frenteResponse.ok || !versoResponse.ok) throw new Error('Imagens do CRLV Verde não encontradas.');
      const frenteBytes = await frenteResponse.arrayBuffer(); const versoBytes = await versoResponse.arrayBuffer();
      const pdfFinal = await PDFDocument.create(); const imgFrente = await pdfFinal.embedPng(frenteBytes); const imgVerso = await pdfFinal.embedPng(versoBytes);
      const A4_WIDTH = 841.89; const A4_HEIGHT = 595.28;
      const pageFrente = pdfFinal.addPage([A4_WIDTH, A4_HEIGHT]);
      const scaleFrente = Math.min(A4_WIDTH / imgFrente.width, A4_HEIGHT / imgFrente.height);
      const widthFrente = imgFrente.width * scaleFrente; const heightFrente = imgFrente.height * scaleFrente;
      const xFrenteOffset = (A4_WIDTH - widthFrente) / 2; const yFrenteOffset = (A4_HEIGHT - heightFrente) / 2;
      pageFrente.drawImage(imgFrente, { x: xFrenteOffset, y: yFrenteOffset, width: widthFrente, height: heightFrente });
      const pageVerso = pdfFinal.addPage([A4_WIDTH, A4_HEIGHT]);
      const scaleVerso = Math.min(A4_WIDTH / imgVerso.width, A4_HEIGHT / imgVerso.height);
      const widthVerso = imgVerso.width * scaleVerso; const heightVerso = imgVerso.height * scaleVerso;
      const xVersoOffset = (A4_WIDTH - widthVerso) / 2; const yVersoOffset = (A4_HEIGHT - heightVerso) / 2;
      pageVerso.drawImage(imgVerso, { x: xVersoOffset, y: yVersoOffset, width: widthVerso, height: heightVerso });
      const font = await pdfFinal.embedFont(StandardFonts.Helvetica);
      const desenhar = (texto, baseX, baseY, size = 14) => { if(!texto || texto === 'SEM INFORMAÇÃO') return; const pdfLibY = imgFrente.height - baseY; const finalX = xFrenteOffset + (baseX * scaleFrente); const finalY = yFrenteOffset + (pdfLibY * scaleFrente); pageFrente.drawText(String(texto).toUpperCase(), { x: finalX, y: finalY, size: size, font, color: rgb(0, 0, 0) }); };
      const desenharCpfCnpj = (texto, baseX, baseY, size = 14) => { if (!texto) return; desenhar(texto, baseX, baseY, size); };
      let marca = dados['MARCA'] || ''; let modelo = dados['MODELO'] || '';
      if (!marca && !modelo && dados['MARCA/MODELO']) { const partes = dados['MARCA/MODELO'].split('/'); marca = partes[0].trim(); modelo = partes[1] ? partes[1].trim() : ''; }
      desenhar(dados['RENAVAM'], 185, 155); desenhar(exercicio, 528, 152); desenhar(dados['NOME'], 130, 204);
      desenharCpfCnpj(dados['CPF/CNPJ'], 210, 314); desenhar(dados['PLACA'], 458, 314); desenhar(dados['PLACA'], 155, 363); 
      desenhar(dados['CHASSI'], 330, 363); desenhar(dados['ESPECIE'] + ' ' + (dados['TIPO DE VEICULO'] || ''), 132, 407); desenhar(dados['COMBUSTIVEL'], 442, 407); 
      desenhar(`${marca} ${modelo}`, 132, 458); desenhar(dados['ANO - FABRICAÇÃO'], 445, 458); desenhar(dados['ANO - MODELO'], 527, 458);    
      desenhar(`${dados['POTENCIA'] || ''} cv/${dados['CILINDRADAS'] || ''}`, 138, 500); desenhar('PARTICULAR', 305, 500, 12); desenhar(dados['COR'], 475, 500); 
      const textoLocal = `${dados['MUNICIPIO'] || ''} / ${dados['ESTADO'] || ''}`;
      desenhar(textoLocal, 95, 780); desenhar(dataEmissao, 470, 780); 
      desenhar(exercicio, 935, 361); desenhar(dataEmissao, 1008, 361); desenharCpfCnpj(dados['CPF/CNPJ'], 752, 409); desenhar(dados['PLACA'], 1004, 409); desenhar(dados['RENAVAM'], 647, 455); desenhar(dados['MARCA/MODELO'], 825, 455); desenhar(dados['ANO - FABRICAÇÃO'], 647, 506); desenhar(dados['CHASSI'], 855, 502);
      const pdfBytesFinal = await pdfFinal.save(); return new Blob([pdfBytesFinal], { type: 'application/pdf' });
    } catch (error) { console.error(error); alert("Erro ao gerar PDF CRLV Verde: " + error.message); return null; }
  }

  async function gerarPdfDpvat(dados, exercicio, dataEmissao, catTarif) {
    try {
      const { PDFDocument, StandardFonts, rgb } = PDFLib;
      const response = await fetch('/dpvat.png');
      if (!response.ok) throw new Error('Imagem do DPVAT não encontrada.');
      const imgBytes = await response.arrayBuffer(); const pdfFinal = await PDFDocument.create(); const img = await pdfFinal.embedPng(imgBytes);
      const A4_WIDTH = 841.89; const A4_HEIGHT = 595.28; const page = pdfFinal.addPage([A4_WIDTH, A4_HEIGHT]);
      const scale = Math.min(A4_WIDTH / img.width, A4_HEIGHT / img.height); const width = img.width * scale; const height = img.height * scale;
      const xOffset = (A4_WIDTH - width) / 2; const yOffset = (A4_HEIGHT - height) / 2;
      page.drawImage(img, { x: xOffset, y: yOffset, width: width, height: height });
      const font = await pdfFinal.embedFont(StandardFonts.HelveticaBold);
      const desenhar = (texto, baseX, baseY, size = 12) => { if(!texto || texto === 'SEM INFORMAÇÃO') return; const pdfLibY = img.height - baseY; const finalX = xOffset + (baseX * scale); const finalY = yOffset + (pdfLibY * scale); page.drawText(String(texto).toUpperCase(), { x: finalX, y: finalY, size: size, font, color: rgb(0, 0, 0) }); };
      desenhar(exercicio, 2200, 520); desenhar(dataEmissao, 2500, 520); desenhar(dados['CPF/CNPJ'], 2000, 560); desenhar(dados['PLACA'], 2500, 560); desenhar(dados['RENAVAM'], 2000, 620); desenhar(dados['MARCA/MODELO'], 2300, 620); desenhar(dados['ANO - FABRICAÇÃO'], 1950, 680); desenhar(catTarif || '01', 2100, 680); desenhar(dados['CHASSI'], 2300, 680);          
      const pdfBytesFinal = await pdfFinal.save(); return new Blob([pdfBytesFinal], { type: 'application/pdf' });
    } catch (error) { console.error(error); alert("Erro ao gerar PDF DPVAT: " + error.message); return null; }
  }

  async function gerarPdfDut(dados, exercicio, dataEmissao) {
    try {
      const { PDFDocument, StandardFonts, rgb } = PDFLib;
      const response = await fetch('/dut-verde.png');
      if (!response.ok) throw new Error('Imagem do DUT não encontrada na pasta public.');
      const imgBytes = await response.arrayBuffer(); const pdfFinal = await PDFDocument.create(); const img = await pdfFinal.embedPng(imgBytes);
      const A4_WIDTH = 841.89; const A4_HEIGHT = 595.28; const page = pdfFinal.addPage([A4_WIDTH, A4_HEIGHT]);
      const scale = Math.min(A4_WIDTH / img.width, A4_HEIGHT / img.height); const width = img.width * scale; const height = img.height * scale;
      const xOffset = (A4_WIDTH - width) / 2; const yOffset = (A4_HEIGHT - height) / 2;
      page.drawImage(img, { x: xOffset, y: yOffset, width: width, height: height });
      
      const font = await pdfFinal.embedFont(StandardFonts.Helvetica);
      
      const desenhar = (texto, baseX, baseY, size = 14) => { 
        if(!texto || texto === 'SEM INFORMAÇÃO') return; 
        const pdfLibY = img.height - baseY; 
        const finalX = xOffset + (baseX * scale); 
        const finalY = yOffset + (pdfLibY * scale); 
        page.drawText(String(texto).toUpperCase(), { x: finalX, y: finalY, size: size, font, color: rgb(0, 0, 0) }); 
      };

      const desenharCpfCnpj = (texto, baseX, baseY, size = 14) => { 
        if (!texto) return; 
        desenhar(texto, baseX, baseY, size); 
      };

      // Função para quebrar linha no texto longo (Endereço)
      const desenharQuebrado = (texto, baseX, baseY, maxWidth, size = 14) => {
        if (!texto) return baseY;
        const palavras = String(texto).toUpperCase().split(' ');
        let linha = '';
        let yAtual = baseY;

        palavras.forEach((palavra, index) => {
          const teste = linha ? `${linha} ${palavra}` : palavra;
          const larguraTeste = font.widthOfTextAtSize(teste, size) / scale;

          if (larguraTeste > maxWidth && index > 0) {
            desenhar(linha, baseX, yAtual, size);
            linha = palavra;
            yAtual += 18; // <-- ALTERAÇÃO: de 25 para 18
          } else {
            linha = teste;
          }
        });
        if (linha) desenhar(linha, baseX, yAtual, size);
        return yAtual;
      };
      
      const localEmplacamento = dados['LOCAL'] || dados['LOCAL DE EMPLACAMENTO'] || dados['MUNICIPIO'] || '';

      desenhar(dados['RENAVAM'], 250, 207); 
      desenharQuebrado(dados['NOME'], 130, 255, 350); 
      desenharQuebrado(dados['ENDERECO'], 130, 285, 350); 
      desenharCpfCnpj(dados['CPF/CNPJ'], 215, 370); 
      desenhar(dados['PLACA'], 478, 370); 
      desenhar(dados['CHASSI'], 328, 462); 
      desenhar(dados['ESPECIE'], 198, 510); 
      desenhar(dados['COMBUSTIVEL'], 485, 510); 
      desenhar(dados['MARCA/MODELO'], 110, 555); 
      
      // ALTERAÇÃO: Anos separados
      desenhar(dados['ANO - FABRICAÇÃO'], 478, 555); 
      desenhar(dados['ANO - MODELO'], 533, 555); 
      
      desenhar(dados['CAP/POT/CIL'], 115, 603); 
      
      // ALTERAÇÃO: Categoria no tamanho 12
      desenhar(dados['CATEGORIA'], 310, 603, 12); 
      
      desenhar(dados['COR'], 483, 603); 
      
      desenhar(`${localEmplacamento}`, 350, 765); 
      desenhar(`${dataEmissao}`, 500, 765);       

      const pdfBytesFinal = await pdfFinal.save(); return new Blob([pdfBytesFinal], { type: 'application/pdf' });
    } catch (error) { console.error(error); alert("Erro ao gerar PDF DUT: " + error.message); return null; }
  }

  async function gerarPdfAtpve(dadosVendedor, dadosComprador) {
    try {
      const { PDFDocument, StandardFonts, rgb } = PDFLib;
      const response = await fetch('/atpve-template.pdf'); if (!response.ok) throw new Error('PDF do ATPV-e não encontrado.');
      const pdfBytes = await response.arrayBuffer(); const pdfDoc = await PDFDocument.load(pdfBytes); const page = pdfDoc.getPages()[0];
      const font = await pdfDoc.embedFont(StandardFonts.CourierBold); const sigFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const desenhar = (texto, x, y, size = 10, customFont = font) => { if(!texto || texto === 'SEM INFORMAÇÃO') return; page.drawText(String(texto), { x, y, size, font: customFont, color: rgb(0, 0, 0) }); };
      const numeroCrv = gerarNumeroCrv(); const numeroAtpve = gerarNumeroAleatorio(); const codigoSegurancaCrv = gerarNumeroAleatorio(); const dataEmissao = new Date().toLocaleDateString('pt-BR');
      desenhar(dadosVendedor['RENAVAM'], 8, 731); desenhar(dadosVendedor['PLACA'], 8, 692); desenhar(dadosVendedor['ANO - FABRICAÇÃO'] || dadosVendedor['ANO FAB'], 8, 654); desenhar(dadosVendedor['ANO - MODELO'] || dadosVendedor['ANO MOD'], 80, 655); desenhar(dadosVendedor['MARCA/MODELO'], 8, 615); desenhar(dadosVendedor['COR'] || dadosVendedor['COR PREDOMINANTE'], 8, 542); desenhar(dadosVendedor['CHASSI'], 135, 542); desenhar(dadosVendedor['NOME'], 317, 751); desenhar(dadosVendedor['CPF/CNPJ'] || dadosVendedor['CPF'], 317, 710); desenhar(dadosVendedor['E-MAIL'] || dadosVendedor['EMAIL'] || '', 442, 710); desenhar(dadosVendedor['MUNICIPIO'], 317, 674); desenhar(dadosVendedor['ESTADO'], 549, 675);
      desenhar(dadosComprador.nome, 8, 369); desenhar(dadosComprador.cpf, 7, 338); desenhar(dadosComprador.email, 128, 338); desenhar(dadosComprador.cidade, 8, 299); desenhar(dadosComprador.uf, 234, 299); const enderecoCompleto = `${dadosComprador.endereco}, ${dadosComprador.bairro}`.trim(); desenhar(enderecoCompleto, 8, 264); desenhar(dadosComprador.quilometragem, 8, 433); desenhar(dadosComprador.valor, 406, 630); desenhar(numeroCrv, 8, 506); desenhar(codigoSegurancaCrv, 135, 506); desenhar(numeroAtpve, 8, 469); desenhar(dataEmissao, 135, 469);
      const params = new URLSearchParams({ tipo: 'atpve', placa: dadosVendedor['PLACA'] || '', renavam: dadosVendedor['RENAVAM'] || '', marcaModelo: dadosVendedor['MARCA/MODELO'] || '', chassi: dadosVendedor['CHASSI'] || '', vendedorNome: dadosVendedor['NOME'] || '', vendedorCpf: dadosVendedor['CPF/CNPJ'] || dadosVendedor['CPF'] || '', vendedorEmail: dadosVendedor['E-MAIL'] || dadosVendedor['EMAIL'] || '', compradorNome: dadosComprador.nome || '', compradorCpf: dadosComprador.cpf || '', compradorEmail: dadosComprador.email || '', compradorEndereco: `${dadosComprador.endereco}, ${dadosComprador.bairro}`.trim(), valor: dadosComprador.valor || '', dataEmissao: dataEmissao, numeroAtpve: numeroAtpve, hodometro: dadosComprador.quilometragem || '' });
      const urlDetalhes = `${window.location.origin}/detalhes.html?${params.toString()}`;
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(urlDetalhes)}`;
      const qrImageBytes = await fetch(qrApiUrl).then(res => res.arrayBuffer()); const qrImage = await pdfDoc.embedPng(qrImageBytes);
      page.drawRectangle({ x: 168, y: 650, width: 100, height: 100, color: rgb(1, 1, 1) }); page.drawImage(qrImage, { x: 168, y: 650, width: 100, height: 100 });
      if (dadosComprador.assinaturaGov) {
        try { const govLogoBytes = await fetch('/gov-logo.png').then(res => res.arrayBuffer()); const govLogoImage = await pdfDoc.embedPng(govLogoBytes); page.drawImage(govLogoImage, { x: 330, y: 110, width: 45, height: 18 }); } catch (e) { console.log("Logo gov não encontrada."); }
        const textX = 385; desenhar("Documento assinado digitalmente", textX, 125, 8, sigFont); desenhar(dadosComprador.nome, textX, 115, 8, sigFont); desenhar(`Data: ${new Date().toLocaleString('pt-BR')}`, textX, 105, 8, sigFont); desenhar("Verifique em https://validar.iti.gov.br", textX, 95, 8, sigFont);
      }
      const pdfBytesFinal = await pdfDoc.save(); return new Blob([pdfBytesFinal], { type: 'application/pdf' });
    } catch (error) { console.error(error); alert("Erro ao gerar PDF do ATPV-e: " + error.message); return null; }
  }

  const HISTORY_KEY = 'b3ll4s_history';
  function getHistory() { try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { return []; } }
  function saveToHistory(dados, moduleType) {
    const history = getHistory();
    history.unshift({ id: Date.now(), tipo: moduleType, nome: dados.nome || dados['NOME'] || 'Sem nome', placa: dados.placa || dados['PLACA'] || 'Sem placa', dataHora: new Date().toISOString() });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); renderHistoryUI();
  }
  function renderHistoryUI() {
    const history = getHistory(); const now = new Date().getTime(); const ms24h = 24 * 60 * 60 * 1000;
    const total = history.length; const crlvs = history.filter(h => h.tipo === 'crlv' || h.tipo === 'crlv-verde').length;
    const cnhs = history.filter(h => h.tipo === 'cnh-nova' || h.tipo === 'cnh-antiga').length;
    const last24h = history.filter(h => now - new Date(h.dataHora).getTime() <= ms24h).length;
    if(document.getElementById('stat-crlvs')) document.getElementById('stat-crlvs').innerText = crlvs;
    if(document.getElementById('stat-cnh')) document.getElementById('stat-cnh').innerText = cnhs;
    if(document.getElementById('stat-24h')) document.getElementById('stat-24h').innerText = last24h;
    if(document.getElementById('stat-total')) document.getElementById('stat-total').innerText = total;
    const listEl = document.getElementById('history-list');
    if (listEl) {
      if (history.length === 0) listEl.innerHTML = '<p class="history-empty">As fichas geradas aparecerão aqui.</p>';
      else listEl.innerHTML = history.slice(0, 3).map(item => `<div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding: 8px 0; font-size: 12px;"><div style="color: #fff; font-weight: bold;">${escapeHtml(item.nome)}</div><div style="color: #aaa; display: flex; justify-content: space-between;"><span>${escapeHtml(item.placa)}</span><span>${new Date(item.dataHora).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</span></div></div>`).join('');
    }
    const fullListEl = document.getElementById('full-history-list');
    if (fullListEl) {
      if (history.length === 0) fullListEl.innerHTML = '<p style="padding: 20px; text-align: center; color: #aaa;">Nenhum histórico encontrado.</p>';
      else fullListEl.innerHTML = history.map(item => `<div style="border-bottom: 1px solid #333; padding: 12px 0; display: flex; justify-content: space-between; align-items: center;"><div><strong style="display:block; color:#fff; font-size: 14px;">${escapeHtml(item.nome)}</strong><span style="color: #aaa; font-size: 12px;">${escapeHtml(item.placa)} • ${item.tipo.toUpperCase()}</span></div><span style="color: #666; font-size: 11px;">${new Date(item.dataHora).toLocaleString('pt-BR')}</span></div>`).join('');
    }
  }

  const btnHistoryOpen = document.getElementById('history-open'); const btnHistoryClose = document.getElementById('history-close'); const dialogHistory = document.getElementById('history-dialog');
  if (btnHistoryOpen && dialogHistory) btnHistoryOpen.addEventListener('click', () => dialogHistory.showModal());
  if (btnHistoryClose && dialogHistory) btnHistoryClose.addEventListener('click', () => dialogHistory.close());
  const btnDeleteOpen = document.getElementById('history-delete-open'); const btnDeletePanel = document.getElementById('history-delete-panel'); const btnDeleteCancel = document.getElementById('history-delete-cancel'); const btnDeleteConfirm = document.getElementById('history-delete-confirm');
  if (btnDeleteOpen && btnDeletePanel) {
    if (getHistory().length > 0) btnDeleteOpen.hidden = false;
    btnDeleteOpen.addEventListener('click', () => { btnDeletePanel.hidden = false; btnDeleteOpen.hidden = true; });
    btnDeleteCancel.addEventListener('click', () => { btnDeletePanel.hidden = true; btnDeleteOpen.hidden = false; });
    btnDeleteConfirm.addEventListener('click', () => { localStorage.removeItem(HISTORY_KEY); renderHistoryUI(); btnDeletePanel.hidden = true; btnDeleteOpen.hidden = true; dialogHistory.close(); });
  }
  renderHistoryUI();

  const form = document.querySelector('#generator-form'); const message = document.querySelector('#form-message'); const dateInput = document.querySelector('#issue-date'); const exerciseInput = document.querySelector('#exercise');
  if (form) {
    const now = new Date(); exerciseInput.value = now.getFullYear().toString(); dateInput.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); 
    form.addEventListener('submit', async (event) => {
      event.preventDefault(); message.textContent = 'Gerando PDF...';
      const consultaTexto = document.querySelector('#consultation').value; const exercicio = exerciseInput.value.trim();
      const dataEmissao = new Date(`${dateInput.value}T12:00:00`).toLocaleDateString('pt-BR');
      const lotacaoManual = document.querySelector('#lotacao') ? document.querySelector('#lotacao').value.trim() : '';
      const crvManual = document.querySelector('#numero-crv-manual') ? document.querySelector('#numero-crv-manual').value.trim() : '';
      const motorManual = document.querySelector('#motor-manual') ? document.querySelector('#motor-manual').value.trim() : '';
      const carroceriaManual = document.querySelector('#carroceria-manual') ? document.querySelector('#carroceria-manual').value.trim() : '';
      if (!consultaTexto.trim()) { message.textContent = 'Cole a consulta.'; return; }
      const dados = extrairDadosConsulta(consultaTexto);
      if (lotacaoManual) dados['LOTAÇÃO'] = lotacaoManual; if (crvManual) dados['NUMERO_CRV_MANUAL'] = crvManual; if (motorManual) dados['MOTOR'] = motorManual.toUpperCase(); if (carroceriaManual) dados['CARROCERIA'] = carroceriaManual.toUpperCase();
      const pdfBlob = await gerarPdfCrlv(dados, exercicio, dataEmissao);
      if (pdfBlob) { const url = URL.createObjectURL(pdfBlob); window.open(url, '_blank'); message.textContent = 'Documento gerado!'; setTimeout(() => URL.revokeObjectURL(url), 120000); saveToHistory(dados, currentModule); }
    });
  }

  const crlvVerdeForm = document.querySelector('#crlv-verde-form');
  if (crlvVerdeForm) {
    crlvVerdeForm.addEventListener('submit', async (event) => {
      event.preventDefault(); const messageEl = document.querySelector('#crlv-verde-message'); messageEl.textContent = 'Gerando CRLV Verde...';
      const consultaTexto = document.querySelector('#consultation-verde').value; const exercicio = document.querySelector('#exercise-verde').value.trim();
      const dataEmissao = new Date(`${document.querySelector('#issue-date-verde').value}T12:00:00`).toLocaleDateString('pt-BR');
      const lotacaoManual = document.querySelector('#lotacao-verde').value.trim(); const crvManual = document.querySelector('#numero-crv-verde').value.trim(); const motorManual = document.querySelector('#motor-verde').value.trim(); const carroceriaManual = document.querySelector('#carroceria-verde').value.trim();
      if (!consultaTexto.trim()) { messageEl.textContent = 'Cole a consulta.'; return; }
      const dados = extrairDadosConsulta(consultaTexto);
      if (lotacaoManual) dados['LOTAÇÃO'] = lotacaoManual; if (crvManual) dados['NUMERO_CRV_MANUAL'] = crvManual; if (motorManual) dados['MOTOR'] = motorManual.toUpperCase(); if (carroceriaManual) dados['CARROCERIA'] = carroceriaManual.toUpperCase();
      const pdfBlob = await gerarPdfCrlvVerde(dados, exercicio, dataEmissao);
      if (pdfBlob) { const url = URL.createObjectURL(pdfBlob); window.open(url, '_blank'); messageEl.textContent = 'CRLV Verde gerado!'; setTimeout(() => URL.revokeObjectURL(url), 120000); saveToHistory(dados, 'crlv-verde'); }
    });
  }

  const dpvatForm = document.querySelector('#dpvat-form');
  if (dpvatForm) {
    dpvatForm.addEventListener('submit', async (event) => {
      event.preventDefault(); const messageEl = document.querySelector('#dpvat-message'); messageEl.textContent = 'Gerando DPVAT...';
      const consultaTexto = document.querySelector('#consultation-dpvat').value; const exercicio = document.querySelector('#exercise-dpvat').value.trim();
      const dataEmissao = new Date(`${document.querySelector('#issue-date-dpvat').value}T12:00:00`).toLocaleDateString('pt-BR'); const catTarif = document.querySelector('#cat-tarif-dpvat').value.trim();
      if (!consultaTexto.trim()) { messageEl.textContent = 'Cole a consulta.'; return; }
      const dados = extrairDadosConsulta(consultaTexto); const pdfBlob = await gerarPdfDpvat(dados, exercicio, dataEmissao, catTarif);
      if (pdfBlob) { const url = URL.createObjectURL(pdfBlob); window.open(url, '_blank'); messageEl.textContent = 'DPVAT gerado!'; setTimeout(() => URL.revokeObjectURL(url), 120000); saveToHistory(dados, 'dpvat'); }
    });
  }

  const dutForm = document.querySelector('#dut-form');
  if (dutForm) {
    dutForm.addEventListener('submit', async (event) => {
      event.preventDefault(); const messageEl = document.querySelector('#dut-message'); messageEl.textContent = 'Gerando DUT...';
      const exercicio = document.querySelector('#exercise-dut').value.trim();
      const dataEmissao = new Date(`${document.querySelector('#issue-date-dut').value}T12:00:00`).toLocaleDateString('pt-BR');
      
      const dados = {
        RENAVAM: document.querySelector('#dut-renavam').value,
        NOME: document.querySelector('#dut-nome').value,
        ENDERECO: document.querySelector('#dut-endereco').value,
        'CPF/CNPJ': document.querySelector('#dut-cpf').value,
        PLACA: document.querySelector('#dut-placa').value,
        CHASSI: document.querySelector('#dut-chassi').value,
        ESPECIE: document.querySelector('#dut-especie').value,
        COMBUSTIVEL: document.querySelector('#dut-combustivel').value,
        'MARCA/MODELO': document.querySelector('#dut-marca-modelo').value,
        'ANO - FABRICAÇÃO': document.querySelector('#dut-ano-fab').value,
        'ANO - MODELO': document.querySelector('#dut-ano-mod').value,
        'CAP/POT/CIL': document.querySelector('#dut-cap-pot-cil').value,
        CATEGORIA: document.querySelector('#dut-categoria').value,
        COR: document.querySelector('#dut-cor').value,
        LOCAL: document.querySelector('#dut-local').value // <-- Envia o valor do LOCAL
      };

      const pdfBlob = await gerarPdfDut(dados, exercicio, dataEmissao);
      if (pdfBlob) { const url = URL.createObjectURL(pdfBlob); window.open(url, '_blank'); messageEl.textContent = 'DUT gerado!'; setTimeout(() => URL.revokeObjectURL(url), 120000); saveToHistory(dados, 'dut'); }
    });
  }

  const atpveForm = document.querySelector('#atpve-form');
  if (atpveForm) atpveForm.addEventListener('submit', async (event) => {
    event.preventDefault(); const messageEl = document.querySelector('#atpve-message'); messageEl.textContent = 'Gerando ATPV-e...';
    const sellerConsultation = document.querySelector('#seller-consultation').value.trim(); const dadosVendedor = extrairDadosConsulta(sellerConsultation);
    const emailVendedorForm = document.querySelector('#seller-email-form').value.trim(); if (!dadosVendedor['E-MAIL'] && !dadosVendedor['EMAIL'] && emailVendedorForm) dadosVendedor['E-MAIL'] = emailVendedorForm;
    const isBlank = document.querySelector('#gerar-atpve-branco').checked;
    let dadosComprador = { nome: document.querySelector('#buyer-name').value, cpf: document.querySelector('#buyer-cpf').value, email: document.querySelector('#buyer-email').value, cidade: document.querySelector('#buyer-city-state').value, uf: document.querySelector('#buyer-state').value, endereco: document.querySelector('#buyer-street-number').value, bairro: document.querySelector('#buyer-district').value, quilometragem: document.querySelector('#vehicle-mileage').value, valor: document.querySelector('#vehicle-value').value, assinaturaGov: document.querySelector('#seller-gov-signature').checked };
    if (!isBlank) {
      if (!sellerConsultation || !dadosComprador.nome) { messageEl.textContent = 'Preencha a consulta e os dados do comprador.'; return; }
      if (dadosComprador.cpf.length !== 11) { alert("Atenção: O CPF do comprador deve ter exatamente 11 dígitos."); messageEl.textContent = 'CPF inválido. Digite os 11 números.'; return; }
    }
    const pdfBlob = await gerarPdfAtpve(dadosVendedor, dadosComprador);
    if (pdfBlob) { const url = URL.createObjectURL(pdfBlob); window.open(url, '_blank'); messageEl.textContent = 'ATPV-e gerado!'; setTimeout(() => URL.revokeObjectURL(url), 120000); saveToHistory({ nome: dadosComprador.nome || dadosVendedor['NOME'], placa: dadosVendedor['PLACA'] }, 'atpve'); }
  });
})();
