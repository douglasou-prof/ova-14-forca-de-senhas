export type StrengthLevel = {
  index: number
  label: string
  bar: string
  chip: string
  text: string
  feedback: string
}

export const LEVELS: StrengthLevel[] = [
  {
    index: 0,
    label: 'Muito fraca',
    bar: 'bg-rose-500',
    chip: 'bg-rose-100 text-rose-800',
    text: 'text-rose-700',
    feedback: 'Seria quebrada em segundos por um ataque de dicionário ou de força bruta.',
  },
  {
    index: 1,
    label: 'Fraca',
    bar: 'bg-orange-500',
    chip: 'bg-orange-100 text-orange-800',
    text: 'text-orange-700',
    feedback: 'Ainda é fácil de adivinhar. Aumente o comprimento e fuja de palavras comuns.',
  },
  {
    index: 2,
    label: 'Média',
    bar: 'bg-amber-500',
    chip: 'bg-amber-100 text-amber-900',
    text: 'text-amber-700',
    feedback: 'Resiste a ataques casuais, mas não a equipamentos dedicados.',
  },
  {
    index: 3,
    label: 'Forte',
    bar: 'bg-lime-500',
    chip: 'bg-lime-100 text-lime-800',
    text: 'text-lime-700',
    feedback: 'Boa proteção para a maioria das contas.',
  },
  {
    index: 4,
    label: 'Muito forte',
    bar: 'bg-emerald-500',
    chip: 'bg-emerald-100 text-emerald-800',
    text: 'text-emerald-700',
    feedback: 'Excelente: longa e imprevisível, com tempo de quebra astronômico.',
  },
]

export const ATTEMPTS_PER_SECOND = 10_000_000_000
export const UNIVERSE_SECONDS = 13.8e9 * 365.25 * 24 * 3600

const LOWER = 'abcdefghijklmnopqrstuvwxyz'
const UPPER = LOWER.toUpperCase()
const DIGITS = '0123456789'
export const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?/'

const SYMBOL_COUNT = 32
const LOWER_COUNT = 26
const UPPER_COUNT = 26
const DIGIT_COUNT = 10

const COMMON_PASSWORDS = [
  '123456',
  '123456789',
  '12345678',
  '1234567',
  '12345',
  '1234',
  '111111',
  '000000',
  '123123',
  '654321',
  '987654321',
  'password',
  'senha',
  'senha123',
  'senha@123',
  'qwerty',
  'abc123',
  'admin',
  'admin123',
  'letmein',
  'welcome',
  'iloveyou',
  'monkey',
  'dragon',
  'football',
  'brasil',
  'flamengo',
  'corinthians',
  'palmeiras',
  '1q2w3e4r',
  'ifpr',
  'ifpr2024',
  'aluno',
  'professor',
  'escola',
  'computador',
  'internet',
  'windows',
  'linux',
]

const COMMON_NAMES = [
  'joao',
  'maria',
  'ana',
  'pedro',
  'lucas',
  'gabriel',
  'julia',
  'mateus',
  'guilherme',
  'enzo',
  'lorenzo',
  'yasmin',
  'beatriz',
  'mariana',
  'rafael',
  'felipe',
  'gustavo',
  'douglas',
  'bruno',
  'carla',
  'paulo',
  'thiago',
  'eduarda',
  'larissa',
  'vinicius',
  'sophia',
  'helena',
  'alice',
  'laura',
  'davi',
  'arthur',
  'bernardo',
  'miguel',
  'heitor',
  'theo',
  'cecilia',
]

const SEQUENCES = [
  '1234',
  '2345',
  '3456',
  '4567',
  '5678',
  '6789',
  '7890',
  'abcd',
  'bcde',
  'cdef',
  'defg',
  'qwer',
  'wert',
  'erty',
  'asdf',
  'sdfg',
  'zxcv',
  'xcvb',
  'qazw',
  'wsxc',
  '1q2w',
  '2w3e',
  '3e4r',
  '2024',
  '2025',
  '2026',
]

const LEET: Record<string, string> = {
  '0': 'o',
  '1': 'i',
  '3': 'e',
  '4': 'a',
  '5': 's',
  '7': 't',
  '8': 'b',
  '9': 'g',
  '@': 'a',
  $: 's',
  '!': 'i',
}

export type PasswordCheck = {
  id: string
  label: string
  ok: boolean
  detail: string
}

export type Analysis = {
  length: number
  hasLower: boolean
  hasUpper: boolean
  hasDigit: boolean
  hasSymbol: boolean
  alphabet: number
  entropy: number
  effectiveEntropy: number
  penaltyFactor: number
  common: string | null
  name: string | null
  hasSequence: boolean
  hasRepeat: boolean
  levelIndex: number
  level: StrengthLevel | null
  crackSeconds: number
  crackLabel: string
  checks: PasswordCheck[]
}

function plainLower(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '')
}

function leetLower(value: string): string {
  return value
    .toLowerCase()
    .replace(/[01345789@$!]/g, (char) => LEET[char] ?? char)
    .replace(/[^a-z0-9]/g, '')
}

export function formatCrackTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return 'mais que a idade do universo'
  if (seconds <= 0) return 'instantâneo'
  if (seconds < 1) return 'menos de 1 segundo'
  if (seconds >= UNIVERSE_SECONDS) return 'mais que a idade do universo'

  const plural = (value: number, one: string, many: string) => {
    const rounded = Math.max(1, Math.round(value))
    return `${rounded} ${rounded === 1 ? one : many}`
  }

  if (seconds < 60) return plural(seconds, 'segundo', 'segundos')

  const minutes = seconds / 60
  if (minutes < 60) return plural(minutes, 'minuto', 'minutos')

  const hours = minutes / 60
  if (hours < 24) return plural(hours, 'hora', 'horas')

  const days = hours / 24
  if (days < 30.44) return plural(days, 'dia', 'dias')

  const months = days / 30.44
  if (months < 12) return plural(months, 'mês', 'meses')

  const years = days / 365.25
  if (years < 1000) return plural(years, 'ano', 'anos')

  if (years < 1e6) {
    const thousands = Math.round(years / 1000)
    return `${thousands.toLocaleString('pt-BR')} mil anos`
  }
  if (years < 1e9) {
    const millions = Math.round(years / 1e6)
    return `${millions.toLocaleString('pt-BR')} milhões de anos`
  }
  const billions = Math.round(years / 1e9)
  return `${billions.toLocaleString('pt-BR')} bilhões de anos`
}

export function formatBits(value: number, digits = 1): string {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

export function crackSecondsFor(entropy: number): number {
  if (entropy <= 0) return 0
  const log10Seconds = entropy * Math.log10(2) - Math.log10(2 * ATTEMPTS_PER_SECOND)
  if (log10Seconds > 300) return Number.POSITIVE_INFINITY
  return Math.pow(10, log10Seconds)
}

function hasRepeatedPattern(value: string): boolean {
  const lower = value.toLowerCase()
  if (/(.)\1{2,}/.test(lower)) return true
  if (/^(.{2,4})\1+$/.test(lower)) return true
  return false
}

export function analyzePassword(value: string): Analysis {
  const length = value.length
  const hasLower = /[a-z]/.test(value)
  const hasUpper = /[A-Z]/.test(value)
  const hasDigit = /[0-9]/.test(value)
  const hasSymbol = /[^a-zA-Z0-9]/.test(value)

  let alphabet = 0
  if (hasLower) alphabet += LOWER_COUNT
  if (hasUpper) alphabet += UPPER_COUNT
  if (hasDigit) alphabet += DIGIT_COUNT
  if (hasSymbol) alphabet += SYMBOL_COUNT

  const entropy = length > 0 && alphabet > 0 ? length * Math.log2(alphabet) : 0

  const plain = plainLower(value)
  const leet = leetLower(value)
  const exactCommon = COMMON_PASSWORDS.find((item) => plain === item || leet === item) ?? null
  const embeddedCommon =
    COMMON_PASSWORDS.find(
      (item) =>
        item.length >= 5 &&
        /^[a-z]+$/.test(item) &&
        plain.length <= 20 &&
        (plain.includes(item) || leet.includes(item)),
    ) ?? null
  const common = exactCommon ?? embeddedCommon
  const name = common
    ? null
    : COMMON_NAMES.find((item) => item.length >= 4 && (plain.includes(item) || leet.includes(item))) ?? null

  const hasSequence = SEQUENCES.some((item) => plain.includes(item) || leet.includes(item))
  const hasRepeat = hasRepeatedPattern(value)

  let penaltyFactor = 1
  if (hasSequence) penaltyFactor *= 0.6
  if (hasRepeat) penaltyFactor *= 0.4
  if (name) penaltyFactor *= 0.5

  let effectiveEntropy = entropy * penaltyFactor
  if (common) effectiveEntropy = Math.min(entropy, 10)
  if (length === 0) effectiveEntropy = 0

  let levelIndex = -1
  if (length > 0) {
    if (common) levelIndex = 0
    else if (effectiveEntropy < 28) levelIndex = 0
    else if (effectiveEntropy < 36) levelIndex = 1
    else if (effectiveEntropy < 60) levelIndex = 2
    else if (effectiveEntropy < 80) levelIndex = 3
    else levelIndex = 4
  }

  const level = levelIndex >= 0 ? LEVELS[levelIndex] : null
  const crackSeconds = length > 0 ? crackSecondsFor(effectiveEntropy) : 0

  const checks: PasswordCheck[] = [
    {
      id: 'length',
      label: '12 caracteres ou mais',
      ok: length >= 12,
      detail: length === 0 ? 'O comprimento é o fator mais importante.' : `Você tem ${length} caractere${length === 1 ? '' : 's'}.`,
    },
    {
      id: 'upper',
      label: 'Letras maiúsculas',
      ok: hasUpper,
      detail: 'A–Z',
    },
    {
      id: 'lower',
      label: 'Letras minúsculas',
      ok: hasLower,
      detail: 'a–z',
    },
    {
      id: 'digits',
      label: 'Números',
      ok: hasDigit,
      detail: '0–9',
    },
    {
      id: 'symbols',
      label: 'Símbolos',
      ok: hasSymbol,
      detail: '! @ # $ % & *',
    },
    {
      id: 'patterns',
      label: 'Sem sequências comuns',
      ok: length > 0 && !hasSequence && !hasRepeat && !common,
      detail: 'Evite 1234, qwerty, abcd, aaaa e senhas de listas.',
    },
  ]

  return {
    length,
    hasLower,
    hasUpper,
    hasDigit,
    hasSymbol,
    alphabet,
    entropy,
    effectiveEntropy,
    penaltyFactor,
    common,
    name,
    hasSequence,
    hasRepeat,
    levelIndex,
    level,
    crackSeconds,
    crackLabel: length > 0 ? formatCrackTime(crackSeconds) : '—',
    checks,
  }
}

export type GeneratorOptions = {
  length: number
  upper: boolean
  digits: boolean
  symbols: boolean
}

function randomInt(max: number): number {
  if (max <= 0) return 0
  const limit = Math.floor(0x100000000 / max) * max
  const buffer = new Uint32Array(1)
  let value = 0
  do {
    window.crypto.getRandomValues(buffer)
    value = buffer[0]
  } while (value >= limit)
  return value % max
}

export function generatePassword(options: GeneratorOptions): string {
  const length = Math.max(8, Math.min(32, Math.round(options.length)))
  const sets: string[] = [LOWER]
  if (options.upper) sets.push(UPPER)
  if (options.digits) sets.push(DIGITS)
  if (options.symbols) sets.push(SYMBOLS)

  const all = sets.join('')
  const chars: string[] = sets.map((set) => set[randomInt(set.length)])

  while (chars.length < length) {
    chars.push(all[randomInt(all.length)])
  }

  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1)
    const temp = chars[i]
    chars[i] = chars[j]
    chars[j] = temp
  }

  return chars.slice(0, length).join('')
}

export function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text)
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '-1000px'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  document.execCommand('copy')
  document.body.removeChild(area)
  return Promise.resolve()
}
