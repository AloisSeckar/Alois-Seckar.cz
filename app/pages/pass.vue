<script setup lang="ts">
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
const UPPERCASE = LOWERCASE.toUpperCase()
const DIGITS = '0123456789'
const SPECIALS = '.,_?!@#$%^&*(){|}[]=+-~'
const MIN_LENGTH = 1
const MAX_LENGTH = 999
const DEFAULT_LENGTH = 10

const length = ref(DEFAULT_LENGTH)
const useUppers = ref(true)
const useNumbers = ref(true)
const useSpecials = ref(true)
const password = ref('- generovat -')

// Rejection sampling keeps every character equally likely.
function randomIndex(max: number): number {
  const limit = 0x100000000 - (0x100000000 % max)
  const buffer = new Uint32Array(1)
  let value: number
  do {
    crypto.getRandomValues(buffer)
    value = buffer[0]!
  } while (value >= limit)
  return value % max
}

function clampLength(value: unknown): number {
  const parsed = Math.trunc(Number(value)) || DEFAULT_LENGTH
  return Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, parsed))
}

function generate() {
  let charset = LOWERCASE
  if (useUppers.value) charset += UPPERCASE
  if (useNumbers.value) charset += DIGITS
  if (useSpecials.value) charset += SPECIALS

  length.value = clampLength(length.value)
  password.value = Array.from(
    { length: length.value },
    () => charset.charAt(randomIndex(charset.length)),
  ).join('')
}
</script>

<template>
  <div>
    <header class="my-1">
      <NuxtLink to="/">
        <h1>Alois-Seckar.cz</h1>
      </NuxtLink>
    </header>
    <section id="content" class="mb-8">
      <h2>Generátor hesla</h2>
      <div class="mb-2 text-left">
        Generování náhodného řetězce, který lze použít jako heslo.
      </div>
      <ul class="mb-8! pl-8 text-left list-outside list-disc marker:text-[#e1b400]">
        <li>
          Vždy se použijí malá písmena <span class="text-[#e1b400]">a-z</span>,
          dále lze přidat velká písmena <span class="text-[#e1b400]">A-Z</span>,
          číslice <span class="text-[#e1b400]">0-9</span>
          a&nbsp;speciální znaky <span class="text-[#e1b400]">.,_?!@#$%^&*(){|}[]=-+~</span>
        </li>
        <li>
          Délka řetězce je volitelná (výchozí nastavení je {{ DEFAULT_LENGTH }}).
        </li>
        <li>
          Nic se neukládá, každé vygenerování vytvoří nový řetězec.
        </li>
      </ul>

      <div class="content-block">
        <div class="rounded-lg border border-[#e1b400] bg-slate-800 p-4 text-xl break-all text-[#2dd4bf]">
          <pre class="whitespace-pre-wrap font-mono">{{ password }}</pre>
        </div>

        <form class="mt-4" @submit.prevent="generate">
          <div class="mb-3 flex flex-wrap items-center justify-center gap-2">
            <label for="length" class="font-bold text-[#e1b400]">Délka:</label>
            <input
              id="length"
              v-model.number="length"
              type="number"
              name="length"
              :min="MIN_LENGTH"
              :max="MAX_LENGTH"
              class="w-20 rounded border border-slate-600 bg-slate-800 px-2 py-1 text-white">
          </div>
          <div class="mb-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
            <label class="flex items-center gap-2 font-bold text-[#e1b400]">
              <input type="checkbox" checked disabled class="size-4 appearance-auto! accent-[#2dd4bf]">
              Malá písmena
            </label>
            <label class="flex items-center gap-2 font-bold text-[#e1b400]">
              <input v-model="useUppers" type="checkbox" name="uppers" class="size-4 appearance-auto! accent-[#2dd4bf]">
              Velká písmena
            </label>
            <label class="flex items-center gap-2 font-bold text-[#e1b400]">
              <input v-model="useNumbers" type="checkbox" name="numbers" class="size-4 appearance-auto! accent-[#2dd4bf]">
              Číslice
            </label>
            <label class="flex items-center gap-2 font-bold text-[#e1b400]">
              <input v-model="useSpecials" type="checkbox" name="specials" class="size-4 appearance-auto! accent-[#2dd4bf]">
              Speciální znaky
            </label>
          </div>
          <button
            type="submit"
            class="rounded bg-[#e1b400] px-4 py-1 font-bold text-slate-900 hover:bg-[#c9a000] cursor-pointer">
            Generovat
          </button>
        </form>
      </div>
    </section>
    <ThePageFooter />
  </div>
</template>
