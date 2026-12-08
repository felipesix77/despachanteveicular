(() => {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function gerarNumeroAleatorio() {
    let numero = '';
    for (let i = 0; i < 11; i++) numero += Math.floor(Math.random() * 10);
    return numero;
  }

  function gerarNumeroCrv() {
    let numero = '';
    for (let i = 0; i < 11; i++) numero += Math.floor(Math.random() * 10);
    return numero;
  }

  // --- LÓGICA DOS MÓDULOS (MENU LATERAL) ---
  const modules = {
    crlv: 'Emitir CRLV',
    'crlv-verde': 'Emitir CRLV (VERDE)',
    dut: 'Emitir Recibo (DUT)',
    atpve: 'Emitir ATPV-e',
    'cnh-nova': 'Emitir CNH (NOVA)',
    'cnh-antiga': 'Emitir CNH (ANTIGA)',
    'crv-cdt': 'Emitir CRV CDT'
  };
  
  const requestedModule = new URLSearchParams(window.location.search).get('mod') || 'crlv';
  const currentModule = Object.prototype.hasOwnProperty.call(modules, requestedModule) ? requestedModule : 'crlv';
  
  document.querySelectorAll('.module-link').forEach(link => {
    if (link.dataset.module === currentModule) link.setAttribute('aria-current', 'page');
    link.addEventListener('click', () => document.body.classList.remove('sidebar-open'));
  });

  // Desenha a tela de acordo com o módulo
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
              <input id="gerar-atpve-branco" type="checkbox">
              <span>Gerar ATPV em branco</span>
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
    inputsComprador.forEach(id => {
      const input = document.getElementById(id);
      if (input) input.addEventListener('input', () => { input.value = input.value.toUpperCase(); });
    });
    
    const cpfInput = document.getElementById('buyer-cpf');
    if (cpfInput) cpfInput.addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11); });
    
    const checkBranco = document.getElementById('gerar-atpve-branco');
    if (checkBranco) {
      checkBranco.addEventListener('change', (e) => {
        const isBlank = e.target.checked;
        const fieldsToToggle = ['buyer-name', 'buyer-cpf', 'buyer-email', 'buyer-city-state', 'buyer-state', 'buyer-street-number', 'buyer-district', 'vehicle-mileage', 'vehicle-value'];
        fieldsToToggle.forEach(id => {
          const input = document.getElementById(id);
          if (input) input.style.opacity = isBlank ? '0.5' : '1'; 
        });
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

    const now = new Date();
    document.querySelector('#exercise-verde').value = now.getFullYear().toString();
    document.querySelector('#issue-date-verde').value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); 
    
    const crvVerdeInput = document.getElementById('numero-crv-verde');
    if (crvVerdeInput) {
      crvVerdeInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11);
      });
    }
  } else if (currentModule === 'dut') {
    document.querySelector('#main-content').innerHTML = `<section class="intro"><h1>Emitir Recibo (DUT)</h1></section><section class="card module-placeholder"><h2>Módulo em preparação</h2><p>Este módulo será configurado em uma etapa própria. O gerador CRLV e CRLV Verde já estão disponíveis.</p><a href="?mod=crlv">← Voltar ao módulo CRLV</a></section>`;
  } else if (currentModule !== 'crlv') {
    document.querySelector('#main-content').innerHTML = `<section class="intro"><h1>${escapeHtml(modules[currentModule])}</h1></section><section class="card module-placeholder"><h2>Módulo em preparação</h2><p>Este módulo será configurado em uma etapa própria. O gerador de demonstração CRLV já está disponível.</p><a href="?mod=crlv">← Voltar ao módulo CRLV</a></section>`;
  }

  // TRAVA DO CRV MANUAL (CRLV NORMAL)
  const crvManualInput = document.getElementById('numero-crv-manual');
  if (crvManualInput) {
    crvManualInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11);
    });
  }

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
      if (chave === 'CPF/CNPJ' || chave === 'NOME') {
        if (!dados[chave]) dados[chave] = valor;
      } else {
        dados[chave] = valor;
      }
    });
    if (!dados['E-MAIL'] && !dados['EMAIL']) {
      const emailMatch = texto.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
      if (emailMatch) dados['E-MAIL'] = emailMatch[0];
    }
    return dados;
  }

  // --- GERADOR DO PDF DO CRLV NORMAL ---
  async function gerarPdfCrlv(dados, exercicio, dataEmissao) {
    try {
      const { PDFDocument, StandardFonts, rgb } = PDFLib;
      const urlTemplate = '/crlv-template.pdf';
      const response = await fetch(urlTemplate);
      if (!response.ok) throw new Error('PDF não encontrado.');
      
      const pdfBytes = await response.arrayBuffer();
      const pdfDoc = await PDFDocument.load(pdfBytes);
      const page = pdfDoc.getPages()[0];
      const font = await pdfDoc.embedFont(StandardFonts.CourierBold);

      const desenhar = (texto, x, y, size = 10) => {
        if(!texto || texto === 'SEM INFORMAÇÃO') return; 
        page.drawText(String(texto), { x, y, size, font, color: rgb(0, 0, 0) });
      };

      let lotacao = dados['LOTAÇÃO'] || dados['LOTACAO'] || '';
      if (!lotacao) {
        const tipoVeiculo = (dados['TIPO DE VEICULO'] || '').toUpperCase();
        if (tipoVeiculo.includes('MOTO')) lotacao = '02P';
        else if (tipoVeiculo.includes('CARRO') || tipoVeiculo.includes('AUTOMOVEL') || tipoVeiculo.includes('CAMIONETA')) lotacao = '05P';
      }

      let marca = dados['MARCA'] || '';
      let modelo = dados['MODELO'] || '';
      if (!marca && !modelo && dados['MARCA/MODELO']) {
        const partes = dados['MARCA/MODELO'].split('/');
        marca = partes[0].trim();
        modelo = partes[1] ? partes[1].trim() : '';
      }
      
      const numeroCrvGerado = (dados['NUMERO_CRV_MANUAL'] && dados['NUMERO_CRV_MANUAL'].trim()) 
        ? dados['NUMERO_CRV_MANUAL'].trim() 
        : gerarNumeroCrv();

      desenhar(dados['RENAVAM'], 31, 733); 
      desenhar(dados['PLACA'], 31, 706);   
      desenhar(exercicio, 104, 706);       
      desenhar(dados['ANO - FABRICAÇÃO'], 33, 681); 
      desenhar(dados['ANO - MODELO'], 103, 681);    
      
      page.drawRectangle({ x: 31, y: 638, width: 120, height: 18, color: rgb(1, 1, 1) });
      desenhar(numeroCrvGerado, 31, 657); 
      desenhar(gerarNumeroAleatorio(), 30, 578); 

      const marcaModeloJunto = `${marca} ${modelo}`.trim();
      desenhar(marcaModeloJunto, 32, 543);    
      desenhar(dados['ESPECIE'] + ' ' + (dados['TIPO DE VEICULO'] || ''), 31, 508); 
      desenhar(dados['PLACA'], 31, 475); 
      desenhar(dados['CHASSI'], 135, 475);      
      desenhar(dados['COR'], 32, 438);          
      desenhar(dados['COMBUSTIVEL'], 103, 438); 
      desenhar('PARTICULAR', 318, 757); 
      desenhar('.', 520, 747); 
      desenhar(`${dados['POTENCIA'] || ''} / ${dados['CILINDRADAS'] || ''}`, 318, 720);
      
      desenhar(dados['MOTOR'], 316, 695);  
      desenhar(lotacao, 540, 697); 
      desenhar(dados['CARROCERIA'] || 'NÃO APLICAVEL', 315, 670);  
      
      desenhar(dados['NOME'], 315, 645);        
      desenhar(dados['CPF/CNPJ'], 464, 613);    
      desenhar(dados['MUNICIPIO'] + ' ' + (dados['ESTADO'] || ''), 315, 579); 
      desenhar(dataEmissao, 511, 580);          
      desenhar('SEM OBSERVAÇÕES', 31, 398); 

      const params = new URLSearchParams({
        nome: dados['NOME'] || '', placa: dados['PLACA'] || '', renavam: dados['RENAVAM'] || '', marcaModelo: marcaModeloJunto, chassi: dados['CHASSI'] || '', cor: dados['COR'] || '', categoria: 'PARTICULAR', tipo: dados['TIPO DE VEICULO'] || '', ano: `${dados['ANO - FABRICAÇÃO'] || ''}/${dados['ANO - MODELO'] || ''}`, combustivel: dados['COMBUSTIVEL'] || '', cilindradas: dados['CILINDRADAS'] || '', potencia: dados['POTENCIA'] || '', lotacao: lotacao, motor: dados['MOTOR'] || '', local: `${dados['MUNICIPIO'] || ''} ${dados['ESTADO'] || ''}`, cpf: dados['CPF/CNPJ'] || '', crv: numeroCrvGerado, exercicio: exercicio
      });
      const urlDetalhes = `${window.location.origin}/detalhes.html?${params.toString()}`;
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(urlDetalhes)}`;
      const qrImageBytes = await fetch(qrApiUrl).then(res => res.arrayBuffer());
      const qrImage = await pdfDoc.embedPng(qrImageBytes);

      page.drawRectangle({ x: 168, y: 650, width: 100, height: 100, color: rgb(1, 1, 1) });
      page.drawImage(qrImage, { x: 168, y: 650, width: 100, height: 100 });

      const pdfBytesFinal = await pdfDoc.save();
      return new Blob([pdfBytesFinal], { type: 'application/pdf' });
    } catch (error) {
      console.error(error);
      alert("Erro ao gerar PDF ou QR Code: " + error.message);
      return null;
    }
  }

  // --- GERADOR DO PDF DO CRLV VERDE (DUAS PÁGINAS A4 RETRATO) ---
  async function gerarPdfCrlvVerde(dados, exercicio, dataEmissao) {
    try {
      const { PDFDocument, StandardFonts, rgb, degrees } = PDFLib;
      
      const [frenteResponse, versoResponse] = await Promise.all([
        fetch('/crlv-verde-frente.png'),
        fetch('/crlv-verde-verso.png')
      ]);
      
      if (!frente
