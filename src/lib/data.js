/**
 * CV facts shown on the site. Each entry holds both locales so components can
 * switch language without reloading. Keep in sync with resume/*.md.
 *
 * @typedef {Record<'en' | 'pt', string>} Localized
 */

export const contact = {
	email: 'me@vitorfigueredo.dev',
	phone: '+55 61 99613-6776',
	whatsapp: 'https://wa.me/5561996136776',
	linkedin: 'https://www.linkedin.com/in/vmsfigueredo/',
	resume: {
		en: '/Resume - Vitor Figueredo.pdf',
		pt: '/Curriculo - Vitor Figueredo.pdf'
	}
};

/** App Store page of Troco. Without a country in the URL, Apple picks the storefront. */
export const TROCO_STORE_URL = {
	en: 'https://apps.apple.com/app/id6813009972',
	pt: 'https://apps.apple.com/br/app/id6813009972',
	es: 'https://apps.apple.com/us/app/id6813009972?l=es-MX'
};

/**
 * @typedef {{
 *   id: string,
 *   name: Localized,
 *   meta: Localized,
 *   stat: { value: Localized, label: Localized },
 *   plain: Localized,
 *   stack: string[],
 *   highlights: Record<'en' | 'pt', string[]>,
 *   sign?: { name?: Localized, note: Localized, label: Localized },
 *   article?: Localized
 * }} Project
 * `sign` is the project's line on the hero sign; `article` links to its write-up.
 */

/** @type {Project} */
export const join = {
	id: 'join',
	name: { en: 'Join Tecnologia', pt: 'Join Tecnologia' },
	meta: {
		en: 'Tech Lead, 5 developers · since 2024',
		pt: 'Tech Lead, 5 desenvolvedores · desde 2024'
	},
	stat: {
		value: { en: '20×', pt: '20×' },
		label: { en: 'faster people search', pt: 'mais velocidade na busca de pessoas' }
	},
	sign: {
		note: { en: 'Where I am now · leading 5 developers', pt: 'Onde estou hoje · lidero 5 devs' },
		label: { en: 'faster search', pt: 'busca mais rápida' }
	},
	plain: {
		en: 'Public-sector oversight platform, one of the largest in Latin America. A critical search over 6M+ people went from 6 s to 300 ms per request.',
		pt: 'Plataforma de fiscalização pública, uma das maiores da América Latina. Uma busca crítica em mais de 6 milhões de pessoas caiu de 6 s para 300 ms por requisição.'
	},
	stack: ['PHP', 'Laravel 11', 'React', 'MySQL', 'Elasticsearch', 'MongoDB'],
	highlights: {
		en: [
			'Moved that search from MySQL to Elasticsearch and MongoDB.',
			'Reorganized the codebase and set team standards, improving developer experience.',
			'Scope and technical feasibility agreed directly with government stakeholders.'
		],
		pt: [
			'Migrei essa busca do MySQL para Elasticsearch e MongoDB.',
			'Reorganizei o código e defini os padrões do time, melhorando a experiência de quem desenvolve.',
			'Escopo e viabilidade técnica alinhados direto com stakeholders do governo.'
		]
	}
};

/** @type {Project} */
export const sigebra = {
	id: 'sigebra',
	name: { en: 'Sigebra', pt: 'Sigebra' },
	meta: { en: 'Own product', pt: 'Produto próprio' },
	stat: {
		value: { en: '8+', pt: '8+' },
		label: { en: 'schools signed', pt: 'escolas com contrato' }
	},
	sign: {
		note: { en: 'School management and online classroom', pt: 'Gestão escolar e sala de aula online' },
		label: { en: 'schools', pt: 'escolas' }
	},
	plain: {
		en: 'Work that took several people days now takes one person hours. School management with a built-in virtual learning environment.',
		pt: 'O que tomava dias de várias pessoas hoje toma horas de uma só. Gestão escolar com ambiente virtual de aprendizagem integrado.'
	},
	stack: ['Laravel 13', 'SvelteKit', 'PostgreSQL', 'Redis', 'Docker', 'OpenAPI'],
	highlights: {
		en: [
			'Planned the architecture and built the system: API, web app, background worker and landing page.',
			'Domain-based multi-tenancy: each school runs in its own isolated tenant.',
			'Virtual learning environment with course content, lessons and student flows.',
			'Roles, permissions and JWT auth shared by the web app and the worker.',
			'Signed schools had their accreditation approved by the State Department of Education.'
		],
		pt: [
			'Planejei a arquitetura e construí o sistema: API, web app, worker de background e landing page.',
			'Multi-tenancy por domínio: cada escola roda isolada no próprio tenant.',
			'Ambiente virtual de aprendizagem com conteúdo de cursos, aulas e fluxos do aluno.',
			'Papéis, permissões e autenticação JWT compartilhados entre web app e worker.',
			'As escolas com contrato tiveram o credenciamento aprovado pela Secretaria de Educação do estado.'
		]
	}
};

/** @type {Project[]} */
export const projects = [
	{
		id: 'exam',
		name: { en: 'Medical board exam platform', pt: 'Plataforma de certificação médica' },
		meta: {
			en: 'Built v1 and v2 · client work through VFTech',
			pt: 'Construí a v1 e a v2 · cliente da VFTech'
		},
		stat: {
			value: { en: 'R$2.6M+', pt: 'R$ 2,6 mi+' },
			label: { en: 'billed through it', pt: 'faturados por ela' }
		},
		sign: {
			name: { en: 'Exam platform', pt: 'Prova médica' },
			note: { en: 'Medical board · client via VFTech', pt: 'Certificação · cliente da VFTech' },
			label: { en: 'billed', pt: 'faturados' }
		},
		plain: {
			en: 'Enrollment and payments for a large annual medical board exam. Better quality and faster delivery than the previous provider.',
			pt: 'Inscrição e pagamento de uma grande prova anual de certificação médica. Mais qualidade e entrega mais rápida que o fornecedor anterior.'
		},
		stack: ['Laravel 12', 'Next.js → SvelteKit 2', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker'],
		highlights: {
			en: [
				'Fewer support tickets: a friendlier interface with built-in tutorials.',
				'Dynamic form builder: new enrollment flows without code changes.',
				'Domain-driven backend with separate contexts for candidates, forms, payments and admin.',
				'Audit trail in MongoDB; Laravel API tested with Pest.'
			],
			pt: [
				'Menos chamados de suporte: interface mais amigável, com tutoriais embutidos.',
				'Construtor de formulários dinâmico: novos fluxos de inscrição sem mudar código.',
				'Backend orientado a domínio, com contextos separados para candidatos, formulários, pagamentos e admin.',
				'Trilha de auditoria em MongoDB; API Laravel testada com Pest.'
			]
		}
	},
	{
		id: 'mcplens',
		name: { en: 'mcplens', pt: 'mcplens' },
		meta: { en: 'Creator', pt: 'Criador' },
		stat: {
			value: { en: '70–85%', pt: '70–85%' },
			label: { en: 'fewer AI tokens', pt: 'menos tokens de IA' }
		},
		sign: {
			note: { en: 'Code search for AI assistants', pt: 'Busca de código para assistentes de IA' },
			label: { en: 'fewer tokens', pt: 'menos tokens' }
		},
		plain: {
			en: 'Local semantic search over your codebase, so the AI reads only what it needs.',
			pt: 'Busca semântica local no seu código, para a IA ler só o que precisa.'
		},
		stack: ['MCP', 'Local embeddings'],
		highlights: {
			en: [
				'Runs entirely on the developer’s machine: no cloud, no API keys.',
				'Returns the relevant code instead of whole files.'
			],
			pt: [
				'Roda inteiro na máquina de quem desenvolve: sem nuvem, sem chaves de API.',
				'Devolve o trecho relevante em vez de arquivos inteiros.'
			]
		},
		article: {
			en: '/blog/en/mcp-server-to-reduce-claude-code-tokens/',
			pt: '/blog/pt/servidor-mcp-para-reduzir-tokens-do-claude-code/'
		}
	},
	{
		id: 'simply',
		name: { en: 'Simply PHP, Montreal', pt: 'Simply PHP, Montreal' },
		meta: { en: 'Client work through VFTech', pt: 'Cliente da VFTech' },
		stat: {
			value: { en: 'Live', pt: 'Ao vivo' },
			label: { en: 'shipment tracking', pt: 'rastreio de encomendas' }
		},
		plain: {
			en: 'Rewrote a production legacy system on a new architecture and added live tracking, considerably cutting lost packages.',
			pt: 'Reescrevi um sistema legado em produção numa nova arquitetura e adicionei rastreio ao vivo, reduzindo bastante as encomendas perdidas.'
		},
		stack: ['PHP', 'Samsara', 'API integration'],
		highlights: {
			en: [
				'API connecting a large manufacturer’s legacy systems to a third-party tracking platform.',
				'Scope and technical requirements aligned with international stakeholders.'
			],
			pt: [
				'API que liga os sistemas legados de uma grande indústria a uma plataforma terceira de rastreio.',
				'Escopo e requisitos técnicos alinhados com stakeholders internacionais.'
			]
		}
	},
	{
		id: 'navfin',
		name: { en: 'NavFin', pt: 'NavFin' },
		meta: { en: 'Backend architect', pt: 'Arquiteto backend' },
		stat: {
			value: { en: '5', pt: '5' },
			label: { en: 'independent services', pt: 'serviços independentes' }
		},
		plain: {
			en: 'Fintech backend split into sign-in, users, identity, credit and loans, behind a single gateway.',
			pt: 'Backend de fintech dividido em login, usuários, identidade, crédito e empréstimo, atrás de um único gateway.'
		},
		stack: ['Laravel 11', 'PostgreSQL', 'Redis', 'Traefik', 'Docker'],
		highlights: {
			en: [
				'Monorepo where each service is a standalone Laravel app with its own database.',
				'Traefik forward-auth: one service validates JWTs, the others only receive trusted headers.',
				'Service and repository patterns over a shared contracts package, tested with Pest.'
			],
			pt: [
				'Monorepo em que cada serviço é uma app Laravel autônoma, com banco próprio.',
				'Forward-auth no Traefik: um serviço valida os JWTs, os demais só recebem headers confiáveis.',
				'Padrões service e repository sobre um pacote de contracts compartilhado, testado com Pest.'
			]
		}
	}
];

/** Projects listed on the hero sign, in order. */
export const signProjects = [join, sigebra, ...projects].filter((project) => project.sign);

/** @type {Array<{ year: string, period: Localized, role: Localized, place: Localized, blurb: Localized }>} */
export const experience = [
	{
		year: '2024',
		period: { en: '2024 – present', pt: '2024 – hoje' },
		role: { en: 'Tech Lead · Senior Full Stack', pt: 'Tech Lead · Full Stack Sênior' },
		place: { en: 'Join Tecnologia, Porto Alegre, remote', pt: 'Join Tecnologia, Porto Alegre, remoto' },
		blurb: {
			en: 'Leading 5 developers. People search over 6M+ records: 6 s to 300 ms.',
			pt: 'Lidero 5 desenvolvedores. Busca de pessoas em mais de 6 milhões de registros: de 6 s para 300 ms.'
		}
	},
	{
		year: '2022',
		period: { en: '2022 – 2024', pt: '2022 – 2024' },
		role: { en: 'Tech Lead · Full Stack', pt: 'Tech Lead · Full Stack' },
		place: { en: 'Rehagro, Belo Horizonte, remote', pt: 'Rehagro, Belo Horizonte, remoto' },
		blurb: {
			en: 'Led 5 developers. Started a farm management app tracking disease, fungi and progress of animals and crops.',
			pt: 'Liderei 5 desenvolvedores. Iniciei um app de gestão de fazendas que acompanha doenças, fungos e a evolução de animais e plantações.'
		}
	},
	{
		year: '2019',
		period: { en: '2019 – 2022', pt: '2019 – 2022' },
		role: { en: 'Full Stack Web Developer', pt: 'Desenvolvedor Web Full Stack' },
		place: { en: 'VFTech, own company, Brasília', pt: 'VFTech, empresa própria, Brasília' },
		blurb: {
			en: 'Custom websites and web systems for clients.',
			pt: 'Sites e sistemas web sob medida para clientes.'
		}
	},
	{
		year: '2017',
		period: { en: '2017 – 2019', pt: '2017 – 2019' },
		role: { en: 'Volunteer Missionary', pt: 'Missionário Voluntário' },
		place: { en: 'Curitiba', pt: 'Curitiba' },
		blurb: {
			en: 'Led 6 missionary pairs, following each one’s progress. Daily outreach and follow-ups.',
			pt: 'Liderei 6 duplas de missionários, acompanhando a evolução de cada uma. Abordagem e acompanhamento diários.'
		}
	},
	{
		year: '2015',
		period: { en: '2015 – 2017', pt: '2015 – 2017' },
		role: { en: 'Web Developer', pt: 'Desenvolvedor Web' },
		place: { en: 'Freelance', pt: 'Freelance' },
		blurb: { en: 'First client projects.', pt: 'Primeiros projetos para clientes.' }
	}
];

/**
 * The two that matter most; the full history lives on LinkedIn.
 * @type {Array<{ degree: Localized, school: string, year: string }>}
 */
export const education = [
	{
		degree: {
			en: 'Postgrad, Software Architecture and AI Solutions',
			pt: 'Pós, Arquitetura de Software e Soluções com IA'
		},
		school: 'Faculdade XP',
		year: '2024'
	},
	{
		degree: { en: 'Computer Engineering', pt: 'Engenharia da Computação' },
		school: 'FACISA',
		year: '2023'
	}
];
