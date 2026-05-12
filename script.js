let pacoteSelecionado = null;
    let valorPacote = 0;

    function selecionarPacote(nome, valor, elemento) {
      pacoteSelecionado = nome;
      valorPacote = valor;

      const cards = document.querySelectorAll('.pacote-card');
      cards.forEach(card => card.classList.remove('selecionado'));

      elemento.classList.add('selecionado');
      elemento.querySelector('input').checked = true;
    }

    function formatarMoeda(valor) {
      return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      });
    }

    function calcularTotal() {
      const nomeCliente = document.querySelector('#nomeCliente').value;
      const codigoPromocional = document.querySelector('#codigoPromocional').value.trim().toUpperCase();
      const adicionais = document.querySelectorAll('.adicional:checked');
      const cortesia = Number(document.querySelector('#cortesia').value);

      if (pacoteSelecionado === null) {
        alert('Escolha um pacote antes de calcular.');
        return;
      }

      let total = valorPacote;
      let nomesAdicionais = [];

      adicionais.forEach(function(adicional) {
        total += Number(adicional.value);
        const textoLabel = document.querySelector('label[for="' + adicional.id + '"]').innerText;
        nomesAdicionais.push(textoLabel);
      });

      if (cortesia > 0) {
        total += cortesia;
        const cortesiaTexto = document.querySelector('#cortesia option:checked').text;
        nomesAdicionais.push(cortesiaTexto + ' - R$ 50');
      }

      let desconto = 0;

      if (codigoPromocional === 'VIAJAR10') {
        desconto = total * 0.10;
      }

      total = total - desconto;

      document.querySelector('#resumoCliente').innerText = nomeCliente || '-';
      document.querySelector('#resumoPacote').innerText = pacoteSelecionado + ' - ' + formatarMoeda(valorPacote);
      document.querySelector('#resumoAdicionais').innerText = nomesAdicionais.length > 0 ? nomesAdicionais.join(', ') : 'Nenhum adicional';
      document.querySelector('#resumoDesconto').innerText = formatarMoeda(desconto);
      document.querySelector('#totalFinal').innerText = formatarMoeda(total);
    }