import { afterEach, describe, expect, it } from 'vitest'
import { createMatcher } from '../../../src/core/matcher'
import { createTranslator, type Translator } from '../../../src/core/translator'
import { zhCN } from '../../../src/locales/zh-CN'
import { zhTW } from '../../../src/locales/zh-TW'

describe.each([
  {
    name: '简体中文',
    bundle: zhCN,
    status: '设置状态',
    updated: '你的状态已更新。',
    validation: '验证失败',
    verifying: '验证中…',
    verifyingAscii: '验证中...'
  },
  {
    name: '繁體中文',
    bundle: zhTW,
    status: '設定狀態',
    updated: '你的狀態已更新。',
    validation: '驗證失敗',
    verifying: '驗證中…',
    verifyingAscii: '驗證中...'
  }
])('$name 个人资料状态与列表自动校验', locale => {
  let translator: Translator | undefined

  afterEach(() => {
    translator?.stop()
    translator = undefined
    document.body.replaceChildren()
    history.replaceState(null, '', '/')
  })

  it('按个人资料页路由翻译状态入口、更新提示和列表验证提示', () => {
    history.replaceState(null, '', '/1962257451?tab=stars')
    document.body.innerHTML =
      '<button><span class="Button-label"><div class="d-flex"><div class="user-status-message-wrapper"><div class="css-truncate css-truncate-target"><span class="color-fg-muted">Set status</span></div></div></div></span></button>' +
      '<div class="user-status-message-wrapper"><div class="css-truncate"><span>On vacation</span></div></div>' +
      '<div role="status">Your status has been updated.</div>'

    translator = createTranslator({ host: window, matcher: createMatcher(locale.bundle), translateTime: false })
    translator.start()

    expect(document.querySelector('button span')?.textContent).toBe(locale.status)
    expect(document.querySelectorAll('.user-status-message-wrapper')[1]?.textContent?.trim()).toBe('On vacation')
    expect(document.querySelector('[role="status"]')?.textContent).toBe(locale.updated)
  })

  it('在星标列表弹窗的 auto-check 事件设置原生校验提示前翻译默认消息', () => {
    history.replaceState(null, '', '/1962257451?tab=stars')
    document.body.innerHTML =
      '<dialog open class="Overlay js-follow-list"><form class="js-user-list-form">' +
      '<auto-check src="/stars/1962257451/list-check?attr=name"><input id="user_list_name" required></auto-check>' +
      '<p class="js-user-list-error" hidden></p></form></dialog>'

    translator = createTranslator({ host: window, matcher: createMatcher(locale.bundle), translateTime: false })
    translator.start()

    const input = document.querySelector<HTMLInputElement>('#user_list_name')!
    const dispatchValidityMessage = (type: 'auto-check-start' | 'auto-check-error', source: string): void => {
      input.addEventListener(
        type,
        event => {
          const detail = (event as CustomEvent<{ setValidity: (message: string) => void }>).detail
          detail.setValidity(source)
        },
        { once: true }
      )
      input.dispatchEvent(
        new CustomEvent(type, {
          bubbles: true,
          detail: { message: source, setValidity: (message: string) => input.setCustomValidity(message) }
        })
      )
    }

    dispatchValidityMessage('auto-check-start', 'Verifying…')
    expect(input.validationMessage).toBe(locale.verifying)
    dispatchValidityMessage('auto-check-error', 'Validation failed')
    expect(input.validationMessage).toBe(locale.validation)
    dispatchValidityMessage('auto-check-start', 'Verifying...')
    expect(input.validationMessage).toBe(locale.verifyingAscii)
    dispatchValidityMessage('auto-check-error', 'Custom validation message')
    expect(input.validationMessage).toBe('Custom validation message')

    translator.stop()
    dispatchValidityMessage('auto-check-error', 'Validation failed')
    expect(input.validationMessage).toBe('Validation failed')
  })

  it('detail 对象不可改写时仍能翻译输入框的原生校验消息', async () => {
    history.replaceState(null, '', '/1962257451?tab=stars')
    document.body.innerHTML =
      '<dialog open class="Overlay js-follow-list"><form class="js-user-list-form">' +
      '<auto-check><input id="user_list_name" required></auto-check></form></dialog>'

    translator = createTranslator({ host: window, matcher: createMatcher(locale.bundle), translateTime: false })
    translator.start()

    const input = document.querySelector<HTMLInputElement>('#user_list_name')!
    const detail = Object.freeze({
      message: 'Validation failed',
      setValidity: (message: string) => input.setCustomValidity(message)
    })
    input.addEventListener('auto-check-error', () => detail.setValidity(detail.message), { once: true })
    input.dispatchEvent(new CustomEvent('auto-check-error', { bubbles: true, detail }))
    await Promise.resolve()

    expect(input.validationMessage).toBe(locale.validation)
  })
})
