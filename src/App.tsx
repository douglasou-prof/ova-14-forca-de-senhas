import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  ArrowRight,
  Check,
  CircleCheck,
  CircleX,
  Clock,
  Copy,
  Eye,
  EyeOff,
  Gauge,
  KeyRound,
  ListChecks,
  LockKeyhole,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  GhostButton,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { ovaConfig } from './ova.config'
import {
  LEVELS,
  analyzePassword,
  copyText,
  formatBits,
  generatePassword,
  type Analysis,
} from './password'
import { QUIZ, type QuizQuestion } from './quiz'

const MAX_SCORE = 50
const LETTERS = ['A', 'B', 'C', 'D']

function QuizCard({
  question,
  position,
  answer,
  onAnswer,
}: {
  question: QuizQuestion
  position: number
  answer: number | undefined
  onAnswer: (option: number) => void
}) {
  const answered = answer !== undefined
  const acertou = answer === question.correctIndex

  return (
    <div className="rounded-2xl border border-slate-200 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="chip bg-brand-100 text-brand-700">Situação {position + 1}</span>
        <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
          {question.situation}
        </span>
      </div>
      <p className="mt-2 text-sm font-extrabold leading-snug text-slate-900">{question.question}</p>

      <div className="mt-3 grid gap-2" role="group" aria-label={`Opções da situação ${position + 1}`}>
        {question.options.map((option, index) => {
          const isCorrect = answered && index === question.correctIndex
          const isChosen = answered && answer === index
          const dimmed = answered && !isCorrect && !isChosen
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => onAnswer(index)}
              aria-label={`Opção ${LETTERS[index]}: ${option}`}
              className={`flex items-start gap-2.5 rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold transition active:scale-[0.99] disabled:cursor-default ${
                isCorrect
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                  : isChosen
                    ? 'border-rose-400 bg-rose-50 text-rose-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50'
              } ${dimmed ? 'opacity-50' : ''}`}
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-md text-[11px] font-black ${
                  isCorrect
                    ? 'bg-emerald-200 text-emerald-800'
                    : isChosen
                      ? 'bg-rose-200 text-rose-800'
                      : 'bg-slate-100 text-slate-600'
                }`}
                aria-hidden="true"
              >
                {LETTERS[index]}
              </span>
              <span className="min-w-0 flex-1 leading-snug">{option}</span>
              {isCorrect ? (
                <Check size={16} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : isChosen ? (
                <CircleX size={16} className="mt-0.5 shrink-0 text-rose-600" aria-hidden="true" />
              ) : null}
            </button>
          )
        })}
      </div>

      {answered ? (
        <div className="mt-3">
          <Feedback
            status={acertou ? 'correct' : 'wrong'}
            title={acertou ? 'Resposta certa! +10 pontos' : 'Não é bem assim...'}
          >
            {!acertou ? (
              <p className="mb-1 font-bold">A alternativa correta é a {LETTERS[question.correctIndex]}.</p>
            ) : null}
            <p>{question.explanation}</p>
          </Feedback>
        </div>
      ) : null}
    </div>
  )
}

function MissionItem({ done, title, detail }: { done: boolean; title: string; detail: string }) {
  return (
    <li
      className={`flex items-start gap-2 rounded-xl border px-3 py-2 ${
        done ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-slate-50'
      }`}
    >
      {done ? (
        <CircleCheck size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
      ) : (
        <CircleX size={18} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
      )}
      <div>
        <p className={`text-xs font-extrabold ${done ? 'text-emerald-900' : 'text-slate-700'}`}>
          {title} {done ? '· concluída' : ''}
        </p>
        <p className="text-[11px] font-medium text-slate-500">{detail}</p>
      </div>
    </li>
  )
}

function ExampleCard({
  label,
  password,
  note,
  onTest,
}: {
  label: string
  password: string
  note: string
  onTest: (value: string) => void
}) {
  const analysis = useMemo(() => analyzePassword(password), [password])

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-extrabold text-slate-700">{label}</p>
        <span className={`chip ${analysis.level?.chip ?? 'bg-slate-100 text-slate-600'}`}>
          {analysis.level?.label}
        </span>
      </div>
      <p className="mt-2 break-all rounded-lg bg-white px-2.5 py-2 font-mono text-sm font-bold text-slate-900">
        {password}
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-bold text-slate-600">
        <span className="chip bg-white text-slate-700">{analysis.length} caracteres</span>
        <span className="chip bg-white text-slate-700">{formatBits(analysis.entropy, 0)} bits</span>
        <span className="chip bg-white text-slate-700">≈ {analysis.crackLabel}</span>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-slate-500">{note}</p>
      <button
        type="button"
        onClick={() => onTest(password)}
        aria-label={`Testar a senha de exemplo ${label} no medidor`}
        className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-brand-700 underline-offset-2 hover:underline"
      >
        Testar no medidor <ArrowRight size={12} aria-hidden="true" />
      </button>
    </div>
  )
}

function AlertBox({ analysis }: { analysis: Analysis }) {
  const alerts: ReactNode[] = []

  if (analysis.common) {
    alerts.push(
      <Feedback key="common" status="wrong" title="Senha comum detectada!">
        <p>
          A senha digitada é (ou contém) “{analysis.common}”, um padrão que aparece em listas de senhas vazadas.
          Ataques de dicionário testam milhões dessas combinações por segundo — por isso a entropia foi limitada
          a 10 bits.
        </p>
      </Feedback>,
    )
  } else if (analysis.name) {
    alerts.push(
      <Feedback key="name" status="wrong" title={`A senha contém o nome “${analysis.name}”`}>
        <p>
          Nomes próprios (e datas) são os primeiros candidatos em ataques direcionados. A entropia foi reduzida
          pela metade: prefira uma frase que não contenha seu nome.
        </p>
      </Feedback>,
    )
  }

  if (analysis.hasSequence || analysis.hasRepeat) {
    const desconto = Math.round((1 - analysis.penaltyFactor) * 100)
    alerts.push(
      <Hint key="pattern">
        Padrão previsível: {analysis.hasSequence ? 'há sequência de números ou teclado (ex.: 1234, qwerty)' : ''}
        {analysis.hasSequence && analysis.hasRepeat ? ' e ' : ''}
        {analysis.hasRepeat ? 'há letras repetidas ou blocos repetidos (ex.: aaaa, abcabc)' : ''}. Aplicamos um
        desconto de {desconto}% na entropia.
      </Hint>,
    )
  }

  if (alerts.length === 0) return null
  return <div className="mt-3 space-y-2">{alerts}</div>
}

export default function App() {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [genLength, setGenLength] = useState(16)
  const [genUpper, setGenUpper] = useState(true)
  const [genDigits, setGenDigits] = useState(true)
  const [genSymbols, setGenSymbols] = useState(true)
  const [generated, setGenerated] = useState('')
  const [copied, setCopied] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({})
  const [mission1, setMission1] = useState(false)
  const [mission2, setMission2] = useState(false)

  const passwordRef = useRef<HTMLInputElement>(null)
  const analyzerRef = useRef<HTMLDivElement>(null)

  const analysis = useMemo(() => analyzePassword(password), [password])
  const generatedAnalysis = useMemo(() => analyzePassword(generated), [generated])

  const quizCorrect = QUIZ.filter((item) => quizAnswers[item.id] === item.correctIndex).length
  const answeredCount = QUIZ.filter((item) => quizAnswers[item.id] !== undefined).length
  const missionCount = (mission1 ? 1 : 0) + (mission2 ? 1 : 0)
  const score = quizCorrect * 10 + missionCount * 10
  const checksDone = analysis.checks.filter((check) => check.ok).length

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(id)
  }, [copied])

  const handlePassword = (value: string) => {
    setPassword(value)
    const next = analyzePassword(value)
    if (!mission1 && next.levelIndex >= 3 && next.length >= 12) {
      setMission1(true)
    }
  }

  const testPassword = (value: string) => {
    handlePassword(value)
    setShow(true)
    analyzerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => passwordRef.current?.focus(), 250)
  }

  const handleGenerate = () => {
    const value = generatePassword({
      length: genLength,
      upper: genUpper,
      digits: genDigits,
      symbols: genSymbols,
    })
    setGenerated(value)
    setCopied(false)
    if (genLength >= 16) setMission2(true)
  }

  const handleCopy = async () => {
    if (!generated) return
    try {
      await copyText(generated)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const useGenerated = () => {
    if (!generated) return
    handlePassword(generated)
    setShow(true)
    analyzerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => passwordRef.current?.focus(), 250)
  }

  const answerQuiz = (id: string, option: number) => {
    setQuizAnswers((current) => (current[id] !== undefined ? current : { ...current, [id]: option }))
  }

  const restart = () => {
    setPassword('')
    setShow(false)
    setGenerated('')
    setCopied(false)
    setGenLength(16)
    setGenUpper(true)
    setGenDigits(true)
    setGenSymbols(true)
    setQuizAnswers({})
    setMission1(false)
    setMission2(false)
    window.setTimeout(() => passwordRef.current?.focus(), 0)
  }

  return (
    <Layout>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">
            <ShieldCheck size={13} aria-hidden="true" /> Segurança · Senhas e autenticação
          </span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={MAX_SCORE} />
          <span className="chip bg-slate-100 text-slate-700">Missões: {missionCount}/2</span>
          <RestartButton onClick={restart} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <div className="space-y-4">
          <div ref={analyzerRef} className="scroll-mt-24">
            <Card>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <SectionTitle
                  icon={<KeyRound size={18} />}
                  title="Analise uma senha fictícia"
                  hint="Tudo é calculado aqui no navegador, sem enviar nada"
                />
                <span className={`chip ${analysis.level?.chip ?? 'bg-slate-100 text-slate-500'}`}>
                  {analysis.level?.label ?? 'Aguardando senha'}
                </span>
              </div>

              <label htmlFor="senha" className="mb-1 block text-xs font-extrabold text-slate-700">
                Senha para analisar
              </label>
              <div className="relative">
                <input
                  id="senha"
                  ref={passwordRef}
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => handlePassword(event.target.value)}
                  placeholder="Ex.: Correto-Cavalo-9!"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={64}
                  aria-describedby="senha-ajuda"
                  className="w-full rounded-xl border-2 border-slate-200 bg-white py-3 pl-3 pr-12 font-mono text-sm text-slate-900 transition placeholder:font-sans placeholder:text-slate-400 focus:border-brand-400"
                />
                <button
                  type="button"
                  onClick={() => setShow((value) => !value)}
                  aria-label={show ? 'Ocultar senha' : 'Mostrar senha'}
                  aria-pressed={show}
                  className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                >
                  {show ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
              <div className="mt-1 flex items-center justify-between gap-2">
                <p id="senha-ajuda" className="text-[11px] text-slate-500">
                  Use apenas senhas inventadas: nunca digite sua senha real.
                </p>
                {password ? (
                  <button
                    type="button"
                    onClick={() => setPassword('')}
                    className="shrink-0 text-[11px] font-extrabold text-brand-700 underline-offset-2 hover:underline"
                  >
                    Limpar
                  </button>
                ) : null}
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-700">Força estimada</span>
                  <span className="text-[11px] font-bold text-slate-500">
                    {analysis.length > 0 ? `${formatBits(analysis.effectiveEntropy)} bits` : 'sem senha'}
                  </span>
                </div>
                <div
                  className="mt-2 grid grid-cols-5 gap-1.5"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={5}
                  aria-valuenow={analysis.levelIndex + 1}
                  aria-label={`Força da senha: ${analysis.level?.label ?? 'aguardando senha'}`}
                >
                  {LEVELS.map((level, index) => (
                    <div
                      key={level.label}
                      className={`h-3 rounded-full transition-colors duration-300 ${
                        index <= analysis.levelIndex ? level.bar : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] font-semibold text-slate-500">
                  {analysis.level
                    ? analysis.level.feedback
                    : 'Digite uma senha para ver o nível de 1 (muito fraca) a 5 (muito forte).'}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <StatBox label="Comprimento" value={analysis.length} />
                <StatBox label="Alfabeto" value={analysis.length > 0 ? `${analysis.alphabet} caracteres` : '—'} />
                <StatBox
                  label="Entropia"
                  value={`${formatBits(analysis.effectiveEntropy)} bits`}
                  tone={analysis.levelIndex >= 3 ? 'good' : 'default'}
                />
                <StatBox
                  label="Tempo de quebra"
                  value={analysis.length > 0 ? analysis.crackLabel : '—'}
                  tone={analysis.levelIndex >= 3 ? 'good' : analysis.length > 0 ? 'warn' : 'default'}
                />
              </div>

              {analysis.length > 0 ? (
                <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 font-mono text-[10px] leading-relaxed text-slate-600 sm:text-[11px]">
                  entropia = log₂({analysis.alphabet}) × {analysis.length} ≈ {formatBits(analysis.entropy)} bits
                  {analysis.effectiveEntropy !== analysis.entropy
                    ? ` → ${formatBits(analysis.effectiveEntropy)} bits após descontos`
                    : ''}
                </p>
              ) : null}
              <p className="mt-1 flex items-start gap-1.5 text-[10px] leading-relaxed text-slate-400">
                <Clock size={12} className="mt-0.5 shrink-0" aria-hidden="true" />
                Estimativa de força bruta a 10 bilhões de tentativas por segundo, considerando metade do espaço de
                busca (tempo médio).
              </p>

              <AlertBox analysis={analysis} />

              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-extrabold text-slate-700">Checklist de boas práticas</p>
                  <span className="text-[11px] font-bold text-slate-500">{checksDone}/6 cumpridas</span>
                </div>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {analysis.checks.map((check) => (
                    <li
                      key={check.id}
                      className={`flex items-start gap-2 rounded-xl border px-3 py-2 ${
                        check.ok
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      {check.ok ? (
                        <CircleCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <CircleX size={16} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
                      )}
                      <span className="min-w-0">
                        <span className="block text-xs font-extrabold leading-tight">{check.label}</span>
                        <span className="block text-[10px] font-medium leading-snug opacity-80">{check.detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          <Card>
            <SectionTitle
              icon={<Sparkles size={18} />}
              title="Gerador de senha forte"
              hint="Aleatoriedade criptográfica com crypto.getRandomValues"
            />

            <div className="flex items-center justify-between gap-2">
              <label htmlFor="tamanho" className="text-xs font-extrabold text-slate-700">
                Comprimento
              </label>
              <span className="chip bg-brand-100 text-brand-700">{genLength} caracteres</span>
            </div>
            <input
              id="tamanho"
              type="range"
              min={8}
              max={32}
              step={1}
              value={genLength}
              onChange={(event) => setGenLength(Number(event.target.value))}
              aria-label="Comprimento da senha gerada"
              className="mt-2 w-full accent-brand-600"
            />
            <div className="flex justify-between text-[10px] font-bold text-slate-400" aria-hidden="true">
              <span>8</span>
              <span>32</span>
            </div>

            <fieldset className="mt-3">
              <legend className="sr-only">Tipos de caracteres incluídos</legend>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Maiúsculas', checked: genUpper, onChange: setGenUpper },
                  { label: 'Números', checked: genDigits, onChange: setGenDigits },
                  { label: 'Símbolos', checked: genSymbols, onChange: setGenSymbols },
                ].map((option) => (
                  <label
                    key={option.label}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition hover:bg-slate-50"
                  >
                    <input
                      type="checkbox"
                      checked={option.checked}
                      onChange={(event) => option.onChange(event.target.checked)}
                      className="h-3.5 w-3.5 accent-brand-600"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-3 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-3">
              {generated ? (
                <>
                  <p className="break-all font-mono text-sm font-bold text-slate-900" aria-live="polite">
                    {generated}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-slate-500">
                    {generatedAnalysis.length} caracteres · {formatBits(generatedAnalysis.effectiveEntropy, 0)} bits ·{' '}
                    {generatedAnalysis.level?.label}
                  </p>
                </>
              ) : (
                <p className="text-xs font-semibold text-slate-400">
                  Clique em “Gerar senha” para criar uma senha aleatória.
                </p>
              )}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <PrimaryButton onClick={handleGenerate}>
                <RefreshCw size={16} aria-hidden="true" /> Gerar senha
              </PrimaryButton>
              {generated ? (
                <GhostButton onClick={handleCopy} aria-label="Copiar senha gerada">
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  {copied ? 'Copiado!' : 'Copiar'}
                </GhostButton>
              ) : null}
              {generated ? (
                <GhostButton onClick={useGenerated} aria-label="Usar a senha gerada no medidor">
                  <ArrowRight size={16} aria-hidden="true" /> Usar no medidor
                </GhostButton>
              ) : null}
            </div>

            <p className="mt-2 flex items-start gap-1.5 text-[10px] leading-relaxed text-slate-500">
              <ShieldCheck size={12} className="mt-0.5 shrink-0" aria-hidden="true" />
              Gerada localmente no navegador. Nada é enviado pela rede.
            </p>
          </Card>

          <Card>
            <SectionTitle icon={<Target size={18} />} title="Missões do laboratório" hint="+10 pontos por missão" />
            <ul className="space-y-2">
              <MissionItem
                done={mission1}
                title="Criar uma senha Forte ou Muito forte"
                detail="Com 12 caracteres ou mais e sem padrões comuns."
              />
              <MissionItem
                done={mission2}
                title="Gerar uma senha com 16+ caracteres"
                detail="Ajuste o comprimento no gerador e clique em gerar."
              />
            </ul>
            <div className="mt-3">
              <Progress value={missionCount} max={2} label="Missões concluídas" />
            </div>
          </Card>

          <Card>
            <SectionTitle icon={<LockKeyhole size={18} />} title="Lema da aula" />
            <p className="text-sm font-extrabold leading-snug text-slate-900">
              Longa, única e com 2FA.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Comprimento vence complexidade: cada caractere a mais multiplica o trabalho do atacante. Uma senha
              longa, diferente em cada conta e protegida por verificação em duas etapas vale mais que uma senha
              curta cheia de símbolos.
            </p>
            <div className="mt-3">
              <Hint>
                Experimente testar <strong>P@ssw0rd!</strong>: parece forte, mas está nas listas de vazamentos e
                é quebrada em instantes.
              </Hint>
            </div>
          </Card>
        </div>
      </div>

      <Card className="mt-4">
        <SectionTitle
          icon={<Gauge size={18} />}
          title="Por que comprimento vence complexidade?"
          hint="Compare duas senhas com a mesma conta de entropia do medidor"
        />
        <p className="text-sm leading-relaxed text-slate-600">
          A entropia mede o número de tentativas necessárias para adivinhar a senha: cada bit dobra o espaço de
          busca. Adicionar classes de caracteres aumenta o alfabeto, mas <strong>cada caractere a mais</strong>{' '}
          multiplica as possibilidades — e é isso que faz a maior diferença.
        </p>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <ExampleCard
            label="Curta e “complexa”"
            password="Tr0ub4dor&3"
            note="Maiúsculas, números e símbolo, mas só 11 caracteres. Difícil de lembrar e ainda quebrável por força bruta."
            onTest={testPassword}
          />
          <ExampleCard
            label="Longa e simples"
            password="corretacavalobateriagrampo"
            note="Apenas minúsculas, porém 26 caracteres. O comprimento compensa a falta de símbolos e a entropia é muito maior."
            onTest={testPassword}
          />
        </div>

        <div className="mt-3 space-y-2">
          <Hint>
            Uma frase-senha longa e memorável (como “cavalo bateria grampo cola”) resiste muito mais que uma
            senha curta cheia de símbolos. Se o site limitar o tamanho, use o máximo permitido.
          </Hint>
          <p className="rounded-xl bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-500">
            Observação: a conta supõe que cada caractere é escolhido ao acaso. Frases montadas só com palavras
            muito comuns podem ser atacadas por dicionários — por isso o medidor também alerta para senhas e nomes
            conhecidos.
          </p>
        </div>
      </Card>

      <Card className="mt-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <SectionTitle
            icon={<ListChecks size={18} />}
            title="Quiz: 3 situações do dia a dia"
            hint="Cada resposta certa vale 10 pontos"
          />
          <span className="chip bg-slate-100 text-slate-700">{answeredCount}/3 respondidas</span>
        </div>
        <Progress value={answeredCount} max={3} label="Quiz respondido" />

        <div className="mt-4 space-y-3">
          {QUIZ.map((question, position) => (
            <QuizCard
              key={question.id}
              question={question}
              position={position}
              answer={quizAnswers[question.id]}
              onAnswer={(option) => answerQuiz(question.id, option)}
            />
          ))}
        </div>

        {answeredCount === QUIZ.length ? (
          <div className="mt-4">
            <Feedback
              status={quizCorrect === QUIZ.length ? 'correct' : 'info'}
              title={`Quiz concluído: ${quizCorrect} de ${QUIZ.length} acertos`}
            >
              {quizCorrect === QUIZ.length
                ? 'Excelente! Você já pensa como alguém que protege contas de verdade. Reinicie o desafio para praticar o medidor de novo.'
                : 'Releia as explicações de cada situação e observe como senha longa, senha única e 2FA se complementam. Você pode reiniciar o desafio e tentar novamente.'}
            </Feedback>
          </div>
        ) : null}
      </Card>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <PrimaryButton onClick={restart}>
          <RotateCcw size={16} aria-hidden="true" /> Reiniciar desafio
        </PrimaryButton>
        <span className="text-[11px] font-semibold text-slate-500">
          Limpa a senha, o gerador, as missões e o quiz.
        </span>
      </div>
    </Layout>
  )
}
