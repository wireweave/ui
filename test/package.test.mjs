import assert from 'node:assert/strict'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Button } from '@wireweave/ui'
import { getThemeInitScript } from '@wireweave/ui/server'

test('the built Button renders its disabled state and label on the server', () => {
  const html = renderToStaticMarkup(createElement(Button, { disabled: true }, 'Save'))
  assert.match(html, /^<button\b[^>]*\sdisabled=""[^>]*>Save<\/button>$/)
})

test('the stored light theme overrides a dark system preference before hydration', () => {
  const classes = new Set(['dark', 'app'])
  runInNewContext(getThemeInitScript(), {
    localStorage: { getItem: (key) => (key === 'wireweave-theme' ? 'light' : null) },
    window: { matchMedia: () => ({ matches: true }) },
    document: {
      documentElement: {
        classList: {
          add: (name) => classes.add(name),
          remove: (...names) => names.forEach((name) => classes.delete(name)),
        },
      },
    },
  })
  assert.deepEqual([...classes], ['app', 'light'])
})
