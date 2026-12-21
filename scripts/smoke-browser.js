/* oxlint-disable eslint/no-unused-expressions -- Playwright CLI evaluates this function. */
async (page) => {
  const assert = (condition, message) => { if (!condition) throw new Error(message) }
  const base = new URL('.', page.url()).href
  const errors = []
  const requests = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('request', (request) => requests.push(new URL(request.url()).pathname))
  await page.goto(base + '#course')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.setViewportSize({ width: 320, height: 640 })

  for (const [route, title] of [
    ['course', 'Learn to read federal bills'], ['congress', 'Follow the bill'],
    ['review', 'Review'], ['reference', 'Quick reference'],
  ]) {
    await page.goto(base + '#' + route)
    await page.getByRole('heading', { name: title, exact: true }).waitFor({ timeout: 7000 })
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
    assert(fits, route + ' overflows at 320 px')
  }

  await page.goto(base + '#course')
  await page.getByRole('button', { name: 'Start Section 0' }).click()
  await page.getByRole('heading', { name: 'Where bill text lives' }).waitFor()
  const modules = requests.filter((path) => /\/assets\/(m\d+|p[a-z])-/.test(path))
  assert(modules.length === 1 && /\/m0-/.test(modules[0]), 'Opening Section 0 should load only its content')

  await page.getByRole('button', { name: 'Start the lesson' }).click()
  const check = page.getByRole('button', { name: 'Check yourself' })
  for (let i = 0; i < 20 && !(await check.count()); i++) await page.getByRole('button', { name: 'Next', exact: true }).click()
  await check.click()
  const heading = page.locator('.qask').locator('h1, h2').first()
  await heading.waitFor()
  assert(await heading.evaluate((node) => document.activeElement === node), 'Question must receive focus')
  await page.locator('.opts button').first().focus()
  await page.keyboard.press('2')
  assert(await page.locator('.opts button').nth(1).getAttribute('aria-pressed') === 'true', 'Scoped shortcut must select an answer')
  await page.getByRole('button', { name: 'Check, I’m guessing'.replace('’', "'") }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
  await page.getByRole('heading', { name: 'Bill, Act, Public Law, Statutes at Large' }).waitFor()

  await page.evaluate(() => { window.confirm = () => true })
  await page.getByRole('button', { name: 'Drill', exact: true }).click()
  await page.locator('.opts button').first().click()
  await page.getByRole('button', { name: /Check, I.m guessing/ }).click()
  const verdict = await page.locator('.verdict').innerText()
  await page.reload()
  await page.getByRole('button', { name: /Resume drill · 1 of/ }).click()
  await page.locator('.verdict').waitFor()
  assert(await page.locator('.verdict').innerText() === verdict, 'Reload should preserve submitted feedback')
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
  await page.getByText(/Drill · 2 of/).last().waitFor()
  await page.getByRole('button', { name: 'Drill', exact: true }).click()
  await page.getByText(/Drill · 2 of/).last().waitFor()

  await page.goto(base + 'sections/m1-anatomy-of-a-bill/')
  await page.getByRole('heading', { name: 'Anatomy of a bill', exact: true }).waitFor()
  await page.getByRole('button', { name: 'Gauntlet', exact: true }).click()
  await page.locator('.qask h1').waitFor()
  for (let i = 0; i < 10; i++) {
    assert(await page.locator('.lines .hl, .qlink').count() === 0, 'Gauntlet revealed evidence before submitting')
    assert(await page.locator('.qmeta').innerText().then((text) => !text.includes('Comment on line')), 'Gauntlet revealed line coordinates')
    await page.locator('.opts button').first().click()
    await page.getByRole('button', { name: /Check, I.m guessing/ }).click()
    await page.getByRole('button', { name: 'Continue', exact: true }).click()
  }
  await page.locator('main h1').waitFor()

  await page.route(/\/assets\/m2-.*\.json$/, (route) => route.abort(), { times: 1 })
  await page.goto(base + '#m2')
  await page.getByRole('heading', { name: 'Couldn’t open this page' }).waitFor()
  await page.getByRole('button', { name: 'Retry', exact: true }).click()
  await page.getByRole('heading', { name: 'Outline and citation', exact: true }).waitFor()

  await page.evaluate(() => {
    const key = 'markup.v1'
    const state = JSON.parse(localStorage.getItem(key))
    // Drop earlier sections' seen questions: the Gauntlet would mix two in, and one could come up first.
    state.seen = Array.from({ length: 10 }, (_, i) => `m18.g${i + 1}`)
    const ids = Array.from({ length: 22 }, (_, i) => `m0.d${i + 1}`)
    state.srs = Object.fromEntries(ids.map((id) => [id, { box: 0, due: Date.now() - 1000 }]))
    localStorage.setItem(key, JSON.stringify(state))
  })
  await page.goto(base + '#m18')
  await page.reload()
  await page.getByRole('button', { name: 'Gauntlet', exact: true }).click()
  const line = page.getByLabel('Which line controls the answer?')
  await line.waitFor()
  assert(await page.locator('.opts button').count() === 0, 'Evidence step must hide answer choices')
  await line.selectOption('2')
  await page.getByRole('button', { name: 'Show answer choices' }).click()
  await page.locator('.opts button').first().waitFor()

  await page.goto(base + '#review')
  await page.getByRole('button', { name: 'Start review · 20' }).click()
  await page.locator('.opts button').first().click()
  await page.getByRole('button', { name: /Check, I.m guessing/ }).click()
  await page.reload()
  await page.getByRole('button', { name: 'Resume review · 1 of 20' }).click()
  await page.locator('.verdict').waitFor()
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
  for (let i = 1; i < 20; i++) {
    await page.locator('.opts button').first().click()
    await page.getByRole('button', { name: /Check, I.m guessing/ }).click()
    await page.getByRole('button', { name: 'Continue', exact: true }).click()
  }
  await page.getByText('2 questions due.', { exact: true }).waitFor()
  await page.getByRole('button', { name: 'Start next batch · 2' }).waitFor()

  await page.goto(base + '#reference/progress')
  await page.getByRole('heading', { name: 'Progress backup' }).waitFor()
  await page.evaluate(() => { window.confirm = () => true })
  await page.locator('#progress-file').setInputFiles({
    name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('invalid'),
  })
  await page.getByRole('button', { name: 'Restore progress' }).click()
  await page.getByRole('alert').getByText('Choose a valid Markup backup file.').waitFor()
  await page.locator('#progress-file').setInputFiles({
    name: 'markup-progress.json', mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ version: 1, progress: {
      seen: ['m0.d1'], modules: { m0: { lessonDone: true } }, srs: {},
      calib: { sureRight: 0, sureWrong: 0, guessRight: 0, guessWrong: 0 },
    } })),
  })
  await page.getByRole('button', { name: 'Restore progress' }).click()
  await page.getByText('Progress restored.', { exact: true }).waitFor()

  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('markup.v1')))
  await page.goto(base + '#course')
  const reset = page.getByRole('button', { name: 'Reset progress' })
  await page.evaluate(() => { window.confirm = () => false })
  await reset.click()
  assert((await saved()).modules.m0?.lessonDone, 'Canceling a reset must keep progress')
  await page.evaluate(() => { window.confirm = () => true })
  await reset.click()
  await page.getByText('Progress reset.', { exact: true }).waitFor()
  const after = await saved()
  assert(!after.seen.length && !Object.keys(after.modules).length, 'Reset must clear saved progress')
  await page.getByRole('button', { name: 'Start Section 0' }).waitFor()

  assert(errors.length === 0, errors.join('\n'))
  return 'Passed: narrow reflow, targeted content loading, keyboard submission, saved feedback, resume, legacy and static routes, hint-free Gauntlet, network recovery, capstone evidence, Review batches, backup validation, and progress reset.'
}
