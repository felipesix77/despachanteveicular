(() => {
  // Função auxiliar para evitar erros de HTML
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  // Função para gerar um número aleatório de 11 dígitos
  function gerarNumeroAleatorio() {
    let numero = '';
    for (let i = 0; i < 11; i++) {
      numero += Math.floor(Math.random() * 10);
    }
    return numero;
  }

  // Função para gerar um número aleatório de 12 dígitos
  function gerarNumeroCrv() {
    let numero = '';
    for (let i = 0; i < 12; i++) {
      numero += Math.floor(Math.random() * 10);
    }
    return numero;
  }

  // --- PARTE 1: EFEITOS VISUAIS ---
  if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const cursorTrail = document.createElement('span');
    cursorTrail.className = 'cursor-trail';
    cursorTrail.setAttribute('aria-hidden', 'true');
    const trailDots = Array.from({ length: 5 }, (_, index) => {
      const dot = document.createElement('i');
      dot.className = `cursor-trail-dot trail-dot-${index + 1}`;
      cursorTrail.append(dot);
      return { element: dot, x: 0, y: 0 };
    });
    document.body.append(cursorTrail);
    let pointerX = 0; let pointerY = 0; let trailFrame = 0;
    const animateCursorTrail = () => {
      let isMoving = false;
      trailDots.forEach((dot, index) => {
        const target = index === 0 ? { x: pointerX, y: pointerY } : trailDots[index - 1];
        const easing = index === 0 ? 0.58 : 0.32;
        dot.x += (target.x - dot.x) * easing; dot.y += (target.y - dot.y) * easing;
        dot.element.style.transform = `translate3d(${dot.x}px,${dot.y}px,0) translate(-50%,-50%)`;
        if (Math.abs(target.x - dot.x) > 0.35 || Math.abs(target.y - dot.y) > 0.35) isMoving = true;
      });
      trailFrame = isMoving ? window.requestAnimationFrame(animateCursorTrail) : 0;
    };
    window.addEventListener('pointermove', event => {
      pointerX = event.clientX; pointerY = event.clientY;
      cursorTrail.classList.add('is-visible');
      if (!trailFrame) trailFrame = window.requestAnimationFrame(animateCursorTrail);
    }, { passive: true });
    document.addEventListener('pointerover', event => {
      if (event.target instanceof Element && event.target.closest('button,a,input,textarea,label,select')) cursorTrail.classList.add('is-interactive');
    });
    document.addEventListener('pointerout', event => {
      if (event.target instanceof Element && event.target.closest('button,a,input,textarea,label,select')) cursorTrail.classList.remove('is-interactive');
    });
    document.addEventListener('pointerleave', () => cursorTrail.classList.remove('is-visible'));
  }

  // --- PARTE 2: LÓGICA DOS MÓDULOS (MENU LATERAL) ---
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
          <div class="card-heading"><div><h2>Dados do comprador</h2></div></div>
          <div class="atpve-fields">
            <div class="field"><label for="buyer-name">Nome</label><input id="buyer-name" autocomplete="off" required></div>
            <div class="field"><label for="buyer-cpf">CPF</label><input id="buyer-cpf" autocomplete="off" inputmode="numeric" required></div>
            <div class="field"><label for="buyer-email">E-mail</label><input id="buyer-email" type="email" autocomplete="off"></div>
            
            <div class="field"><label for="seller-email-form">E-mail do Vendedor</label><input id="seller-email-form" type="email" autocomplete="off"></div>
            
            <div class="field"><label for="buyer-city-state">Cidade</label><input id="buyer-city-state" autocomplete="off" required></div>
            <div class="field"><label for="buyer-state">UF</label><input id="buyer-state" autocomplete="off" maxlength="2" required></div>
            <div class="field"><label for="buyer-street-number">Rua/Número</label><input id="buyer-street-number" autocomplete="off" required></div>
            <div class="field"><label for="buyer-district">Bairro</label><input id="buyer-district" autocomplete="off" required></div>
            <div class="field"><label for="vehicle-mileage">Quilometragem</label><input id="vehicle-mileage" autocomplete="off" inputmode="numeric"></div>
            <div class="field"><label for="vehicle-value">Valor do veículo</label><input id="vehicle-value" autocomplete="off" inputmode="decimal"></div>
            <label class="atpve-check"><input id="seller-gov-signature" type="checkbox"><span>Assinatura do vendedor GOV</span></label>
          </div>
        </section>
        <div class="form-actions"><span id="atpve-message" role="status"></span><button class="primary-button" type="submit">Gerar Documento</button></div>
      </form>`;

    // --- FORÇAR MAIÚSCULO E RESTRINGIR CPF ---
    const inputsComprador = ['buyer-name', 'buyer-email', 'buyer-city-state', 'buyer-state', 'buyer-street-number', 'buyer-district'];
    inputsComprador.forEach(id => {
      const input = document.getElementById(id);
      if (input) {
        input.addEventListener('input', () => {
          input.value = input.value.toUpperCase();
        });
      }
    });

    // Regra específica para o CPF (Apenas números, máximo 11)
    const cpfInput = document.getElementById('buyer-cpf');
    if (cpfInput) {
      cpfInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11);
      });
    }

  } else if (currentModule !== 'crlv') {
    document.querySelector('#main-content').innerHTML = `<section class="intro"><h1>${escapeHtml(modules[currentModule])}</h1></section><section class="card module-placeholder"><h2>Módulo em preparação</h2><p>Este módulo será configurado em uma etapa própria. O gerador de demonstração CRLV já está disponível.</p><a href="?mod=crlv">← Voltar ao módulo CRLV</a></section>`;
  }

  // --- PARTE 3: FUNÇÃO PARA LER A SUA CONSULTA ---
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
      if (emailMatch) {
        dados['E-MAIL'] = emailMatch[0];
      }
    }

    return dados;
  }

  // --- PARTE 4: GERADOR DO PDF DO CRLV (DESTRAVADO) ---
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
        if (tipoVeiculo.includes('MOTO')) {
          lotacao = '02P';
        } else if (tipoVeiculo.includes('CARRO') || tipoVeiculo.includes('AUTOMOVEL') || tipoVeiculo.includes('CAMIONETA')) {
          lotacao = '05P';
        }
      }

      let marca = dados['MARCA'] || '';
      let modelo = dados['MODELO'] || '';

      if (!marca && !modelo && dados['MARCA/MODELO']) {
        const partes = dados['MARCA/MODELO'].split('/');
        marca = partes[0].trim();
        modelo = partes[1] ? partes[1].trim() : '';
      }
      
      const numeroCrvGerado = gerarNumeroCrv();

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
        nome: dados['NOME'] || '', placa: dados['PLACA'] || '', renavam: dados['RENAVAM'] || '',
        marcaModelo: marcaModeloJunto, chassi: dados['CHASSI'] || '', cor: dados['COR'] || '',
        categoria: 'PARTICULAR', tipo: dados['TIPO DE VEICULO'] || '', ano: `${dados['ANO - FABRICAÇÃO'] || ''}/${dados['ANO - MODELO'] || ''}`,
        combustivel: dados['COMBUSTIVEL'] || '', cilindradas: dados['CILINDRADAS'] || '', potencia: dados['POTENCIA'] || '',
        lotacao: lotacao, motor: dados['MOTOR'] || '', local: `${dados['MUNICIPIO'] || ''} ${dados['ESTADO'] || ''}`,
        cpf: dados['CPF/CNPJ'] || '', crv: numeroCrvGerado, exercicio: exercicio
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

  // --- PARTE 5: GERADOR DO PDF DO ATPV-e ---
  async function gerarPdfAtpve(dadosVendedor, dadosComprador) {
    try {
      const { PDFDocument, StandardFonts, rgb } = PDFLib;
      const urlTemplate = '/atpve-template.pdf';
      const response = await fetch(urlTemplate);
      if (!response.ok) throw new Error('PDF do ATPV-e não encontrado.');
      
      const pdfBytes = await response.arrayBuffer();
      const pdfDoc = await PDFDocument.load(pdfBytes);
      const page = pdfDoc.getPages()[0];
      
      const font = await pdfDoc.embedFont(StandardFonts.CourierBold);
      const sigFont = await pdfDoc.embedFont(StandardFonts.Helvetica);

      const desenhar = (texto, x, y, size = 10, customFont = font) => {
        if(!texto || texto === 'SEM INFORMAÇÃO') return; 
        page.drawText(String(texto), { x, y, size, font: customFont, color: rgb(0, 0, 0) });
      };

      const numeroCrv = gerarNumeroCrv();
      const numeroAtpve = gerarNumeroAleatorio();
      const codigoSegurancaCrv = gerarNumeroAleatorio();
      const dataEmissao = new Date().toLocaleDateString('pt-BR');

      desenhar(dadosVendedor['RENAVAM'], 8, 731);
      desenhar(dadosVendedor['PLACA'], 8, 692);
      desenhar(dadosVendedor['ANO - FABRICAÇÃO'], 8, 654);
      desenhar(dadosVendedor['ANO - MODELO'], 80, 655);
      desenhar(dadosVendedor['MARCA/MODELO'], 8, 615);
      desenhar(dadosVendedor['COR'], 8, 542);
      desenhar(dadosVendedor['CHASSI'], 135, 542);

      desenhar(dadosVendedor['NOME'], 317, 751);
      desenhar(dadosVendedor['CPF/CNPJ'], 317, 710);
      desenhar(dadosVendedor['E-MAIL'] || dadosVendedor['EMAIL'] || '', 442, 710); 
      desenhar(dadosVendedor['MUNICIPIO'], 317, 674);
      desenhar(dadosVendedor['ESTADO'], 549, 675);

      desenhar(dadosComprador.nome, 8, 369);
      desenhar(dadosComprador.cpf, 7, 338);
      desenhar(dadosComprador.email, 128, 338); 
      desenhar(dadosComprador.cidade, 8, 299); 
      desenhar(dadosComprador.uf, 234, 299); 
      const enderecoCompleto = `${dadosComprador.endereco}, ${dadosComprador.bairro}`.trim();
      desenhar(enderecoCompleto, 8, 264);

      desenhar(dadosComprador.quilometragem, 8, 433);
      desenhar(dadosComprador.valor, 406, 630); 
      
      desenhar(numeroCrv, 8, 506);
      desenhar(codigoSegurancaCrv, 135, 506);
      desenhar(numeroAtpve, 8, 469);
      desenhar(dataEmissao, 135, 469);

      const params = new URLSearchParams({
        tipo: 'atpve',
        placa: dadosVendedor['PLACA'] || '',
        renavam: dadosVendedor['RENAVAM'] || '',
        marcaModelo: dadosVendedor['MARCA/MODELO'] || '',
        chassi: dadosVendedor['CHASSI'] || '',
        vendedorNome: dadosVendedor['NOME'] || '',
        vendedorCpf: dadosVendedor['CPF/CNPJ'] || '',
        vendedorEmail: dadosVendedor['E-MAIL'] || dadosVendedor['EMAIL'] || '',
        compradorNome: dadosComprador.nome || '',
        compradorCpf: dadosComprador.cpf || '',
        compradorEmail: dadosComprador.email || '',
        compradorEndereco: `${dadosComprador.endereco}, ${dadosComprador.bairro}`.trim(),
        valor: dadosComprador.valor || '',
        dataEmissao: dataEmissao,
        numeroAtpve: numeroAtpve,
        hodometro: dadosComprador.quilometragem || ''
      });

      const urlDetalhes = `${window.location.origin}/detalhes.html?${params.toString()}`;
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(urlDetalhes)}`;
      
      const qrImageBytes = await fetch(qrApiUrl).then(res => res.arrayBuffer());
      const qrImage = await pdfDoc.embedPng(qrImageBytes);

      page.drawRectangle({ x: 168, y: 650, width: 100, height: 100, color: rgb(1, 1, 1) });
      page.drawImage(qrImage, { x: 168, y: 650, width: 100, height: 100 });

      if (dadosComprador.assinaturaGov) {
        try {
          const govLogoUrl = '/gov-logo.png';
          const govLogoBytes = await fetch(govLogoUrl).then(res => res.arrayBuffer());
          const govLogoImage = await pdfDoc.embedPng(govLogoBytes);

          page.drawImage(govLogoImage, {
            x: 330, 
            y: 110, 
            width: 45,
            height: 18,
          });
        } catch (e) { console.log("Logo gov não encontrada."); }

        const textX = 385; 
        desenhar("Documento assinado digitalmente", textX, 125, 8, sigFont);
        desenhar(dadosComprador.nome, textX, 115, 8, sigFont);
        desenhar(`Data: ${new Date().toLocaleString('pt-BR')}`, textX, 105, 8, sigFont);
        desenhar("Verifique em https://validar.iti.gov.br", textX, 95, 8, sigFont);
      }

      const pdfBytesFinal = await pdfDoc.save();
      return new Blob([pdfBytesFinal], { type: 'application/pdf' });

    } catch (error) {
      console.error(error);
      alert("Erro ao gerar PDF do ATPV-e: " + error.message);
      return null;
    }
  }

  // --- PARTE 6: HISTÓRICO E ESTATÍSTICAS ---
  const HISTORY_KEY = 'b3ll4s_history';

  function getHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { return []; }
  }

  function saveToHistory(dados, moduleType) {
    const history = getHistory();
    history.unshift({
      id: Date.now(),
      tipo: moduleType,
      nome: dados.nome || dados['NOME'] || 'Sem nome',
      placa: dados.placa || dados['PLACA'] || 'Sem placa',
      dataHora: new Date().toISOString()
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    renderHistoryUI();
  }

  function renderHistoryUI() {
    const history = getHistory();
    const now = new Date().getTime();
    const ms24h = 24 * 60 * 60 * 1000;

    const total = history.length;
    const crlvs = history.filter(h => h.tipo === 'crlv' || h.tipo === 'crlv-verde').length;
    const cnhs = history.filter(h => h.tipo === 'cnh-nova' || h.tipo === 'cnh-antiga').length;
    const last24h = history.filter(h => now - new Date(h.dataHora).getTime() <= ms24h).length;

    if(document.getElementById('stat-crlvs')) document.getElementById('stat-crlvs').innerText = crlvs;
    if(document.getElementById('stat-cnh')) document.getElementById('stat-cnh').innerText = cnhs;
    if(document.getElementById('stat-24h')) document.getElementById('stat-24h').innerText = last24h;
    if(document.getElementById('stat-total')) document.getElementById('stat-total').innerText = total;

    const listEl = document.getElementById('history-list');
    if (listEl) {
      if (history.length === 0) {
        listEl.innerHTML = '<p class="history-empty">As fichas geradas aparecerão aqui.</p>';
      } else {
        listEl.innerHTML = history.slice(0, 3).map(item => {
          const dataFormatada = new Date(item.dataHora).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
          return `<div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding: 8px 0; font-size: 12px;">
            <div style="color: #fff; font-weight: bold;">${escapeHtml(item.nome)}</div>
            <div style="color: #aaa; display: flex; justify-content: space-between;">
              <span>${escapeHtml(item.placa)}</span>
              <span>${dataFormatada}</span>
            </div>
          </div>`;
        }).join('');
      }
    }

    const fullListEl = document.getElementById('full-history-list');
    if (fullListEl) {
      if (history.length === 0) {
        fullListEl.innerHTML = '<p style="padding: 20px; text-align: center; color: #aaa;">Nenhum histórico encontrado.</p>';
      } else {
        fullListEl.innerHTML = history.map(item => {
          const dataFormatada = new Date(item.dataHora).toLocaleString('pt-BR');
          return `<div style="border-bottom: 1px solid #333; padding: 12px 0; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <strong style="display:block; color:#fff; font-size: 14px;">${escapeHtml(item.nome)}</strong>
              <span style="color: #aaa; font-size: 12px;">${escapeHtml(item.placa)} • ${item.tipo.toUpperCase()}</span>
            </div>
            <span style="color: #666; font-size: 11px;">${dataFormatada}</span>
          </div>`;
        }).join('');
      }
    }
  }

  const btnHistoryOpen = document.getElementById('history-open');
  const btnHistoryClose = document.getElementById('history-close');
  const dialogHistory = document.getElementById('history-dialog');
  if (btnHistoryOpen && dialogHistory) btnHistoryOpen.addEventListener('click', () => dialogHistory.showModal());
  if (btnHistoryClose && dialogHistory) btnHistoryClose.addEventListener('click', () => dialogHistory.close());

  const btnDeleteOpen = document.getElementById('history-delete-open');
  const btnDeletePanel = document.getElementById('history-delete-panel');
  const btnDeleteCancel = document.getElementById('history-delete-cancel');
  const btnDeleteConfirm = document.getElementById('history-delete-confirm');

  if (btnDeleteOpen && btnDeletePanel) {
    if (getHistory().length > 0) btnDeleteOpen.hidden = false;
    btnDeleteOpen.addEventListener('click', () => { btnDeletePanel.hidden = false; btnDeleteOpen.hidden = true; });
    btnDeleteCancel.addEventListener('click', () => { btnDeletePanel.hidden = true; btnDeleteOpen.hidden = false; });
    btnDeleteConfirm.addEventListener('click', () => {
      localStorage.removeItem(HISTORY_KEY);
      renderHistoryUI();
      btnDeletePanel.hidden = true;
      btnDeleteOpen.hidden = true;
      dialogHistory.close();
    });
  }

  renderHistoryUI();

  // --- PARTE 7: EVENTOS DOS FORMULÁRIOS ---
  const form = document.querySelector('#generator-form');
  const message = document.querySelector('#form-message');
  const dateInput = document.querySelector('#issue-date');
  const exerciseInput = document.querySelector('#exercise');

  if (form) {
    const now = new Date();
    exerciseInput.value = now.getFullYear().toString();
    dateInput.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); 

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      message.textContent = 'Gerando PDF...';
      const consultaTexto = document.querySelector('#consultation').value;
      const exercicio = exerciseInput.value.trim();
      const dataEmissao = new Date(`${dateInput.value}T12:00:00`).toLocaleDateString('pt-BR');
      
      // LÊ O CAMPO MANUAL DE LOTAÇÃO (Se existir)
      const lotacaoManual = document.querySelector('#lotacao') ? document.querySelector('#lotacao').value.trim() : '';

      if (!consultaTexto.trim()) { message.textContent = 'Cole a consulta.'; return; }

      const dados = extrairDadosConsulta(consultaTexto);
      
      // SE O CAMPO MANUAL ESTIVER PREENCHIDO, ELE SUBSTITUI O DA CONSULTA
      if (lotacaoManual) {
        dados['LOTAÇÃO'] = lotacaoManual;
      }

      const pdfBlob = await gerarPdfCrlv(dados, exercicio, dataEmissao);
      
      if (pdfBlob) {
        const url = URL.createObjectURL(pdfBlob);
        window.open(url, '_blank');
        message.textContent = 'Documento gerado!';
        setTimeout(() => URL.revokeObjectURL(url), 120000);
        saveToHistory(dados, currentModule);
      }
    });
  }

  const atpveForm = document.querySelector('#atpve-form');
  if (atpveForm) atpveForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const messageEl = document.querySelector('#atpve-message');
    messageEl.textContent = 'Gerando ATPV-e...';

    const sellerConsultation = document.querySelector('#seller-consultation').value.trim();
    const dadosVendedor = extrairDadosConsulta(sellerConsultation);

    const emailVendedorForm = document.querySelector('#seller-email-form').value.trim();
    if (!dadosVendedor['E-MAIL'] && !dadosVendedor['EMAIL'] && emailVendedorForm) {
      dadosVendedor['E-MAIL'] = emailVendedorForm; 
    }

    const dadosComprador = {
      nome: document.querySelector('#buyer-name').value,
      cpf: document.querySelector('#buyer-cpf').value,
      email: document.querySelector('#buyer-email').value,
      cidade: document.querySelector('#buyer-city-state').value,
      uf: document.querySelector('#buyer-state').value, 
      endereco: document.querySelector('#buyer-street-number').value,
      bairro: document.querySelector('#buyer-district').value,
      quilometragem: document.querySelector('#vehicle-mileage').value,
      valor: document.querySelector('#vehicle-value').value,
      assinaturaGov: document.querySelector('#seller-gov-signature').checked
    };

    if (!sellerConsultation || !dadosComprador.nome) {
      messageEl.textContent = 'Preencha a consulta e os dados do comprador.';
      return;
    }

    if (dadosComprador.cpf.length !== 11) {
      alert("Atenção: O CPF do comprador deve ter exatamente 11 dígitos.");
      messageEl.textContent = 'CPF inválido. Digite os 11 números.';
      return;
    }

    const pdfBlob = await gerarPdfAtpve(dadosVendedor, dadosComprador);
    
    if (pdfBlob) {
      const url = URL.createObjectURL(pdfBlob);
      window.open(url, '_blank');
      messageEl.textContent = 'ATPV-e gerado!';
      setTimeout(() => URL.revokeObjectURL(url), 120000);
      saveToHistory({ nome: dadosComprador.nome, placa: dadosVendedor['PLACA'] }, 'atpve');
    }
  });
})();
