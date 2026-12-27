const blogPosts = [
    {
        id: "conta-bloqueada-pela-justica",
        category: "Direito Cível",
        title: "Conta bloqueada pela Justiça: quais valores são protegidos e como pedir a liberação",
        excerpt: "Salário, poupança e reserva podem ser protegidos do bloqueio judicial. Veja os limites, as exceções, o prazo de 5 dias úteis e o que provar.",
        date: "2026-12-26",
        dateDisplay: "26 Dez, 2026",
        readTime: "14 min leitura",
        url: "conta-bloqueada-pela-justica/",
        iconClass: "a-card-banner-direito-civel",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="16" x2="6.01" y2="16"/></svg>'
    },

    {
        id: "recebi-citacao-cobranca-execucao",
        category: "Direito Cível",
        title: "Recebi uma citação de cobrança ou execução: e agora?",
        excerpt: "Recebeu citação por dívida? Veja como conferir se é verdadeira, identificar o tipo de processo, saber quando o prazo começa e quais são as opções.",
        date: "2026-12-26",
        dateDisplay: "26 Dez, 2026",
        readTime: "14 min leitura",
        url: "recebi-citacao-cobranca-execucao/",
        iconClass: "a-card-banner-direito-civel",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>'
    },

    {
        id: "bateram-no-meu-carro-nao-quer-pagar",
        category: "Direito Cível",
        title: "Bateram no meu carro e o outro motorista não quer pagar: o que fazer?",
        excerpt: "Bateram no seu carro e o outro motorista não quer pagar? Veja quais provas reunir, de quem cobrar, o que pedir e quando usar o Juizado Especial.",
        date: "2026-12-26",
        dateDisplay: "26 Dez, 2026",
        readTime: "14 min leitura",
        url: "bateram-no-meu-carro-nao-quer-pagar/",
        iconClass: "a-card-banner-direito-civel",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>'
    },

    {
        id: "prisao-pensao-alimenticia",
        category: "Direito de Família",
        title: "Prisão por dívida de pensão alimentícia: quando ela pode acontecer, o que pode ser alegado e quais são as alternativas",
        excerpt: "Quantos meses de atraso permitem a prisão por pensão alimentícia, o que o devedor pode alegar, como a prisão termina e quais caminhos existem além dela.",
        date: "2026-12-10",
        dateDisplay: "10 Dez, 2026",
        readTime: "11 min leitura",
        url: "prisao-pensao-alimenticia/",
        iconClass: "a-card-banner-direito-familia",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>'
    },

    {
        id: "whatsapp-banido",
        category: "Direito Cível",
        title: "Meu número do WhatsApp foi banido: o que fazer e quando dá para pedir a reativação na Justiça",
        excerpt: "Seu número foi banido do WhatsApp? Veja como pedir a análise, o que a plataforma precisa provar e quando cabe ação para reativar a conta e pedir indenização.",
        date: "2026-12-04",
        dateDisplay: "4 Dez, 2026",
        readTime: "10 min leitura",
        url: "whatsapp-banido/",
        iconClass: "a-card-banner-direito-civel",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>'
    },

    {
        id: "conta-instagram-facebook-desativada",
        category: "Direito Cível",
        title: "Conta do Instagram ou do Facebook desativada: como contestar e quando dá para pedir o perfil de volta na Justiça",
        excerpt: "Teve a conta do Instagram ou do Facebook suspensa ou desativada? Veja como contestar, o que a Meta precisa provar e quando pedir o perfil de volta na Justiça.",
        date: "2026-12-04",
        dateDisplay: "4 Dez, 2026",
        readTime: "9 min leitura",
        url: "conta-instagram-facebook-desativada/",
        iconClass: "a-card-banner-direito-civel",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>'
    },

    {
        id: "condominio-atrasado",
        category: "Direito Imobiliário",
        title: "Condomínio atrasado: o que acontece, o que o condomínio pode fazer e quando o imóvel vai a leilão",
        excerpt: "Atrasou o condomínio? Veja como funciona a cobrança, quando o imóvel pode ir a leilão, o que o condomínio não pode fazer e como negociar.",
        date: "2026-11-27",
        dateDisplay: "27 Nov, 2026",
        readTime: "12 min leitura",
        url: "condominio-atrasado/",
        iconClass: "a-card-banner-direito-imobiliario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
    },

    {
        id: "airbnb-condominio-aluguel-temporada",
        category: "Direito Imobiliário",
        title: "Airbnb em condomínio: o condomínio pode proibir o aluguel por temporada?",
        excerpt: "Veja o que o STJ decidiu em 2026 sobre Airbnb em condomínio, o que ainda depende do Tema 1.443 e como saber se no seu prédio é permitido.",
        date: "2026-11-27",
        dateDisplay: "27 Nov, 2026",
        readTime: "12 min leitura",
        url: "airbnb-condominio-aluguel-temporada/",
        iconClass: "a-card-banner-direito-imobiliario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
    },

    {
        id: "revisao-emprestimo-pessoal",
        category: "Direito Bancário",
        title: "Revisão de empréstimo pessoal: como saber se os juros do seu contrato podem ser discutidos",
        excerpt: "Revisão de empréstimo pessoal: como achar a modalidade certa, comparar a taxa com a média do Banco Central e o que o STJ ainda vai decidir sobre juros.",
        date: "2026-11-13",
        dateDisplay: "13 Nov, 2026",
        readTime: "12 min leitura",
        url: "revisao-emprestimo-pessoal/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },

    {
        id: "margem-extrapolada-inss",
        category: "Direito Bancário",
        title: "Margem extrapolada no INSS: o que significa e como resolver",
        excerpt: "Margem extrapolada no INSS indica descontos acima do limite permitido. Veja por que acontece, o que muda nos contratos e como resolver.",
        date: "2026-11-10",
        dateDisplay: "10 Nov, 2026",
        readTime: "6 min leitura",
        url: "margem-extrapolada-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },

    {
        id: "black-friday-direitos-do-consumidor",
        category: "Direito Cível",
        title: "Compras na Black Friday: produto não entregue, arrependimento e propaganda enganosa",
        excerpt: "Comprou na Black Friday e o produto não chegou, veio errado ou o desconto era falso? Veja seus direitos, os prazos e como reclamar.",
        date: "2026-11-10",
        dateDisplay: "10 Nov, 2026",
        readTime: "7 min leitura",
        url: "black-friday-direitos-do-consumidor/",
        iconClass: "a-card-banner-direito-civel",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
    },

    {
        id: "consignado-nao-aparece-meu-inss",
        category: "Direito Bancário",
        title: "Empréstimo consignado não aparece para autorizar no Meu INSS: o que fazer",
        excerpt: "A proposta de consignado não aparece no Meu INSS para autorizar? Veja as causas mais comuns, como resolver cada uma e o prazo de 5 dias.",
        date: "2026-11-10",
        dateDisplay: "10 Nov, 2026",
        readTime: "6 min leitura",
        url: "consignado-nao-aparece-meu-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },

    {
        id: "reajuste-plano-de-saude-59-anos",
        category: "Direito Cível",
        title: "Reajuste do plano de saúde aos 59 anos: quando é abusivo e como pedir a revisão",
        excerpt: "O plano de saúde pode aumentar aos 59 anos, mas dentro de limites. Veja as regras da ANS, o que o STJ decidiu e como pedir a revisão.",
        date: "2026-11-10",
        dateDisplay: "10 Nov, 2026",
        readTime: "7 min leitura",
        url: "reajuste-plano-de-saude-59-anos/",
        iconClass: "a-card-banner-direito-civel",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>'
    },

    {
        id: "divorcio-em-cartorio",
        category: "Direito de Família",
        title: "Divórcio em cartório: passo a passo, documentos e custos",
        excerpt: "O divórcio em cartório é feito por escritura, sem processo, quando há acordo. Veja quem pode fazer, os documentos, as etapas e os custos.",
        date: "2026-11-10",
        dateDisplay: "10 Nov, 2026",
        readTime: "7 min leitura",
        url: "divorcio-em-cartorio/",
        iconClass: "a-card-banner-direito-familia",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>'
    },

    {
        id: "multa-rescisoria-aluguel",
        category: "Direito Imobiliário",
        title: "Multa por sair antes do fim do aluguel: como calcular e quando ela não é devida",
        excerpt: "Veja como calcular a multa por devolver o imóvel antes do prazo, com exemplos, quando ela não é devida e quando o valor pode ser reduzido.",
        date: "2026-10-19",
        dateDisplay: "19 Out, 2026",
        readTime: "10 min leitura",
        url: "multa-rescisoria-aluguel/",
        iconClass: "a-card-banner-direito-imobiliario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
    },

    {
        id: "seguro-fianca-aluguel",
        category: "Direito Imobiliário",
        title: "Seguro fiança no aluguel: o que cobre, quem paga e o que acontece no fim do contrato",
        excerpt: "O seguro fiança protege o proprietário, não o inquilino. Veja o que a apólice cobre, quem paga, quando há devolução e o que muda no fim do aluguel.",
        date: "2026-10-19",
        dateDisplay: "19 Out, 2026",
        readTime: "13 min leitura",
        url: "seguro-fianca-aluguel/",
        iconClass: "a-card-banner-direito-imobiliario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
    },

    {
        id: "devolucao-caucao-vistoria-saida",
        category: "Direito Imobiliário",
        title: "Devolução da caução e vistoria de saída: o que o proprietário pode descontar",
        excerpt: "Veja o que o proprietário pode descontar da caução na vistoria de saída, como o valor deve ser corrigido e o que fazer se ele não devolver.",
        date: "2026-10-19",
        dateDisplay: "19 Out, 2026",
        readTime: "10 min leitura",
        url: "devolucao-caucao-vistoria-saida/",
        iconClass: "a-card-banner-direito-imobiliario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
    },

    {
        id: "financiamento-imovel-atrasado-leilao",
        category: "Direito Imobiliário",
        title: "Financiamento de imóvel atrasado: quando o imóvel vai a leilão e até quando dá para evitar",
        excerpt: "Atrasou o financiamento da casa? Veja cada etapa até o leilão, os prazos da Lei 9.514, até quando dá para pagar e o que acontece com a dívida.",
        date: "2026-10-19",
        dateDisplay: "19 Out, 2026",
        readTime: "10 min leitura",
        url: "financiamento-imovel-atrasado-leilao/",
        iconClass: "a-card-banner-direito-imobiliario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
    },

    {
        id: "banco-pode-descontar-salario-para-pagar-divida",
        category: "Direito Bancário",
        title: "O banco pode descontar todo o salário ou benefício para pagar dívida?",
        excerpt: "Saiba quando o banco pode descontar salário ou benefício para pagar dívida, o que a autorização exige, como cancelar o débito e o que a Justiça permite.",
        date: "2026-10-14",
        dateDisplay: "14 Out, 2026",
        readTime: "8 min leitura",
        url: "banco-pode-descontar-salario-para-pagar-divida/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },

    {
        id: "divida-prescrita-banco-pode-cobrar",
        category: "Direito Bancário",
        title: "Dívida prescrita: o banco ainda pode cobrar e negativar?",
        excerpt: "Descubra se a sua dívida com o banco já prescreveu, por quanto tempo o nome pode ficar negativado e o que o banco ainda pode fazer depois do prazo.",
        date: "2026-10-14",
        dateDisplay: "14 Out, 2026",
        readTime: "8 min leitura",
        url: "divida-prescrita-banco-pode-cobrar/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },

    {
        id: "margem-consignavel-inss",
        category: "Direito Bancário",
        title: "Margem consignável do INSS: o que é e como consultar",
        excerpt: "Consulte a margem consignável do INSS no Meu INSS e entenda quanto do benefício pode ir para empréstimo e cartão, o que entra no cálculo e os limites.",
        date: "2026-10-14",
        dateDisplay: "14 Out, 2026",
        readTime: "6 min leitura",
        url: "margem-consignavel-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },

    {
        id: "desconto-associacao-sindicato-beneficio-inss",
        category: "Direito Bancário",
        title: "Desconto de associação ou sindicato no benefício do INSS: como identificar e pedir a devolução",
        excerpt: "Identifique o desconto de associação ou sindicato no benefício do INSS, entenda por que não é consignado nem RMC e veja como pedir a devolução.",
        date: "2026-10-14",
        dateDisplay: "14 Out, 2026",
        readTime: "7 min leitura",
        url: "desconto-associacao-sindicato-beneficio-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },

    {
        id: "o-que-e-rmc-inss",
        category: "Direito Bancário",
        title: "O que é RMC no INSS (Reserva de Margem Consignável)",
        excerpt: "Entenda o que é RMC no INSS: a parte do benefício reservada ao cartão de crédito consignado. Veja como achar no extrato e o que conferir.",
        date: "2026-10-05",
        dateDisplay: "5 Out, 2026",
        readTime: "4 min leitura",
        url: "o-que-e-rmc-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="16" x2="6.01" y2="16"/></svg>'
    },

    {
        id: "bloquear-beneficio-inss-emprestimo-consignado",
        category: "Direito Bancário",
        title: "Como bloquear o benefício do INSS para empréstimo consignado",
        excerpt: "Bloqueie o benefício do INSS para empréstimo consignado pelo Meu INSS, sem sair de casa. Veja o passo a passo e como desbloquear depois.",
        date: "2026-10-05",
        dateDisplay: "5 Out, 2026",
        readTime: "5 min leitura",
        url: "bloquear-beneficio-inss-emprestimo-consignado/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>'
    },

    {
        id: "emprestimo-consignado-nao-reconhecido-inss",
        category: "Direito Bancário",
        title: "Empréstimo consignado que não reconheço no INSS: o que fazer",
        excerpt: "Encontrou no INSS um empréstimo consignado que não reconhece? Veja como confirmar, pedir a exclusão, guardar provas e evitar erros.",
        date: "2026-10-05",
        dateDisplay: "5 Out, 2026",
        readTime: "7 min leitura",
        url: "emprestimo-consignado-nao-reconhecido-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
    },

    {
        id: "como-cancelar-cartao-consignado",
        category: "Direito Bancário",
        title: "Como cancelar o cartão consignado (RMC ou RCC)",
        excerpt: "Cancele o cartão consignado (RMC ou RCC) sem perder provas: o que pedir ao banco antes, como quitar o saldo e quando o desconto para.",
        date: "2026-10-05",
        dateDisplay: "5 Out, 2026",
        readTime: "6 min leitura",
        url: "como-cancelar-cartao-consignado/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="16" x2="6.01" y2="16"/></svg>'
    },

    {
        id: "refinanciamento-portabilidade-consignado-inss",
        category: "Direito Bancário",
        title: "Refinanciamento e portabilidade de consignado: como identificar no extrato",
        excerpt: "Descubra se o seu consignado foi refinanciado ou levado para outro banco: os campos do extrato do INSS que mostram a troca de contrato.",
        date: "2026-10-05",
        dateDisplay: "5 Out, 2026",
        readTime: "6 min leitura",
        url: "refinanciamento-portabilidade-consignado-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>'
    },

    {
        id: "o-que-e-med-pix",
        category: "Direito Bancário",
        title: "O que é o MED do Pix e qual o prazo para pedir a devolução",
        excerpt: "Saiba o que é o MED do Pix, como pedir a devolução no aplicativo do banco e o prazo de 80 dias para contestar uma transferência por golpe.",
        date: "2026-10-05",
        dateDisplay: "5 Out, 2026",
        readTime: "4 min leitura",
        url: "o-que-e-med-pix/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    },

    {
        id: "golpe-falsa-central-de-atendimento",
        category: "Direito Bancário",
        title: "Golpe da falsa central de atendimento: quando o banco responde",
        excerpt: "Caiu no golpe da falsa central de atendimento? Veja o que fazer agora, quando o banco responde pelo prejuízo e quais provas reunir.",
        date: "2026-10-05",
        dateDisplay: "5 Out, 2026",
        readTime: "6 min leitura",
        url: "golpe-falsa-central-de-atendimento/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    },

    {
        id: "parcelas-atrasadas-financiamento-veiculo",
        category: "Direito Bancário",
        title: "Parcelas atrasadas do financiamento de veículo: quando o banco pode pedir a busca e apreensão",
        excerpt: "Atrasou parcelas do financiamento de veículo? Veja a partir de quando o banco pode pedir a busca e apreensão e o que fazer antes disso.",
        date: "2026-10-05",
        dateDisplay: "5 Out, 2026",
        readTime: "6 min leitura",
        url: "parcelas-atrasadas-financiamento-veiculo/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },

    {
        id: "o-que-e-rcc-inss",
        category: "Direito Bancário",
        title: "O que é RCC no INSS (Reserva de Cartão Consignado)",
        excerpt: "RCC é a Reserva de Cartão Consignado: a parte do benefício do INSS reservada para pagar o cartão consignado de benefício. Veja como achar no extrato.",
        date: "2026-10-05",
        dateDisplay: "5 Out, 2026",
        readTime: "4 min leitura",
        url: "o-que-e-rcc-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="16" x2="6.01" y2="16"/></svg>'
    },

    {
        id: "divida-de-bets",
        category: "Direito Bancário",
        title: "Dívida de bets: o que o banco pode cobrar e o que discutir",
        excerpt: "Dívida de bets com o banco continua valendo? Entenda o art. 815 do Código Civil, o superendividamento, o Pix crédito e o que muda com a proibição das bets.",
        date: "2026-10-01",
        dateDisplay: "1 Out, 2026",
        readTime: "15 min leitura",
        url: "divida-de-bets/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },

    {
        id: "emprestimo-feito-por-golpista",
        category: "Direito Bancário",
        title: "Empréstimo feito por golpista: quando o banco responde",
        excerpt: "Empréstimo feito por golpista: quando a dívida é cancelada, se é preciso devolver o valor creditado e como provar que a operação fugiu do seu perfil.",
        date: "2026-09-28",
        dateDisplay: "28 Set, 2026",
        readTime: "14 min leitura",
        url: "emprestimo-feito-por-golpista/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
    },

    {
        id: "cobranca-indevida-cesta-de-servicos",
        category: "Direito Bancário",
        title: "Cobrança indevida de cesta de serviços na conta bancária",
        excerpt: "Cobrança indevida de cesta de serviços: quando o banco pode cobrar, como provar, como pedir a devolução e o que muda na conta de benefício do INSS.",
        date: "2026-09-28",
        dateDisplay: "28 Set, 2026",
        readTime: "13 min leitura",
        url: "cobranca-indevida-cesta-de-servicos/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },

    {
        id: "clausulas-abusivas-contrato-de-locacao",
        category: "Direito Imobiliário",
        title: "Cláusulas abusivas no contrato de aluguel: o que é nulo e o que vale",
        excerpt: "Multa integral, fiador e caução juntos, taxa de contrato, pintura nova: veja quais cláusulas do aluguel a lei anula, quais valem e o que fazer.",
        date: "2026-09-28",
        dateDisplay: "28 Set, 2026",
        readTime: "15 min leitura",
        url: "clausulas-abusivas-contrato-de-locacao/",
        iconClass: "a-card-banner-direito-imobiliario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>'
    },

    {
        id: "distrato-imovel-na-planta",
        category: "Direito Imobiliário",
        title: "Distrato de imóvel na planta: quanto se recebe de volta",
        excerpt: "Quer desistir de um imóvel na planta? Veja o que a Lei do Distrato permite reter, em quanto tempo o dinheiro volta e como funciona no Minha Casa Minha Vida.",
        date: "2026-09-25",
        dateDisplay: "25 Set, 2026",
        readTime: "12 min leitura",
        url: "distrato-imovel-na-planta/",
        iconClass: "a-card-banner-direito-imobiliario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>'
    },

    {
        id: "acao-de-despejo",
        category: "Direito Imobiliário",
        title: "Ação de despejo: quando cabe e como funciona o processo",
        excerpt: "Inquilino não paga ou o contrato acabou e ele não sai? Entenda quando cabe ação de despejo, como funciona a liminar e o que locador e inquilino devem saber.",
        date: "2026-09-25",
        dateDisplay: "25 Set, 2026",
        readTime: "9 min leitura",
        url: "acao-de-despejo/",
        iconClass: "a-card-banner-direito-imobiliario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>'
    },

    {
        id: "conta-aberta-documento-falso",
        category: "Direito Bancário",
        title: "Conta aberta com documento falso: o que exigir do banco",
        excerpt: "Conta aberta com documento falso: como localizar o registro no Registrato, o que exigir do banco antes de encerrar a conta e quando a instituição responde.",
        date: "2026-09-20",
        dateDisplay: "20 Set, 2026",
        readTime: "9 min leitura",
        url: "conta-aberta-com-documento-falso/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },
    {
        id: "busca-apreensao",
        category: "Direito Bancário",
        title: "Busca e apreensão de veículo: o que fazer ao ser citado",
        excerpt: "Foi citado em ação de busca e apreensão de veículo? Entenda os prazos legais, o que é purgar a mora e quando contestar faz sentido no seu caso.",
        date: "2026-09-17",
        dateDisplay: "17 Set, 2026",
        readTime: "7 min leitura",
        url: "busca-e-apreensao-veiculo/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },
    {
        id: "revisional-financiamento",
        category: "Direito Bancário",
        title: "Juros de financiamento de veículo: o que pode ser revisto?",
        excerpt: "Entenda o que uma revisional de financiamento de veículo pode discutir: juros, tarifas, seguro e encargos, e o que a ação não resolve na prática.",
        date: "2026-09-12",
        dateDisplay: "12 Set, 2026",
        readTime: "8 min leitura",
        url: "revisional-financiamento-veiculo/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },
    {
        id: "extrato-consignado",
        category: "Direito Bancário",
        title: "Extrato de empréstimo consignado do INSS: como consultar, emitir e ler",
        excerpt: "Como emitir o extrato de empréstimo consignado do INSS (HISCON) e o que cada campo significa: contratos, margem, refinanciamentos e descontos.",
        date: "2026-09-12",
        dateDisplay: "12 Set, 2026",
        readTime: "8 min leitura",
        url: "extrato-emprestimo-consignado-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>'
    },
    {
        id: "churning-consignado",
        category: "Direito Bancário",
        title: "Empréstimo consignado que nunca termina: entenda o churning",
        excerpt: "Refinanciamento sucessivo pode transformar um consignado em dívida sem fim. Entenda como identificar churning no extrato do INSS e o que a lei diz.",
        date: "2026-09-03",
        dateDisplay: "3 Set, 2026",
        readTime: "6 min leitura",
        url: "churning-consignado-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
    },
    {
        id: "golpe-do-pix",
        category: "Direito Bancário",
        title: "Golpe do Pix: o que fazer, como funciona o MED e quando o banco responde",
        excerpt: "Os prazos reais do MED, o que o mecanismo do Banco Central não cobre e em que situações a Justiça reconhece a responsabilidade do banco.",
        date: "2026-09-01",
        dateDisplay: "1 Set, 2026",
        readTime: "10 min leitura",
        url: "golpe-do-pix-o-que-fazer/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    },
    {
        id: "rmc-rcc-inss",
        category: "Direito Bancário",
        title: "RMC e RCC no INSS: o que são e como identificar o desconto",
        excerpt: "Entenda o que é RMC, como ela difere do RCC, por que o desconto no benefício do INSS não acaba e quais documentos verificar antes de agir.",
        date: "2026-08-31",
        dateDisplay: "31 Ago, 2026",
        readTime: "8 min leitura",
        url: "rmc-rcc-inss/",
        iconClass: "a-card-banner-direito-bancario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="16" x2="6.01" y2="16"/></svg>'
    },
    {
        id: "erro-medico",
        category: "Direito Cível",
        title: "Erro médico: como agir e quais são os direitos do paciente?",
        excerpt: "O erro médico pode causar danos irreparáveis. Entenda como comprovar negligência ou imperícia e quais as formas de reparação civil e indenizatória disponíveis.",
        date: "2026-06-29",
        dateDisplay: "29 Jun, 2026",
        readTime: "5 min leitura",
        url: "erro-medico-direitos-paciente/",
        iconClass: "a-card-banner-direito-civel",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
    },
    {
        id: "contrato-imovel",
        category: "Direito Imobiliário",
        title: "Contrato de Compra e Venda de Imóveis: Cuidados Essenciais",
        excerpt: "A compra de um imóvel envolve riscos altos. Saiba quais cláusulas verificar, que certidões exigir e como garantir a segurança jurídica do negócio.",
        date: "2026-06-25",
        dateDisplay: "25 Jun, 2026",
        readTime: "4 min leitura",
        url: "contrato-compra-venda-imovel-cuidados/",
        iconClass: "a-card-banner-direito-imobiliario",
        svgIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
    }
];
