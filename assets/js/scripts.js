// Botões 
const btnSalvar = document.querySelector("#btn-save");
const btnAtualizar = document.querySelector("#btn-update")
const btnDeletar = document.querySelector("#btn-excluir");
const btnFecharMsg = document.querySelector("#close-alert")


// Areas de erro e sucesso das páginas Cadastro e Atualização do Cliente
const listaErro = document.querySelector("#list-error");
const areaMsgErro = document.querySelector("#error-register")
const areaMsgSucesso = document.querySelector('#success-register');
const areaAtualizadoSucesso = document.querySelector('#success-update');


// Formulário 
const form = document.querySelector("#form-client")

// Buscar inputs dos dados do cliente
const nomeInput = document.querySelector("#f-name");
const nascInput = document.querySelector("#f-nasc");
const emailInput = document.querySelector("#f-email");
const telInput = document.querySelector("#f-phone");

// Estado para controlar render da aplicação
const clientes = JSON.parse(localStorage.getItem('clientes')) || [];


// FUNÇÕES

function index() {
    return window.location = '../index.html';
}

function validarEmail(email) {
    const regex = /^[\w.-]{4,32}@[\w]{4,15}\.(com|com.br)$/;

    return regex.test(email);
}

function validarTelefone(tel) {
    const regex = /^[\d]{11,13}$/

    return regex.test(tel);
}

function validarCliente(clienteExistente = null) {
    const erros = [];

    if (!nomeInput.value) erros.push('O campo nome é obrigatório');
    if (!nascInput.value) erros.push('A data de nascimento é obrigatória');
    if (!emailInput.value) erros.push('O campo email é obrigatório');
    if (!telInput.value) erros.push('O campo telefone é obrigatório');

    if(emailInput.value !== '') {
        const validaEmail = validarEmail(emailInput.value);

        if(!validaEmail) {
            erros.push("O formato de email não é permitido. Informe um válido!");
        }
    }

    if(telInput.value !== '') {
        const validaTel = validarTelefone(telInput.value);

        if(!validaTel) {
            erros.push("O formato de telefone não é permitido. Informe um válido!");
        }
    }


    if (erros.length > 0) {
        return { valido: false, erros }
    }

    const cliente = {
        id: clienteExistente ? clienteExistente.id : Date.now(),
        nome: nomeInput.value,
        nascimento: nascInput.value,
        email: emailInput.value,
        telefone: telInput.value
    };

    return { valido: true, cliente };
}


function verificarErros(erros) {
    listaErro.innerHTML = '';

    if (erros.length > 0) {
        erros.forEach(e => {
            const li = document.createElement('li');
            li.textContent = e;
            listaErro.appendChild(li);
        })

        setTimeout(() => {
            areaMsgErro.classList.add('hidden');
        }, 5000);
    }

}


function adicionarNovoCliente(cliente) {
    clientes.unshift(cliente);
    localStorage.setItem('clientes', JSON.stringify(clientes));

    areaMsgSucesso.classList.remove('hidden');

    setTimeout(() => {
        areaMsgSucesso.classList.add('hidden');
        resetarFormulario();
        index();
    }, 3000)

}


function mostrarDadosParaEdicao() {
    const cliente = JSON.parse(localStorage.getItem('clienteEditando'));

    if (!cliente) return;

    nomeInput.value = cliente.nome;
    nascInput.value = cliente.nascimento;
    emailInput.value = cliente.email;
    telInput.value = cliente.telefone;

}


function salvarAlteracoes(cliente) {

    clientes.forEach(c => {
        if (c.id == cliente.id) {
            c.nome = cliente.nome;
            c.nascimento = cliente.nascimento;
            c.email = cliente.email;
            c.telefone = cliente.telefone;
        }

    })

    localStorage.setItem('clientes', JSON.stringify(clientes));

    areaAtualizadoSucesso.classList.remove('hidden');

    setTimeout(() => {
        areaAtualizadoSucesso.classList.add('hidden');
        resetarFormulario();
        index();
    }, 3000);


    return { valido: true };

}


function resetarFormulario() {
    nomeInput.value = '',
        nascInput.value = '',
        emailInput.value = '',
        telInput.value = '',

        nomeInput.focus();
}


function render() {

    const tbody = document.querySelector("#tbody_table-client");

    if (tbody) tbody.innerHTML = "";

    if (clientes.length < 1) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 5;
        td.textContent = "Nenhum cliente cadastrado";

        tr.appendChild(td);

        tbody.appendChild(tr);
    }

    clientes.forEach(c => {
        const tr = document.createElement("tr");
        const tdNome = document.createElement("td");
        const tdNascimento = document.createElement("td");
        const tdEmail = document.createElement("td");
        const tdTelefone = document.createElement("td");
        const tdAcoes = document.createElement("td");

        const [ano, mes, dia] = c.nascimento.split('-')
        const dataPadraoBr = `${dia}/${mes}/${ano}`;

        tdNome.textContent = c.nome;
        tdNascimento.textContent = dataPadraoBr;
        tdEmail.textContent = c.email;
        tdTelefone.textContent = c.telefone;


        const btnEditar = document.createElement('a');
        btnEditar.href = `pages/update.html`;
        btnEditar.textContent = 'Editar';
        btnEditar.classList.add('btn', 'btn-edit', 'btn-secondary');
        btnEditar.type = 'button';
        btnEditar.addEventListener("click", () => {
            localStorage.setItem("clienteEditando", JSON.stringify(c));
        })

        const btnAbriModal = document.createElement("button");
        btnAbriModal.textContent = 'Excluir';
        btnAbriModal.classList.add('btn', 'btn-delete');

        btnAbriModal.addEventListener("click", () => {
            const modal = document.createElement('div');
            modal.classList.add('modal');

            // header
            const headerModal = document.createElement('div');
            headerModal.classList.add('modal-header');
            const titleModal = document.createElement('h3');
            titleModal.textContent = "Atenção!"
            const btnFecharModal = document.createElementNS(
                'http://www.w3.org/2000/svg',
                'svg');
            btnFecharModal.classList.add('close');
            btnFecharModal.setAttribute('xmlns', 'http://www.w3.org/200/svg');
            btnFecharModal.setAttribute('width', '40');
            btnFecharModal.setAttribute('height', '40');
            btnFecharModal.style.cursor = 'pointer';
            btnFecharModal.setAttribute('viewBox', '0 0 640 640');
            btnFecharModal.setAttribute('tabindex', '0');
            btnFecharModal.setAttribute('role', 'button');
            btnFecharModal.setAttribute('aria-label', 'fechar modal');


            const pathIcone = document.createElementNS(
                'http://www.w3.org/2000/svg',
                'path'
            );

            pathIcone.setAttribute('d', "M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z");
            pathIcone.setAttribute('fill', '#333');

            btnFecharModal.appendChild(pathIcone);

            btnFecharModal.setAttribute('type', 'button');
            btnFecharModal.addEventListener('click', () => {
                modal.remove();
            })


            headerModal.appendChild(titleModal);
            headerModal.appendChild(btnFecharModal);

            // body 
            const bodyModal = document.createElement('div');
            bodyModal.classList.add('modal-body');

            const paragrafoModal = document.createElement('p');
            paragrafoModal.textContent = `A ação não poderá ser desfeita, tem certeza que deseja remover ${c.nome} ?`;

            bodyModal.appendChild(paragrafoModal);

            // footer 
            const footerModal = document.createElement('div');
            footerModal.classList.add('modal-footer');
            const btnRemover = document.createElement('button');
            btnRemover.textContent = 'Sim, remover';
            btnRemover.classList.add('btn', 'btn-delete');

            btnRemover.addEventListener("click", () => {
                tr.remove();
                modal.classList.add('hidden');
                const id = c.id;

                clientes.forEach((cliente, i) => {
                    if (cliente.id == id) {
                        clientes.splice(i, 1);
                        localStorage.setItem('clientes', JSON.stringify(clientes));
                    }
                })

                render();

            })

            footerModal.appendChild(btnRemover);

            modal.appendChild(headerModal);
            modal.appendChild(bodyModal);
            modal.appendChild(footerModal);

            document.body.appendChild(modal);

        })


        tdAcoes.style.display = 'flex';
        tdAcoes.style.justifyContent = 'center';
        tdAcoes.style.gap = '.5em';

        tdAcoes.appendChild(btnEditar);
        tdAcoes.appendChild(btnAbriModal);


        tr.appendChild(tdNome);
        tr.appendChild(tdNascimento);
        tr.appendChild(tdEmail);
        tr.appendChild(tdTelefone);
        tr.appendChild(tdAcoes)

        if (tbody) tbody.appendChild(tr);
    });

}



// DISPARO DE EVENTOS
document.addEventListener("DOMContentLoaded", () => {

    if (btnSalvar) {
        btnSalvar.addEventListener("click", (e) => {
            e.preventDefault();

            const resultado = validarCliente();

            if (!resultado.valido) {
                verificarErros(resultado.erros)
                areaMsgErro.classList.remove('hidden');
                return;
            }

            adicionarNovoCliente(resultado.cliente);

        })
    }

    if (btnFecharMsg) {
        btnFecharMsg.addEventListener("click", () => {
            areaMsgErro.classList.add('hidden');
        })

    }

    if (btnAtualizar) {
        mostrarDadosParaEdicao();

        btnAtualizar.addEventListener("click", (e) => {
            e.preventDefault();

            const clienteEditando = JSON.parse(localStorage.getItem('clienteEditando'));
            const resultado = validarCliente(clienteEditando);

            if (!resultado.valido) {
                verificarErros(resultado.erros)
                areaMsgErro.classList.remove('hidden');
                return;
            }

            salvarAlteracoes(resultado.cliente);
        })
    }


    render();

})



