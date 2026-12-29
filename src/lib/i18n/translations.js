/**
 * Interface strings, keyed by locale. CV facts live in $lib/data.js.
 * Placeholders like {n} are replaced by the component.
 */

export const translations = {
	en: {
		meta: {
			title: 'Vitor Figueredo — Tech Lead & Senior Full Stack Developer',
			description:
				'Tech Lead and Senior Full Stack Developer with 9+ years building reliable web systems with Laravel, SvelteKit, React and .NET. Available for remote work.'
		},
		a11y: {
			skip: 'Skip to content',
			primaryNav: 'Main navigation'
		},
		nav: {
			about: 'Approach',
			projects: 'Projects',
			experience: 'Experience',
			blog: 'Writing',
			contact: 'Contact',
			menu: 'Menu',
			close: 'Close',
			resume: 'Résumé'
		},
		theme: { toggle: 'Change theme', system: 'System', light: 'Light', dark: 'Dark' },
		lang: { toggle: 'Mudar para português' },
		hero: {
			title: ['I build systems', 'companies trust.'],
			lead: "Tech Lead in Brasília, 9+ years building. I lead the team behind one of Latin America’s largest public-sector oversight platforms and created a school system signed by 8+ schools.",
			stack: 'Laravel, SvelteKit and React. Open to remote work.',
			ctaContact: 'Get in touch',
			ctaProjects: 'See the work',
			timezone: 'Brasília (UTC−3), overlapping US and European working hours.',
			signLabel: 'Featured projects',
			trocoNote: 'My own app · now on the App Store'
		},
		services: {
			title: 'How I work with your team.',
			lead: 'I work between the people who decide and the people who build: I understand the goal, design the solution and lead the delivery.',
			items: [
				{
					title: 'Lead the team',
					text: 'I coordinate developers, review code and align scope, deadlines and expectations with decision makers.'
				},
				{
					title: 'Build end to end',
					text: 'From database to screen: web and mobile applications ready for production, with automated tests.'
				},
				{
					title: 'Connect what exists',
					text: 'I design how the system is organized and connect legacy systems, APIs and external services.'
				}
			]
		},
		projects: {
			title: 'Built and shipped.',
			lead: 'Plain language first. Open the details for the engineering.',
			details: 'Engineering details',
			stackLabel: 'Technologies',
			article: 'Read how it was built',
			race: {
				title: 'The same search, in real time',
				before: 'MySQL, before',
				after: 'Elasticsearch, now',
				beforeTime: '6 s',
				afterTime: '300 ms',
				replay: 'Run it again'
			},
			sigebraCaption: 'Student learning area: path, progress and next challenge',
			sigebraAlt:
				'Sigebra student home with level, weekly streak, next challenge and learning path (screen in Portuguese)',
			troco: {
				label: 'On the App Store',
				text: 'My own personal finance app. Budgets, transactions and wallet, with import from a screenshot.',
				store: 'Download for iPhone',
				shotsLabel: 'Troco screens',
				shots: ['Summary', 'Transactions', 'Wallet']
			}
		},
		experience: {
			title: 'The road so far.',
			linkedin: 'Full history on LinkedIn',
			eduTitle: 'Education',
			langTitle: 'Languages'
		},
		languages: ['Portuguese', 'English'],
		travel: {
			title: 'Remote since 2022.',
			lead: 'Working from Brasília with teams in Brazil and abroad.',
			signLabel: 'Distance from Brasília to the teams I have worked with',
			hobby:
				'Off the clock I travel: {countries} countries on {continents} continents so far. Every new place teaches me to communicate across people and cultures, and I bring that to work.'
		},
		writing: {
			title: 'Notes from the work.',
			lead: 'Architecture, leadership and product, in English and Portuguese.',
			all: 'All articles'
		},
		blog: {
			metaTitle: 'Blog — Vitor Figueredo',
			title: 'Notes from someone who builds and leads.',
			lead: 'Architecture, technical leadership and product decisions. Straight to the point, based on real projects.',
			search: 'Search articles',
			searchPlaceholder: 'Search articles…',
			all: 'All',
			filterLabel: 'Filter by topic',
			countOne: '{n} article',
			countMany: '{n} articles',
			switchHere: '{n} in English',
			empty: 'No articles match your search.',
			clear: 'Clear filters',
			noneInLang: 'No articles in English yet.',
			minutes: '{n} min',
			readingTime: '{n} min read',
			back: 'All articles',
			onThisPage: 'On this page',
			readIn: 'Read in English',
			authorBio:
				'Tech Lead and Senior Full Stack Developer. I write about architecture, leadership and what I learn building real systems.',
			endNote: 'Found it useful? Share it or reach out.',
			copyLink: 'Copy link',
			linkCopied: 'Link copied',
			contact: 'Get in touch'
		},
		contact: {
			title: 'Where to next?',
			lead: 'A new project, a role, consulting or just an idea. Email or WhatsApp is quickest.',
			whatsapp: 'WhatsApp',
			linkedin: 'LinkedIn',
			resume: 'Résumé',
			resumeNote: 'PDF, one page',
			copy: 'Copy email',
			copied: 'Copied',
			copyFailed: 'Select and copy it above'
		},
		errors: {
			notFound: 'This road does not exist.',
			generic: 'Something went wrong.',
			lead: 'The page may have moved, or the address has a typo.',
			home: 'Home',
			homeNote: 'Projects, experience and contact',
			blog: 'Writing',
			blogNote: 'Architecture, leadership and product'
		},
		footer: { location: 'Brasília, Brazil · Available for remote work' }
	},

	pt: {
		meta: {
			title: 'Vitor Figueredo — Tech Lead e Desenvolvedor Full Stack Sênior',
			description:
				'Tech Lead e Desenvolvedor Full Stack Sênior com mais de 9 anos construindo sistemas web confiáveis com Laravel, SvelteKit, React e .NET. Disponível para trabalho remoto.'
		},
		a11y: {
			skip: 'Pular para o conteúdo',
			primaryNav: 'Navegação principal'
		},
		nav: {
			about: 'Como trabalho',
			projects: 'Projetos',
			experience: 'Experiência',
			blog: 'Artigos',
			contact: 'Contato',
			menu: 'Menu',
			close: 'Fechar',
			resume: 'Currículo'
		},
		theme: { toggle: 'Mudar tema', system: 'Sistema', light: 'Claro', dark: 'Escuro' },
		lang: { toggle: 'Switch to English' },
		hero: {
			title: ['Construo sistemas', 'em que empresas confiam.'],
			lead: 'Tech Lead em Brasília, há mais de 9 anos construindo software. Lidero o time de uma das maiores plataformas de fiscalização pública da América Latina e criei um sistema contratado por 8+ escolas.',
			stack: 'Laravel, SvelteKit e React. Disponível para trabalho remoto.',
			ctaContact: 'Fale comigo',
			ctaProjects: 'Ver projetos',
			timezone: 'Brasília (UTC−3), com horário em comum com EUA e Europa.',
			signLabel: 'Projetos em destaque',
			trocoNote: 'Meu próprio app · já na App Store'
		},
		services: {
			title: 'Como eu trabalho com o seu time.',
			lead: 'Fico entre quem decide e quem programa: entendo o objetivo, desenho a solução e lidero a entrega.',
			items: [
				{
					title: 'Lidero o time',
					text: 'Coordeno desenvolvedores, reviso código e alinho escopo, prazos e expectativas com quem toma as decisões.'
				},
				{
					title: 'Construo de ponta a ponta',
					text: 'Do banco de dados à tela: aplicações web e mobile prontas para produção, com testes automatizados.'
				},
				{
					title: 'Conecto o que já existe',
					text: 'Desenho como o sistema se organiza e ligo sistemas legados, APIs e serviços externos.'
				}
			]
		},
		projects: {
			title: 'Construído e no ar.',
			lead: 'Primeiro em linguagem simples. A engenharia fica nos detalhes.',
			details: 'Detalhes de engenharia',
			stackLabel: 'Tecnologias',
			article: 'Leia como foi feito',
			race: {
				title: 'A mesma busca, em tempo real',
				before: 'MySQL, antes',
				after: 'Elasticsearch, hoje',
				beforeTime: '6 s',
				afterTime: '300 ms',
				replay: 'Rodar de novo'
			},
			sigebraCaption: 'Área do aluno: trilha, progresso e próximo desafio',
			sigebraAlt:
				'Página inicial do aluno no Sigebra, com nível, sequência semanal, próximo desafio e trilha de estudo',
			troco: {
				label: 'Na App Store',
				text: 'Meu app de finanças pessoais. Orçamentos, transações e carteira, com importação a partir de um print.',
				store: 'Baixar para iPhone',
				shotsLabel: 'Telas do Troco',
				shots: ['Resumo', 'Transações', 'Carteira']
			}
		},
		experience: {
			title: 'A estrada até aqui.',
			linkedin: 'Histórico completo no LinkedIn',
			eduTitle: 'Formação',
			langTitle: 'Idiomas'
		},
		languages: ['Português', 'Inglês'],
		travel: {
			title: 'Remoto desde 2022.',
			lead: 'Trabalho de Brasília com times do Brasil e do exterior.',
			signLabel: 'Distância de Brasília até os times com quem trabalhei',
			hobby:
				'Fora do expediente, viajo: {countries} países em {continents} continentes até agora. Cada lugar novo me ensina a me comunicar com pessoas e culturas diferentes, e levo isso para o trabalho.'
		},
		writing: {
			title: 'Notas do trabalho.',
			lead: 'Arquitetura, liderança e produto, em português e inglês.',
			all: 'Todos os artigos'
		},
		blog: {
			metaTitle: 'Blog — Vitor Figueredo',
			title: 'Notas de quem constrói e lidera.',
			lead: 'Arquitetura, liderança técnica e decisões de produto. Texto direto, baseado em projetos reais.',
			search: 'Buscar artigos',
			searchPlaceholder: 'Buscar artigos…',
			all: 'Todos',
			filterLabel: 'Filtrar por assunto',
			countOne: '{n} artigo',
			countMany: '{n} artigos',
			switchHere: '{n} em português',
			empty: 'Nenhum artigo encontrado para essa busca.',
			clear: 'Limpar filtros',
			noneInLang: 'Ainda não há artigos em português.',
			minutes: '{n} min',
			readingTime: '{n} min de leitura',
			back: 'Todos os artigos',
			onThisPage: 'Neste artigo',
			readIn: 'Ler em português',
			authorBio:
				'Tech Lead e Desenvolvedor Full Stack Sênior. Escrevo sobre arquitetura, liderança e o que aprendo construindo sistemas de verdade.',
			endNote: 'Gostou? Compartilhe ou me chame para conversar.',
			copyLink: 'Copiar link',
			linkCopied: 'Link copiado',
			contact: 'Fale comigo'
		},
		contact: {
			title: 'Qual o próximo destino?',
			lead: 'Projeto novo, vaga, consultoria ou só uma ideia. E‑mail ou WhatsApp é o jeito mais rápido.',
			whatsapp: 'WhatsApp',
			linkedin: 'LinkedIn',
			resume: 'Currículo',
			resumeNote: 'PDF, uma página',
			copy: 'Copiar e-mail',
			copied: 'Copiado',
			copyFailed: 'Selecione e copie acima'
		},
		errors: {
			notFound: 'Esta estrada não existe.',
			generic: 'Algo deu errado.',
			lead: 'A página pode ter mudado de lugar, ou o endereço tem um erro.',
			home: 'Início',
			homeNote: 'Projetos, experiência e contato',
			blog: 'Artigos',
			blogNote: 'Arquitetura, liderança e produto'
		},
		footer: { location: 'Brasília, Brasil · Disponível para trabalho remoto' }
	}
};
