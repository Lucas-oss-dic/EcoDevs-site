// 1. Objeto com os fatores de emissão de CO2 e taxas de conversão
const fatoresEmissao = {
    energiaKwh: 0.085,       // kg CO2 por kWh de energia elétrica
    pcHoras: 0.05,           // kg CO2 por hora de uso de cada computador
    aguaM3: 0.35,            // kg CO2 por m³ de água consumido
    transporteKm: 0.12,      // kg CO2 por km percorrido por aluno/dia
    residuosKg: 1.2,         // kg CO2 por kg de lixo produzido
    papelKg: 1.8             // kg CO2 por kg de papel utilizado
};

// 2. Mapeamento das referências do DOM
const formulario = document.getElementById("formulario");
const elementoResultado = document.getElementById("resultado");
const btnAltoContraste = document.getElementById("btn-alto-contraste");

// 3. Gerenciamento do Modo de Alto Contraste
function aplicarAltoContraste(ativo) {
    if (ativo) {
        document.body.classList.add("alto-contraste");
        btnAltoContraste.setAttribute("aria-pressed", "true");
        localStorage.setItem("altoContraste", "true");
    } else {
        document.body.classList.remove("alto-contraste");
        btnAltoContraste.setAttribute("aria-pressed", "false");
        localStorage.setItem("altoContraste", "false");
    }
}

// Restaura a preferência do usuário ao carregar a página
const contrasteSalvo = localStorage.getItem("altoContraste");
if (contrasteSalvo === "true") {
    aplicarAltoContraste(true);
} else {
    btnAltoContraste.setAttribute("aria-pressed", "false");
}

// Evento do botão de alternância
btnAltoContraste.addEventListener("click", function () {
    const estaAtivo = document.body.classList.contains("alto-contraste");
    aplicarAltoContraste(!estaAtivo);
});

// 4. Função para processar os cálculos da pegada ambiental
function calcularPegadaAmbiental(dados) {
    let emissaoEnergia = dados.energia * fatoresEmissao.energiaKwh;
    let emissaoComputadores = (dados.computadores * dados.horas * 22) * fatoresEmissao.pcHoras;
    let emissaoAgua = dados.agua * fatoresEmissao.aguaM3;
    let emissaoTransporte = (dados.alunos * dados.distancia * dados.dias) * fatoresEmissao.transporteKm;
    let emissaoResiduos = dados.residuos * fatoresEmissao.residuosKg;
    let emissaoPapel = dados.papel * fatoresEmissao.papelKg;

    let totalCO2 = emissaoEnergia + emissaoComputadores + emissaoAgua + emissaoTransporte + emissaoResiduos + emissaoPapel;

    let totalPessoas = dados.alunos + dados.servidores;
    let emissaoPorPessoa = totalPessoas > 0 ? (totalCO2 / totalPessoas) : 0;
    let emissaoPorArea = dados.area > 0 ? (totalCO2 / dados.area) : 0;

    return {
        total: totalCO2,
        porPessoa: emissaoPorPessoa,
        porArea: emissaoPorArea
    };
}

// 5. Captura de eventos do formulário
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const dadosEntrada = {
        alunos: Number(document.getElementById("alunos").value),
        servidores: Number(document.getElementById("servidores").value),
        area: Number(document.getElementById("area").value),
        energia: Number(document.getElementById("energia").value),
        computadores: Number(document.getElementById("computadores").value),
        horas: Number(document.getElementById("horas").value),
        agua: Number(document.getElementById("agua").value),
        distancia: Number(document.getElementById("distancia").value),
        dias: Number(document.getElementById("dias").value),
        residuos: Number(document.getElementById("residuos").value),
        papel: Number(document.getElementById("papel").value)
    };

    let resultado = calcularPegadaAmbiental(dadosEntrada);

    let avaliacao = (resultado.total <= 500) 
        ? "Classificação: Baixo Impacto (Dentro da meta sustentável)" 
        : "Classificação: Alto Impacto (Requer ações de mitigação do GreenCode)";

    elementoResultado.innerHTML = `
        <strong>Resultado da Auditoria GreenCode:</strong><br>
        • Emissão Total da Instituição: <strong>${resultado.total.toFixed(2)} kg de CO₂/mês</strong><br>
        • Média por Pessoa: <strong>${resultado.porPessoa.toFixed(2)} kg CO₂/mês</strong><br>
        • Média por m²: <strong>${resultado.porArea.toFixed(2)} kg CO₂/m²</strong><br><br>
        <em>${avaliacao}</em>
    `;

    console.log("Cálculo realizado com sucesso para a instituição.");
});