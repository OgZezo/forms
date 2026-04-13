<!DOCTYPE html>
<html>
  <head>
    <base target="_top">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style type="text/tailwindcss">
      /* Personalizações finas */
      .input-std { @apply w-full p-2 border-2 border-blue-500 rounded mt-1 focus:ring-2 focus:ring-blue-700 focus:outline-none; }
      .label-std { @apply block text-sm font-medium text-gray-700 mt-4; }
    </style>
  </head>
  <body class="bg-gray-50 p-6">

    <div class="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h2 class="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">Gerador de Contrato Fiscal</h2>

      <form id="contractForm" onsubmit="handleFiscalSubmit(event)">
        
        <!-- Seleção PF/PJ -->
        <div class="mt-6 p-4 bg-blue-50 rounded-md border border-blue-100">
          <label class="block text-sm font-bold text-gray-800">Tipo de Pessoa</label>
          <div class="mt-2 flex gap-4">
            <label class="flex items-center">
              <input type="radio" name="tipo_pessoa" value="pf" onclick="toggleTipoPessoa('pf')" class="mr-2" checked> Pessoa Física
            </label>
            <label class="flex items-center">
              <input type="radio" name="tipo_pessoa" value="pj" onclick="toggleTipoPessoa('pj')" class="mr-2"> Pessoa Jurídica
            </label>
          </div>
        </div>

        <!-- NOVO: Inclusão de Formulário -->
        <div class="mt-6 p-4 bg-blue-50 rounded-md border border-blue-100">
          <label class="block text-sm font-bold text-gray-800">Formulário de atendimento</label>
          <div class="mt-2 flex gap-4">
            <label class="flex items-center">
              <input type="radio" name="formularioAtend" value="sim" onclick="toggleForm('sim')" class="mr-2" checked> Sim
            </label>
            <label class="flex items-center">
              <input type="radio" name="formularioAtend" value="nao" onclick="toggleForm('nao')" class="mr-2"> Não
            </label>
          </div>
        </div>

        <!-- INFORMAÇÕES DO CONTRATANTE -->
        <label class="label-std">Nome do Cliente</label>
        <input type="text" name="nome" class="input-std" placeholder="Ex: João da Silva" required>

        <!-- Campo Estado Civil - só aparece para PF -->
        <div id="divEstadoCivil">
          <label class="label-std">Estado Civil</label>
          <select name="estado_civil" class="input-std border-black-100" required>
            <option value="" selected hidden>Selecione uma opção...</option>
            <option value="solteiro">Solteiro(a)</option>
            <option value="casado">Casado(a)</option>
            <option value="divorciado">Divorciado(a)</option>
            <option value="viuvo">Viúvo(a)</option>
            <option value="uniao_estavel">União Estável</option>
          </select>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="label-std" id="labelCpfCnpj">CPF</label>
            <input type="text" name="cpf" id="inputCpfCnpj" class="input-std" maxlength="14" oninput="formatarCPF(this)" placeholder="XXX.XXX.XXX-XX" required/>
          </div>
          <!-- Campo Identidade - só aparece para PF -->
          <div id="divIdentidade">
            <label class="label-std">Identidade</label>
            <input type="text" name="identidade" class="input-std" placeholder="RG, CNH e ETC." required/>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-4">
          <!-- Campo Profissão - só aparece para PF -->
          <div id="divProfissao">
            <label class="label-std">Profissão</label>
            <input type="text" name="profissao" class="input-std" placeholder="Profissão" required/>
          </div>
          <!-- Campo Nacionalidade - só aparece para PF -->
          <div id="divNacionalidade">
            <label class="label-std">Nacionalidade</label>
            <input type="text" name="nacionalidade" class="input-std" placeholder="Nacionalidade" required/>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="label-std">E-MAIL</label>
            <input type="email" name="email" class="input-std" placeholder="email@email.com" required/>
          </div>
          <div>
            <label class="label-std">Telefone</label>
            <input type="text" name="telefone" class="input-std" maxlength="15" oninput="formatarTelefone(this)" placeholder="(XX) XXXXX-XXXX" required/>
          </div>
        </div>

        <!-- INFOS DE ENDEREÇOS -->

        <hr class="my-6 border-gray-200">

        <h3 class="text-lg font-semibold text-gray-700">Endereço</h3>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="label-std">Endereço</label>
            <input type="text" name="endereco" class="input-std" placeholder="Logradouro" required/>
          </div>
          <div>
            <label class="label-std">Número</label>
            <input type="number" name="numero" class="input-std" placeholder="Número" required/>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="label-std">Cidade</label>
            <input type="text" name="cidade" class="input-std" placeholder="Cidade" required>
          </div>
          <div>
            <label class="label-std">CEP</label>
            <input type="text" name="cep" class="input-std" placeholder="Ex: 12345-678" required>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="label-std">Bairro</label>
            <input type="text" name="bairro" class="input-std" placeholder="Bairro" required/>
          </div>
          <div>
            <label class="label-std">UF</label>
            <select name="uf" class="input-std border-black-100" required>
              <option value="AC">AC</option> 
              <option value="AL">AL</option> 
              <option value="AM">AM</option> 
              <option value="AP">AP</option> 
              <option value="BA">BA</option> 
              <option value="CE">CE</option> 
              <option value="DF">DF</option> 
              <option value="ES">ES</option> 
              <option value="GO">GO</option> 
              <option value="MA">MA</option> 
              <option value="MT">MT</option> 
              <option value="MS">MS</option> 
              <option value="MG">MG</option> 
              <option value="PA">PA</option> 
              <option value="PB">PB</option> 
              <option value="PR">PR</option> 
              <option value="PE">PE</option> 
              <option value="PI">PI</option> 
              <option value="RJ" selected>RJ</option> 
              <option value="RN">RN</option> 
              <option value="RO">RO</option> 
              <option value="RS">RS</option> 
              <option value="RR">RR</option> 
              <option value="SC">SC</option> 
              <option value="SE">SE</option> 
              <option value="SP">SP</option> 
              <option value="TO">TO</option>
            </select>
          </div>
        </div>

        <!-- CAMPOS DE PROCESSOS -->
        <div class="mt-6 p-4 bg-blue-50 rounded-md border border-blue-100">
          <label class="block text-sm font-bold text-gray-800">Possui Processo Judicial?</label>
          <div class="mt-2 flex gap-4">
            <label class="flex items-center"><input type="radio" name="tem_processo" value="sim" onclick="toggleProcessos(true)" class="mr-2"> Sim</label>
            <label class="flex items-center"><input type="radio" name="tem_processo" value="nao" onclick="toggleProcessos(false)" class="mr-2" checked> Não</label>
          </div>

          <div id="containerProcessos" class="hidden mt-4">
            <div id="listaProcessos">
              </div>
            <button type="button" onclick="addProcessoInput()" class="mt-2 text-sm text-blue-600 hover:text-blue-800 font-semibold">
              <i class="fa-solid fa-plus"></i> Adicionar outro processo
            </button>
          </div>
        </div>

        <!-- CAMPOS DE CDAS -->
        <div class="mt-6">
          <label class="label-std">Quantidade de CDAs</label>
          <input type="number" id="qtdCdas" min="0" class="input-std" placeholder="Ex: 3" oninput="gerarInputsCDA()">
          
          <div id="containerCDAs" class="mt-2 grid gap-2">
            </div>
        </div>

        <hr class="my-6 border-gray-200">


        <div id="containerFormulario">
          <!-- --------------FORMULÁRIO DE ATENDIMENTO-------------- -->
          
          <h3 class="text-lg font-semibold text-gray-700">Formulário de atendimento</h3>

          <!-- QUANTOS RÉUS? -->
          <div class="mt-6">
            <label class="label-std">Quantidade de Réu</label>
            <select id="qtdReu" class="input-std" onchange="gerarInputsReu()">
              <option value="0">Selecione a quantidade...</option>
              <option value="1">1 Réu</option>
              <option value="2">2 Réus</option>
              <option value="3">3 Réus</option>
              <option value="4">4 Réus</option>
              <option value="5">5 Réus</option>
            </select>
            
            <div id="containerReus" class="mt-4 space-y-3"></div>
          </div>

          <hr id="hrFormulario" class="hidden my-6 border-gray-200">

          <!-- N° de cdas de x processo e tipos de ação -->
          <div class="grid grid-cols-2 gap-4">
            <div id="containerCDAForm"></div>    
            <div id="containerTipoAcao"></div>    
          </div>

          <hr id="hrFormulario" class="hidden my-6 border-gray-200">

          <!-- Valor da causa e Honorários -->
          <div class="grid grid-cols-2 gap-4">
            <div id="containerValorCausa"></div>    
            <div id="containerHonorarios"></div>    
          </div>

          <hr id="hrFormulario" class="hidden my-6 border-gray-200">

          <!-- --------------NEGOCIAÇÕES----------------- -->

          <!-- Parcelas pagas e valor do débito -->
          
          <!-- div class="grid grid-cols-2 gap-4">
            <div id="containerParcelasPg"></div>    
            <div id="containerValorDebito"></div>    
          </div> -->

          <hr id="hrFormulario" class="hidden my-6 border-gray-200">


          <!-- Prestações mensais e formas de pgto -->
          <div>
           <!--  <div id="containerPrest"></div>     -->
            <div id="containerFormaPgto"></div>    
          </div>

          <hr id="hrFormulario" class="hidden my-6 border-gray-200">


          <hr id="hrFormulario" class="hidden my-6 border-gray-200">

          <!-- Período de carencia e valores disponiveis para quitação -->
          
          <!-- <div class="grid grid-cols-2 gap-4">
            <div id="containerCarencia"></div>    
            <div id="containerQuit"></div>    
          </div> -->

          <hr id="hrFormulario" class="hidden my-6 border-gray-200">

          <!-- Valor disponivel para consignação e para entrada -->
          
          <!-- <div class="grid grid-cols-2 gap-4">
            <div id="containerConsig"></div>    
            <div id="containerEntrada"></div>    
          </div> -->

          <hr id="hrFormulario" class="hidden my-6 border-gray-200">

          <!-- Resumo dos fatos -->
          <div class="mt-6">
            <div id="fatos">
              <label class="label-std">Resumo dos fatos | Observações</label>
              <textarea rows="2" class="input-std" placeholder="Digite informações adicionais e fatos sobre este cliente/processo" required></textarea>  
            </div>    
          </div>
          
          <!-- Réus citados -->
          <div class="mt-6">
            <div id="containerReuCitado"></div>    
          </div>

        </div>

          <hr class="my-6 border-gray-200">


        <!-- TÍTULO: FINANCEIRO -->
        <h3 class="text-lg font-semibold text-gray-700">Financeiro</h3>

        <!-- VALORES -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="label-std">Valor Total (R$)</label>
            <input type="text" name="valor_total" id="valorTotal" class="input-std" oninput="formatarMoeda(this)" placeholder="R$0,00" required>
          </div>
          <div>
            <label class="label-std">Valor Entrada (R$)</label>
            <input type="text" name="valor_entrada" id="valorEntrada" class="input-std" oninput="formatarMoeda(this)" placeholder="R$0,00" required>
          </div>
        </div>

        <!-- DATAS DE ENTRADAS E PARCELAS -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="label-std">Data da Entrada</label>
            <input type="date" name="data_entrada" class="input-std" required>
          </div>
          <div>
            <label class="label-std">Dia de Vencimento (Parcelas)</label>
             <input type="number" min="1" max="31" name="dia_vencimento" class="input-std" placeholder="Digite um dia" required>
          </div>
        </div>

        <label class="label-std">Quantidade de Parcelas</label>
        <select name="qtd_parcelas" class="input-std border-black-100">
          <option value="1">À Vista (Apenas Entrada)</option>
          <option value="2">2x</option>
          <option value="3">3x</option>
          <option value="4">4x</option>
          <option value="5">5x</option>
          <option value="6">6x</option>
          <option value="7">7x</option>
          <option value="8">8x</option>
          <option value="9">9x</option>
          <option value="10">10x</option>
          <option value="11">11x</option>
          <option value="12">12x</option>
        </select>
        <p class="text-xs text-gray-500 mt-1">* A 1ª parcela é a entrada. As demais seguirão o dia de vencimento.</p>

        <!-- BOTÕES -->
        <button type="submit" id="btnSubmit" class="w-full mt-8 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded transition duration-200">
          GERAR CONTRATO
        </button>

        <button type="reset" id="btnReset" class="w-full mt-8 bg-gray-200 hover:bg-gray-300 text-green font-bold py-3 px-4 rounded transition duration-200">
          LIMPAR
        </button>

        <div id="statusMsg" class="mt-4 text-center text-sm font-medium"></div>

      </form>
    </div>

    <script>
      // NOVA FUNÇÃO: Alternar entre PF e PJ
      function toggleTipoPessoa(tipo) {
        const divEstadoCivil = document.getElementById('divEstadoCivil');
        const divIdentidade = document.getElementById('divIdentidade');
        const divProfissao = document.getElementById('divProfissao');
        const divNacionalidade = document.getElementById('divNacionalidade');
        const labelCpfCnpj = document.getElementById('labelCpfCnpj');
        const inputCpfCnpj = document.getElementById('inputCpfCnpj');
        
        if (tipo === 'pj') {
          // Oculta campos exclusivos de PF
          divEstadoCivil.style.display = 'none';
          divIdentidade.style.display = 'none';
          divProfissao.style.display = 'none';
          divNacionalidade.style.display = 'none';
          
          // Altera label e configurações do campo
          labelCpfCnpj.textContent = 'CNPJ';
          inputCpfCnpj.setAttribute('maxlength', '18');
          inputCpfCnpj.setAttribute('oninput', 'formatarCNPJ(this)');
          inputCpfCnpj.value = ''; // Limpa o valor ao trocar
          
          // Remove required dos campos ocultos
          document.querySelector('select[name="estado_civil"]').removeAttribute('required');
          document.querySelector('input[name="identidade"]').removeAttribute('required');
          document.querySelector('input[name="profissao"]').removeAttribute('required');
          document.querySelector('input[name="nacionalidade"]').removeAttribute('required');
        } else {
          // Exibe campos de PF
          divEstadoCivil.style.display = 'block';
          divIdentidade.style.display = 'block';
          divProfissao.style.display = 'block';
          divNacionalidade.style.display = 'block';
          
          // Altera label e configurações do campo
          labelCpfCnpj.textContent = 'CPF';
          inputCpfCnpj.setAttribute('maxlength', '14');
          inputCpfCnpj.setAttribute('oninput', 'formatarCPF(this)');
          inputCpfCnpj.value = ''; // Limpa o valor ao trocar
          
          // Adiciona required nos campos visíveis
          document.querySelector('select[name="estado_civil"]').setAttribute('required', 'required');
          document.querySelector('input[name="identidade"]').setAttribute('required', 'required');
          document.querySelector('input[name="profissao"]').setAttribute('required', 'required');
          document.querySelector('input[name="nacionalidade"]').setAttribute('required', 'required');
        }
      }

      // NOVA FUNÇÃO: Formatação de Moeda
      function formatarMoeda(input) {
        // Remove tudo que não é número
        let valor = input.value.replace(/\D/g, '');
        
        // Se estiver vazio, define como 0
        if (valor === '' || valor === '0') {
          input.value = 'R$ 0,00';
          return;
        }
        
        // Converte para número e divide por 100 para ter os centavos
        valor = (parseFloat(valor) / 100).toFixed(2);
        
        // Formata no padrão brasileiro
        valor = valor.replace('.', ',');
        valor = valor.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');
        
        // Adiciona o símbolo de R$
        input.value = 'R$ ' + valor;
      }

      function toggleDefesaReu(index, mostrar) {
        const bloco = document.getElementById(`blocoDefesa_${index}`);
        if (mostrar) {
          bloco.classList.remove('hidden');
        } else {
          bloco.classList.add('hidden');
          // Opcional: Desmarcar os rádios internos ao ocultar
          const radios = bloco.querySelectorAll('input[type="radio"]');
          radios.forEach(r => r.checked = false);
        }
      }

      // 1. Controle de Processos
      function toggleProcessos(show) {
        const container = document.getElementById('containerProcessos');
        const lista = document.getElementById('listaProcessos');
        
        if (show) {
          container.classList.remove('hidden');
          if (lista.children.length === 0) addProcessoInput(); // Adiciona o primeiro se estiver vazio
        } else {
          container.classList.add('hidden');
          lista.innerHTML = ''; // Limpa se selecionar "Não"
        }
      }

      function addProcessoInput() {
        const div = document.createElement('div');
        div.className = "flex gap-2 mt-2";
        div.innerHTML = `
          <input type="text" name="processos[]" placeholder="Número do Processo" class="input-std mt-0">
          <button type="button" onclick="this.parentElement.remove()" class="text-red-500 px-2 hover:bg-red-50 rounded"><i class="fa-solid fa-trash"></i></button>
        `;
        document.getElementById('listaProcessos').appendChild(div);
      }

      // 2. Controle de CDAs
      function gerarInputsCDA() {
        const qtd = document.getElementById('qtdCdas').value;
        const container = document.getElementById('containerCDAs');
        container.innerHTML = ''; // Limpa anteriores

        for (let i = 1; i <= qtd; i++) {
          const input = document.createElement('input');
          input.type = 'text';
          input.name = 'cdas[]'; // Array de CDAs
          input.placeholder = `Número da CDA ${i}`;
          input.className = 'w-full p-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500 outline-none';
          container.appendChild(input);
        }
      }

      // 2. Controle de REUS
      function gerarInputsReu() {
        const qtd = document.getElementById('qtdReu').value;
        const containerCDAForm = document.getElementById('containerCDAForm');
        const containerTipoAcao = document.getElementById('containerTipoAcao');
        const containerValorCausa = document.getElementById('containerValorCausa');
        const containerHonorarios = document.getElementById('containerHonorarios');
        const containerParcelasPg = document.getElementById('containerParcelasPg');
        //const containerValorDebito = document.getElementById('containerValorDebito');
        //const containerPrest = document.getElementById('containerPrest');
        const containerFormaPgto = document.getElementById('containerFormaPgto');
        //const containerCarencia = document.getElementById('containerCarencia');
        //const containerQuit = document.getElementById('containerQuit');
        //const containerConsig = document.getElementById('containerConsig');
        //const containerEntrada = document.getElementById('containerEntrada');
        const containerReuCitado = document.getElementById('containerReuCitado');
        containerReus.innerHTML = ''; // Limpa anteriores
        containerCDAForm.innerHTML = ''; // Limpa anteriores
        containerTipoAcao.innerHTML = ''; // Limpa anteriores
        containerValorCausa.innerHTML = ''; // Limpa anteriores
        containerHonorarios.innerHTML = ''; // Limpa anteriores
        containerParcelasPg.innerHTML = ''; // Limpa anteriores
        //containerValorDebito.innerHTML = ''; // Limpa anteriores
        //containerPrest.innerHTML = ''; // Limpa anteriores
        containerFormaPgto.innerHTML = ''; // Limpa anteriores
        //containerCarencia.innerHTML = ''; // Limpa anteriores
        //containerQuit.innerHTML = ''; // Limpa anteriores
        //containerConsig.innerHTML = ''; // Limpa anteriores
        //containerEntrada.innerHTML = ''; // Limpa anteriores
        containerReuCitado.innerHTML = ''; // Limpa anteriores
        
        if(qtd > 0){
          for (let i = 1; i <= qtd; i++) {
            const div1 = document.createElement('div');
            const div2 = document.createElement('div');
            const div3 = document.createElement('div');
            const div4 = document.createElement('div');
            const div5 = document.createElement('div');
            const div6 = document.createElement('div');
            //const div7 = document.createElement('div');
            //const div8 = document.createElement('div');
            const div9 = document.createElement('div');
            //const div10 = document.createElement('div');
            //const div11 = document.createElement('div');
            //const div12 = document.createElement('div');
            //const div13 = document.createElement('div');
            const div14 = document.createElement('div');

            // Grid para colocar Nome e Checkbox na mesma linha
            div1.className = 'flex items-center gap-4 p-3 bg-gray-50 rounded-md border border-gray-200';
            div14.className = 'p-4 bg-blue-50 rounded-md border border-blue-100 mt-4 col-span-2';    

            div1.innerHTML = `
              <div class="flex-grow">
                <label class="block text-xs font-bold text-gray-600 mb-1">Nome do Réu ${i}</label>
                <input type="text" name="reus_nomes[]" placeholder="Nome completo" 
                      class="w-full p-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500 outline-none">
              </div>
              <div class="flex items-center gap-2 mt-5">
                <input type="checkbox" name="reus_gratuidade[]" value="${i-1}" 
                      class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500">
                <label class="text-xs font-bold text-gray-700">Gratuidade?</label>
              </div>
            `;

            div2.innerHTML = `
              <div>
                <label class="label-std">CDA's do processo ${i}</label>
                <input type="text" name="numero_CDAForm[]" placeholder="Ex: 1234567-8"  class="input-std">
              </div>
            `;

            div3.innerHTML = `
              <div>
                <label class="label-std">Tipo da ação ${i}</label>
                <input type="text" name="tipo_acao[]" placeholder="Ex: Busca e Apreensão"  class="input-std">
              </div>
            `;

            div4.innerHTML = `
              <div>
                <label class="label-std">Valor da Causa ${i}</label>
                <input type="text" name="tipo_acao[]" placeholder="R$ 0,00"  oninput="formatarMoeda(this)" class="input-std">
              </div>
            `;

            div5.innerHTML = `
              <div>
                <label class="label-std">Valor dos Honorários ${i}</label>
                <input type="text" name="tipo_acao[]" placeholder="R$ 0,00"  oninput="formatarMoeda(this)" class="input-std">
              </div>
            `;

            div6.innerHTML = `
              <div>
                <label class="label-std">Parcelas Pagas ${i}</label>
                <input type="number" name="parcelas_pagas[]" placeholder="Ex: 11" class="input-std">
              </div>
            `;

       /* ==============================================
               aqui ja não entra mais no formulário  
          ==============================================*/

            /* div7.innerHTML = `
              <div>
                <label class="label-std">Valor total do Débito ${i}</label>
                <input type="text" name="valor_debito[]" placeholder="R$ 0,00"  oninput="formatarMoeda(this)" class="input-std">
              </div>
            `;

            div8.innerHTML = `
              <div>
                <label class="label-std">Valor da prestação mensal ${i}</label>
                <input type="text" name="valor_prestacao[]" placeholder="R$ 0,00"  oninput="formatarMoeda(this)" class="input-std">
              </div>
            `; */

            /* aqui entra */

            div9.innerHTML = `
              <div>
                <label class="label-std">Forma de Pagamento ${i}</label>
                <input type="text" name="forma_pgto[]" placeholder="Ex: Boleto" class="input-std">
              </div>
            `;

          /* esse nao */

            /* div10.innerHTML = `
              <div>
                <label class="label-std">Período de carência necessário ${i}</label>
                <input type="text" name="carencia[]" placeholder="Período de carência" class="input-std">
              </div>
            `;

            div11.innerHTML = `
              <div>
                <label class="label-std">Disponível para quitação ${i}</label>
                <input type="text" name="quitacao[]" placeholder="R$ 0,00" oninput="formatarMoeda(this)" class="input-std">
              </div>
            `;

            div12.innerHTML = `
              <div>
                <label class="label-std">Disponível para consignação ${i}</label>
                <input type="text" name="consignacao[]" placeholder="R$ 0,00" oninput="formatarMoeda(this)" class="input-std">
              </div>
            `;

            div13.innerHTML = `
              <div>
                <label class="label-std">Valor para entrada ${i}</label>
                <input type="text" name="entrada[]" placeholder="R$ 0,00" oninput="formatarMoeda(this)" class="input-std">
              </div>
            `; */

         /* ================================================
                            aqui ja entra
            ================================================= */

            div14.innerHTML =`
              <label class="block text-sm font-bold text-gray-800">O Réu ${i} já foi citado?</label>
              <div class="mt-2 flex gap-4">
                <label class="flex items-center">
                  <input type="radio" name="reu_citado_${i}" value="sim" onclick="toggleDefesaReu(${i}, false)" class="mr-2" checked> Sim
                </label>
                <label class="flex items-center">
                  <input type="radio" name="reu_citado_${i}" value="nao" onclick="toggleDefesaReu(${i}, true)" class="mr-2"> Não
                </label>
              </div>

              <div id="blocoDefesa_${i}" class="hidden mt-4 p-3 bg-white rounded border border-blue-200">
                <label class="block text-xs font-bold text-gray-600 mb-2 uppercase">Momento da Defesa:</label>
                <div class="flex gap-6">
                  <label class="flex items-center text-sm">
                    <input type="radio" name="momento_defesa_${i}" value="Defesa antes da citação" class="mr-2"> Antes da citação
                  </label>
                  <label class="flex items-center text-sm">
                    <input type="radio" name="momento_defesa_${i}" value="Defesa depois da citação" class="mr-2"> Depois da citação
                  </label>
                </div>
              </div>
            `;


            containerReus.appendChild(div1);
            containerCDAForm.appendChild(div2);
            containerTipoAcao.appendChild(div3);
            containerValorCausa.appendChild(div4);
            containerHonorarios.appendChild(div5);
            containerParcelasPg.appendChild(div6);
            //containerValorDebito.appendChild(div7);
            //containerPrest.appendChild(div8);
            containerFormaPgto.appendChild(div9);
            //containerCarencia.appendChild(div10);
            //containerQuit.appendChild(div11);
            //containerConsig.appendChild(div12);
            //containerEntrada.appendChild(div13);
            containerReuCitado.appendChild(div14);

          } 
        }else{
          div1.innerHTML = '';
          div2.innerHTML = '';
          div3.innerHTML = '';
          div4.innerHTML = '';
          div5.innerHTML = '';
          div6.innerHTML = '';
          //div7.innerHTML = '';
          //div8.innerHTML = '';
          div9.innerHTML = '';
          //div10.innerHTML = '';
         // div11.innerHTML = '';
          //div12.innerHTML = '';
          //div13.innerHTML = '';
          div14.innerHTML = '';
        }
      }

      // 3. Envio do Formulário
      function handleFiscalSubmit(e) {
        e.preventDefault();
        const btn = document.getElementById('btnSubmit');
        const status = document.getElementById('statusMsg');
        const form = e.target;
        
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processando...';
        status.innerText = '';

        // 1. Coleta de arrays simples (Processos e CDAs)
        const listaProcessos = Array.from(document.getElementsByName('processos[]')).map(i => i.value.trim()).filter(v => v !== "");
        const listaCdas = Array.from(document.getElementsByName('cdas[]')).map(i => i.value.trim()).filter(v => v !== "");

        // 2. Coleta de dados dos Réus (Informações repetitivas por Réu)
        const qtdReus = parseInt(document.getElementById('qtdReu').value) || 0;
        const reusData = [];

        for (let i = 1; i <= qtdReus; i++) {
          // Captura os valores de cada réu pelo nome do array
          // Usamos o index [i-1] para parear os dados corretamente
          const nome = document.getElementsByName('reus_nomes[]')[i-1]?.value || "";
          const gratuidade = document.getElementsByName('reus_gratuidade[]')[i-1]?.checked || false;
          const cdaForm = document.getElementsByName('numero_CDAForm[]')[i-1]?.value || "";
          const acao = document.getElementsByName('tipo_acao[]')[i-1]?.value || "";
          
          // Captura e limpa valores financeiros por réu
          const valorCausaRaw = document.getElementsByName('valor_causa[]')[i-1]?.value || "0";
          const honorariosRaw = document.getElementsByName('honorarios[]')[i-1]?.value || "0";
          //const debitoRaw = document.getElementsByName('valor_debito[]')[i-1]?.value || "0";
          const prestacaoRaw = document.getElementsByName('valor_prestacao[]')[i-1]?.value || "0";

          // Captura rádio de citação (dinâmico por ID de réu)
          const citado = document.querySelector(`input[name="reu_citado_${i}"]:checked`)?.value;
          const momentoDefesa = document.querySelector(`input[name="momento_defesa_${i}"]:checked`)?.value || "N/A";

          reusData.push({
            nome: nome,
            gratuidade: gratuidade,
            cdaForm: cdaForm,
            acao: acao,
            valorCausa: valorCausaRaw.replace(/[R\$\s\.]/g, '').replace(',', '.'),
            honorarios: honorariosRaw.replace(/[R\$\s\.]/g, '').replace(',', '.'),
            parcelasPagas: document.getElementsByName('parcelas_pagas[]')[i-1]?.value || "",
            //valorDebito: debitoRaw.replace(/[R\$\s\.]/g, '').replace(',', '.'),
            //valorPrestacao: prestacaoRaw.replace(/[R\$\s\.]/g, '').replace(',', '.'),
            formaPgto: document.getElementsByName('forma_pgto[]')[i-1]?.value || "",
            //carencia: document.getElementsByName('carencia[]')[i-1]?.value || "",
            //quitacao: (document.getElementsByName('quitacao[]')[i-1]?.value || "0").replace(/[R\$\s\.]/g, '').replace(',', '.'),
            //consignacao: (document.getElementsByName('consignacao[]')[i-1]?.value || "0").replace(/[R\$\s\.]/g, '').replace(',', '.'),
            //entradaDisponivel: (document.getElementsByName('entrada[]')[i-1]?.value || "0").replace(/[R\$\s\.]/g, '').replace(',', '.'),
            citado: citado,
            momentoDefesa: momentoDefesa
          });
        }

        // 3. Montagem do Objeto Final
        const dados = {
          tipo_pessoa: form.tipo_pessoa.value,
          nome: form.nome.value,
          nacionalidade: form.nacionalidade.value,
          endereco: form.endereco.value,
          numero: form.numero.value,
          bairro: form.bairro.value,
          cidade: form.cidade.value,
          uf: form.uf.value,
          cep: form.cep.value,
          estado_civil: form.estado_civil.value,
          cpf: form.cpf.value,
          identidade: form.identidade.value,
          profissao: form.profissao.value,
          email: form.email.value,
          telefone: form.telefone.value,
          
          // Listas gerais
          processos: listaProcessos,
          cdas: listaCdas,
          
          // Array de Objetos de Réus (muito mais fácil de tratar no GS)
          dadosReus: reusData,
          
          // Resumo dos fatos (Textarea)
          fatos: document.querySelector('#fatos textarea').value,

          // Financeiro Geral do Contrato (Limpo)
          valorTotal: form.valor_total.value.replace(/[R\$\s\.]/g, '').replace(',', '.'),
          valorEntrada: form.valor_entrada.value.replace(/[R\$\s\.]/g, '').replace(',', '.'),
          dataEntrada: form.data_entrada.value,
          diaVencimento: form.dia_vencimento.value,
          qtdParcelas: form.qtd_parcelas.value
        };

        // 4. Execução no Apps Script
        google.script.run
          .withSuccessHandler((links) => {
            btn.innerHTML = 'DOCUMENTOS GERADOS!';
            btn.classList.replace('bg-green-600', 'bg-blue-600');
            
            // Mostra os dois links para o usuário
            status.innerHTML = `
              <div class="flex flex-col gap-2 mt-4">
                <a href="${links.contrato}" target="_blank" class="text-blue-600 underline font-bold">
                  <i class="fa-solid fa-file-contract"></i> Abrir Contrato
                </a>
                <a href="${links.formulario}" target="_blank" class="text-purple-600 underline font-bold">
                  <i class="fa-solid fa-file-lines"></i> Abrir Formulário
                </a>
              </div>
            `;
          })
          .withFailureHandler((err) => {
            btn.disabled = false;
            btn.innerText = 'TENTAR NOVAMENTE';
            status.innerText = 'Erro: ' + err.message;
          })
          .gerarContratoComplexo(dados);
      }
      
    function formatarCPF(cpf) {
      // Remove caracteres não numéricos
      let apenasNumeros = cpf.value.replace(/\D/g, '');

      // Aplica a formatação
      if (apenasNumeros.length <= 11) {
          cpf.value = apenasNumeros.replace(/(\d{3})(\d)/, '$1.$2')
                                    .replace(/(\d{3})(\d)/, '$1.$2')
                                    .replace(/(\d{3})(\d{2})$/, '$1-$2');
      }
    }

    function formatarCNPJ(cnpj) {
      // Remove caracteres não numéricos
      let apenasNumeros = cnpj.value.replace(/\D/g, '');

      // Aplica a formatação
      if (apenasNumeros.length <= 14) {
          cnpj.value = apenasNumeros.replace(/(\d{2})(\d)/, '$1.$2')
                                    .replace(/(\d{3})(\d)/, '$1.$2')
                                    .replace(/(\d{3})(\d)/, '$1/$2')
                                    .replace(/(\d{4})(\d{2})$/, '$1-$2');
      }
    }

    function formatarTelefone(telefone) {
      // Remove caracteres não numéricos
      let apenasNumeros = telefone.value.replace(/\D/g, '');

      // Aplica a formatação
      if (apenasNumeros.length > 0) {
          if (apenasNumeros.length <= 10) {
              // Formato: (xx) xxxx-xxxx
              telefone.value = apenasNumeros.replace(/(\d{2})(\d{4})(\d)/, '($1) $2-$3');
          } 
          if (apenasNumeros.length === 11) {
              // Formato: (xx) xxxxx-xxxx
              telefone.value = apenasNumeros.replace(/(\d{2})(\d{5})(\d)/, '($1) $2-$3');
          }
      } else {
          telefone.value = ''; // Limpa o campo se não houver números
      }
    }

    // Seleciona o formulário e os botões
    const form = document.getElementById('contractForm');
    const btnSubmit = document.getElementById('btnSubmit');
    const statusMsg = document.getElementById('statusMsg');

    // Escuta o evento de reset do formulário
    form.addEventListener('reset', function() {
      // 1. Reabilita o botão para novo uso
      btnSubmit.disabled = false;
      
      // 2. Volta o texto original
      btnSubmit.innerText = 'GERAR CONTRATO';
      
      // 3. Restaura a cor verde original
      btnSubmit.classList.remove('bg-blue-600');
      btnSubmit.classList.add('bg-green-600');
      
      // 4. Limpa a mensagem de sucesso e links anteriores
      statusMsg.innerHTML = '';
      
      // 5. Limpa os campos dinâmicos de Processos (oculta o container)
      toggleProcessos(false);

      // 6. Limpa os campos dinâmicos de CDAs
      // Como o reset limpa o valor do input "qtdCdas", chamamos a função 
      // para que ela limpe o container automaticamente.
      document.getElementById('containerCDAs').innerHTML = '';
      document.getElementById('containerReus').innerHTML = '';
      document.getElementById('containerCDAForm').innerHTML = '';
      document.getElementById('containerTipoAcao').innerHTML = '';
      document.getElementById('containerValorCausa').innerHTML = '';
      document.getElementById('containerHonorarios').innerHTML = '';
      document.getElementById('containerParcelasPg').innerHTML = '';
      document.getElementById('containerValorDebito').innerHTML = '';
      document.getElementById('containerPrest').innerHTML = '';
      document.getElementById('containerFormaPgto').innerHTML = '';
      document.getElementById('containerCarencia').innerHTML = '';
      document.getElementById('containerQuit').innerHTML = '';
      document.getElementById('containerConsig').innerHTML = '';
      document.getElementById('containerEntrada').innerHTML = '';
      document.getElementById('containerReuCitado').innerHTML = '';
      
      // Caso queira garantir que o rádio de pessoa física volte a ser o padrão visualmente:
      toggleTipoPessoa('pf');
    });
    </script>
  </body>
</html>
