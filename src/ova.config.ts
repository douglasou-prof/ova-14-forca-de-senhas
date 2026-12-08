export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 14,
  slug: "ova-14-forca-de-senhas",
  titulo: "Criador e Medidor de Força de Senhas",
  tituloCurto: "Força de Senhas",
  subtitulo: "Veja a entropia e o tempo estimado de quebra de cada senha.",
  disciplina: "Redes de Computadores",
  disciplinasVinculadas: ["Segurança da Informação", "Redes de Computadores"],
  descricao:
    "Analisador em tempo real que calcula entropia, estima o tempo de quebra por força bruta e apresenta boas práticas de segurança cibernética.",
  objetivos: [
    "Compreender o conceito de entropia aplicado a senhas.",
    "Relacionar tamanho e variedade de caracteres à segurança.",
    "Avaliar riscos de senhas comuns e reutilizadas.",
    "Aplicar boas práticas de autenticação e gerência de senhas.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-14-forca-de-senhas",
}
