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
            <div class="field"><label for="buyer-cep">CEP</label><input id="buyer-cep" autocomplete="off" inputmode="numeric"></div>
            <div class="field"><label for="buyer-city-state">Cidade/Estado</label><input id="buyer-city-state" autocomplete="off" required></div>
            <div class="field"><label for="buyer-street-number">Rua/Número</label><input id="buyer-street-number" autocomplete="off" required></div>
            <div class="field"><label for="buyer-district">Bairro</label><input id="buyer-district" autocomplete="off" required></div>
            <div class="field"><label for="vehicle-mileage">Quilometragem</label><input id="vehicle-mileage" autocomplete="off" inputmode="numeric"></div>
            <div class="field"><label for="vehicle-value">Valor do veículo</label><input id="vehicle-value" autocomplete="off" inputmode="decimal"></div>
            <label class="atpve-check"><input id="seller-gov-signature" type="checkbox"><span>Assinatura do vendedor GOV</span></label>
          </div>
        </section>
        <div class="form-actions"><span id="atpve-message" role="status"></span><button class="primary-button" type="submit">Gerar Documento</button></div>
      </form>`;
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
    return dados;
  }

  // --- PARTE 4: GERADOR DO PDF DO CRLV (INTOCADO) ---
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

      // --- COLUNA ESQUERDA ---
      desenhar(dados['RENAVAM'], 31, 733); 
      desenhar(dados['PLACA'], 31, 706);   
      desenhar(exercicio, 104, 706);       
      
      desenhar(dados['ANO - FABRICAÇÃO'], 33, 681); 
      desenhar(dados['ANO - MODELO'], 103, 681);    
      
      page.drawRectangle({
        x: 31,
        y: 638, 
        width: 120, 
        height: 18, 
        color: rgb(1, 1, 1), 
      });
      desenhar(numeroCrvGerado, 31, 657); 

      desenhar(gerarNumeroAleatorio(), 30, 578); 

      const marcaModeloJunto = `${marca} ${modelo}`.trim();
      desenhar(marcaModeloJunto, 32, 543);    
      
      desenhar(dados['ESPECIE'] + ' ' + (dados['TIPO DE VEICULO'] || ''), 31, 508); 
      
      desenhar(dados['PLACA'], 31, 475); 
      desenhar(dados['CHASSI'], 135, 475);      
      
      desenhar(dados['COR'], 32, 438);          
      desenhar(dados['COMBUSTIVEL'], 103, 438); 

      // --- COLUNA DIREITA ---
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

      // --- NOVO: GERAR E INSERIR O QR CODE (USANDO API EXTERNA PARA IMAGEM) ---
      const params = new URLSearchParams({
        nome: dados['NOME'] || '',
        placa: dados['PLACA'] || '',
        renavam: dados['RENAVAM'] || '',
        marcaModelo: marcaModeloJunto,
        chassi: dados['CHASSI'] || '',
        cor: dados['COR'] || '',
        categoria: 'PARTICULAR',
        tipo: dados['TIPO DE VEICULO'] || '',
        ano: `${dados['ANO - FABRICAÇÃO'] || ''}/${dados['ANO - MODELO'] || ''}`,
        combustivel: dados['COMBUSTIVEL'] || '',
        cilindradas: dados['CILINDRADAS'] || '',
        potencia: dados['POTENCIA'] || '',
        lotacao: lotacao,
        motor: dados['MOTOR'] || '',
        local: `${dados['MUNICIPIO'] || ''} ${dados['ESTADO'] || ''}`,
        cpf: dados['CPF/CNPJ'] || '',
        crv: numeroCrvGerado,
        exercicio: exercicio
      });

      const urlDetalhes = `${window.location.origin}/detalhes.html?${params.toString()}`;
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(urlDetalhes)}`;
      
      const qrImageBytes = await fetch(qrApiUrl).then(res => res.arrayBuffer());
      const qrImage = await pdfDoc.embedPng(qrImageBytes);

      page.drawRectangle({
        x: 168, 
        y: 650, 
        width: 100, 
        height: 100, 
        color: rgb(1, 1, 1), 
      });

      page.drawImage(qrImage, {
        x: 168, 
        y: 650,
        width: 100,
        height: 100,
      });

      const pdfBytesFinal = await pdfDoc.save();
      return new Blob([pdfBytesFinal], { type: 'application/pdf' });

    } catch (error) {
      console.error(error);
      alert("Erro ao gerar PDF ou QR Code: " + error.message);
      return null;
    }
  }

  // --- PARTE 5: GERADOR DO PDF DO ATPV-e (NOVO) ---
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

      const desenhar = (texto, x, y, size = 10) => {
        if(!texto || texto === 'SEM INFORMAÇÃO') return; 
        page.drawText(String(texto), { x, y, size, font, color: rgb(0, 0, 0) });
      };

      // Dados automáticos
      const numeroCrv = gerarNumeroCrv(); // 12 dígitos para o CRV
      const numeroAtpve = gerarNumeroAleatorio(); // 11 dígitos para o ATPVE
      const codigoSegurancaCrv = gerarNumeroAleatorio(); // 11 dígitos para o Código de Segurança
      const dataEmissao = new Date().toLocaleDateString('pt-BR');

      // DADOS DO VEÍCULO
      desenhar(dadosVendedor['RENAVAM'], 8, 733); // Y: 111 (840 - 111 = 729)
      desenhar(dadosVendedor['PLACA'], 8, 692); // Y: 148 (840 - 148 = 692)
      desenhar(dadosVendedor['ANO - FABRICAÇÃO'], 8, 654); // Y: 186 (840 - 186 = 654)
      desenhar(dadosVendedor['ANO - MODELO'], 80, 655); // Y: 185 (840 - 185 = 655)
      desenhar(dadosVendedor['MARCA/MODELO'], 8, 615); // Y: 225 (840 - 225 = 615)
      desenhar(dadosVendedor['COR'], 8, 542); // Y: 298 (840 - 298 = 542)
      desenhar(dadosVendedor['CHASSI'], 135, 546); // Y: 294 (840 - 294 = 546)

      // DADOS DO VENDEDOR
      desenhar(dadosVendedor['NOME'], 317, 660); // Y: 180 (840 - 180 = 660)
      desenhar(dadosVendedor['CPF/CNPJ'], 317, 710); // Y: 130 (840 - 130 = 710)
      desenhar(dadosVendedor['E-MAIL'], 440, 711); // Y: 129 (840 - 129 = 711)
      desenhar(dadosVendedor['MUNICIPIO'], 317, 674); // Y: 166 (840 - 166 = 674)
      desenhar(dadosVendedor['ESTADO'], 549, 675); // Y: 165 (840 - 165 = 675)

      // DADOS DO COMPRADOR
      desenhar(dadosComprador.nome, 8, 371); // Y: 469 (840 - 469 = 371)
      desenhar(dadosComprador.cpf, 8, 338); // Y: 502 (840 - 502 = 338)
      desenhar(dadosComprador.cidade, 8, 299); // Y: 541 (840 - 541 = 299)
      desenhar(dadosComprador.endereco, 8, 268); // Y: 572 (840 - 572 = 268)

      // DADOS DE VENDA E ALEATÓRIOS
      desenhar(dadosComprador.quilometragem, 8, 433); // Y: 407 (840 - 407 = 433)
      desenhar(dadosComprador.valor, 406, 456); // Y: 384 (840 - 384 = 456)
      desenhar(numeroCrv, 8, 506); // Y: 334 (840 - 334 = 506)
      desenhar(codigoSegurancaCrv, 135, 506); // Y: 334 (840 - 334 = 506)
      desenhar(numeroAtpve, 8, 469); // Y: 371 (840 - 371 = 469)
      desenhar(dataEmissao, 135, 469); // Y: 371 (840 - 371 = 469)

      // --- QR CODE NO ATPV-e ---
      const params = new URLSearchParams({
        nome: dadosVendedor['NOME'] || '',
        placa: dadosVendedor['PLACA'] || '',
        renavam: dadosVendedor['RENAVAM'] || '',
        marcaModelo: dadosVendedor['MARCA/MODELO'] || '',
        chassi: dadosVendedor['CHASSI'] || '',
        cor: dadosVendedor['COR'] || '',
        categoria: 'PARTICULAR',
        tipo: dadosVendedor['TIPO DE VEICULO'] || '',
        ano: `${dadosVendedor['ANO - FABRICAÇÃO'] || ''}/${dadosVendedor['ANO - MODELO'] || ''}`,
        combustivel: dadosVendedor['COMBUSTIVEL'] || '',
        cilindradas: dadosVendedor['CILINDRADAS'] || '',
        potencia: dadosVendedor['POTENCIA'] || '',
        lotacao: '', // Não se aplica
        motor: dadosVendedor['MOTOR'] || '',
        local: `${dadosVendedor['MUNICIPIO'] || ''} ${dadosVendedor['ESTADO'] || ''}`,
        cpf: dadosVendedor['CPF/CNPJ'] || '',
        crv: numeroCrv,
        exercicio: new Date().getFullYear().toString()
      });

      const urlDetalhes = `${window.location.origin}/detalhes.html?${params.toString()}`;
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(urlDetalhes)}`;
      
      const qrImageBytes = await fetch(qrApiUrl).then(res => res.arrayBuffer());
      const qrImage = await pdfDoc.embedPng(qrImageBytes);

      page.drawRectangle({ x: 210, y: 625, width: 100, height: 100, color: rgb(1, 1, 1) }); // Y: 215 (840 - 215 = 625)
      page.drawImage(qrImage, { x: 210, y: 625, width: 100, height: 100 });

      // --- ASSINATURA GOV ---
      if (dadosComprador.assinaturaGov) {
        // Carrega a imagem do selo
        const govLogoUrl = '/gov-logo.png';
        const govLogoBytes = await fetch(govLogoUrl).then(res => res.arrayBuffer());
        const govLogoImage = await pdfDoc.embedPng(govLogoBytes);

        // Desenha a imagem do selo (Tamanho ajustável, ex: 40x20)
        page.drawImage(govLogoImage, {
          x: 342, 
          y: 134, // Y: 706 (840 - 706 = 134)
          width: 50,
          height: 25,
        });

        // Desenha os textos ao lado do selo
        desenhar("Documento assinado digitalmente", 400, 145); // Y: 695 (840 - 695 = 145)
        desenhar(dadosComprador.nome, 400, 130); // Y: 710 (840 - 710 = 130)
        desenhar(`Data: ${new Date().toLocaleString('pt-BR')}`, 400, 115); // Y: 725 (840 - 725 = 115)
        desenhar("Verifique em https://validar.iti.gov.br", 400, 100); // Y: 740 (840 - 740 = 100)
      }

      const pdfBytesFinal = await pdfDoc.save();
      return new Blob([pdfBytesFinal], { type: 'application/pdf' });

    } catch (error) {
      console.error(error);
      alert("Erro ao gerar PDF do ATPV-e: " + error.message);
      return null;
    }
  }

  // --- PARTE 6: FUNÇÃO DO ATPV-e (DEMO) ---
  function renderAtpveDemo(data) {
    const rows = (obj) => Object.entries(obj).map(([k, v]) => `<div class="data-cell"><span>${escapeHtml(k)}</span><strong>${escapeHtml(v || '—')}</strong></div>`).join('');
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Resumo ATPV-e</title><style>body{font-family:Arial;padding:40px;color:#333}.grid{display:grid;grid-template-columns:1fr 1fr;border:1px solid #ccc}.data-cell{padding:10px;border:1px solid #ccc;font-size:12px}.data-cell span{display:block;font-size:10px;color:#666;margin-bottom:5px}</style></head><body><h1>Simulação ATPV-e</h1><div class="grid">${rows(data)}</div><script>window.print()</script></body></html>`;
  }

  // --- PARTE 7: EVENTOS DOS FORMULÁRIOS ---
  const form = document.querySelector('#generator-form');
  const message = document.querySelector('#form-message');
  const dateInput = document.querySelector('#issue-date');
  const exerciseInput = document.querySelector('#exercise');

  if (form) {
    const now = new Date();
    
    // Preenche o Exercício com 2026 (editável)
    exerciseInput.value = "2026";
    
    // Preenche a Data de Emissão com o dia de hoje (editável)
    dateInput.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); 

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      message.textContent = 'Gerando PDF...';
      const consultaTexto = document.querySelector('#consultation').value;
      const exercicio = exerciseInput.value.trim();
      const dataEmissao = new Date(`${dateInput.value}T12:00:00`).toLocaleDateString('pt-BR');

      if (!consultaTexto.trim()) { message.textContent = 'Cole a consulta.'; return; }

      const dados = extrairDadosConsulta(consultaTexto);
      const pdfBlob = await gerarPdfCrlv(dados, exercicio, dataEmissao);
      
      if (pdfBlob) {
        const url = URL.createObjectURL(pdfBlob);
        window.open(url, '_blank');
        message.textContent = 'Documento gerado!';
        setTimeout(() => URL.revokeObjectURL(url), 120000);
        
        // Salva no histórico!
        saveToHistory(dados, currentModule);
      }
    });
  }

  const atpveForm = document.querySelector('#atpve-form');
  if (atpveForm) atpveForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = document.querySelector('#atpve-message');
    message.textContent = 'Gerando ATPV-e...';

    const sellerConsultation = document.querySelector('#seller-consultation').value.trim();
    const dadosVendedor = extrairDadosConsulta(sellerConsultation);

    const dadosComprador = {
      nome: document.querySelector('#buyer-name').value,
      cpf: document.querySelector('#buyer-cpf').value,
      email: document.querySelector('#buyer-email').value,
      cep: document.querySelector('#buyer-cep').value,
      cidade: document.querySelector('#buyer-city-state').value,
      endereco: document.querySelector('#buyer-street-number').value,
      bairro: document.querySelector('#buyer-district').value,
      quilometragem: document.querySelector('#vehicle-mileage').value,
      valor: document.querySelector('#vehicle-value').value,
      assinaturaGov: document.querySelector('#seller-gov-signature').checked
    };

    if (!sellerConsultation || !dadosComprador.nome || !dadosComprador.cpf) {
      message.textContent = 'Preencha a consulta e os dados do comprador.';
      return;
    }

    const pdfBlob = await gerarPdfAtpve(dadosVendedor, dadosComprador);
    
    if (pdfBlob) {
      const url = URL.createObjectURL(pdfBlob);
      window.open(url, '_blank');
      message.textContent = 'ATPV-e gerado!';
      setTimeout(() => URL.revokeObjectURL(url), 120000);
    }
  });
})();
