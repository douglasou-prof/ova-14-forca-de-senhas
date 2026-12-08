export type QuizQuestion = {
  id: string
  situation: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export const QUIZ: QuizQuestion[] = [
  {
    id: 'reuso',
    situation: 'Senha reutilizada',
    question: 'Você usa a mesma senha no Instagram, no e-mail e no portal do IFPR. Qual é o maior risco?',
    options: [
      'Se um desses sites vazar, criminosos tentam a mesma senha nos outros.',
      'A senha fica mais lenta para ser digitada em cada site.',
      'O navegador se recusa a salvar a senha em mais de um site.',
      'Nenhum: qualquer senha com 8 caracteres já é segura.',
    ],
    correctIndex: 0,
    explanation:
      'Um vazamento em qualquer serviço expõe a senha para todos os outros — é o chamado “credential stuffing”. Por isso cada conta precisa de uma senha diferente.',
  },
  {
    id: '2fa',
    situation: 'Verificação em duas etapas',
    question: 'O portal exige, além da senha, um código gerado no celular (2FA). O que isso acrescenta?',
    options: [
      'Nada, porque o código também pode ser descoberto por tentativa e erro.',
      'Mesmo que a senha vaze, o invasor ainda precisa do segundo fator.',
      'Dispensa a necessidade de uma senha longa.',
      'Só funciona se a senha tiver símbolos.',
    ],
    correctIndex: 1,
    explanation:
      'O 2FA combina algo que você sabe (a senha) com algo que você tem (o celular ou um aplicativo). Com a senha vazada, o invasor ainda esbarra no segundo fator — mas isso não substitui uma senha forte.',
  },
  {
    id: 'gerenciador',
    situation: 'Gerenciador de senhas',
    question: 'Qual é a melhor forma de ter senhas longas e diferentes para 20 sites?',
    options: [
      'Anotar todas em um caderno que fica na mochila.',
      'Usar a mesma senha longa em todos os sites.',
      'Usar um gerenciador de senhas protegido por uma senha-mestra longa e 2FA.',
      'Usar o nome do site seguido de 123 em cada conta.',
    ],
    correctIndex: 2,
    explanation:
      'O gerenciador cria e guarda senhas únicas e aleatórias; você só memoriza uma senha-mestra longa e ativa o 2FA. Assim, um vazamento não derruba as outras contas.',
  },
]
