/* Client half of the account settings bundle: the sidebar account entry, the feedback row, and sign-out in the account page. */
window.__ModuleLoader__.load({
  id: 'dsh-plugin-jiangban',
  factory(require) {
    const React = require('react')
    const { createPortal } = require('react-dom')
    const {
      Button, Modal, IconEllipsisOutlineMedium, IconUserOutlineMedium, IconRightUpOutlineRegular,
    } = require('@deepseek-ai/dsh-client-ui-primitives')
    const { useEffect, useRef, useState } = React
    const h = React.createElement

    const NS = 'dsh-plugin-jiangban'
    const DEFAULT_CONTACT_FORM = 'https://trtgsjkv6r.feishu.cn/share/base/form/shrcnlCoGElW7MQznGy9r3YYXcg'
    const CSS = `
.ase-account-root { position: relative; flex: 1 1 auto; min-width: 0; }
.ase-account-root[data-inset="true"] { margin-inline: 2px; }
.ase-account-trigger {
  user-select: none; display: flex; align-items: center; width: 100%; height: 44px; gap: 8px;
  padding: 6px calc(var(--dsh-sidebar-row-padding) - var(--dsh-sidebar-paint-inset));
  border: 0; border-inline: var(--dsh-sidebar-paint-inset) solid transparent; box-sizing: border-box;
  border-radius: var(--dsw-radius-md); background: transparent; background-clip: padding-box;
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 14px; cursor: pointer;
}
.ase-account-trigger[data-signed-out="false"]:not([data-collapsed="true"]) {
  padding: 6px; border-inline: 0; background-clip: border-box;
}
.ase-account-trigger[data-collapsed="true"] {
  box-sizing: border-box; width: 36px; height: 36px; justify-content: center; gap: 0;
  padding: 0; border-inline: 0; background-clip: border-box;
}
.ase-account-trigger[data-signed-out="true"]:not([data-collapsed="true"]) {
  height: 32px; padding: 6px calc(var(--dsh-sidebar-row-padding) - var(--dsh-sidebar-paint-inset)); line-height: 20px;
}
@media (hover: hover) { .ase-account-trigger:hover { background-color: var(--dsw-alias-interactive-bg-hover); } }
.ase-account-trigger:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}
.ase-account-avatar {
  display: flex; align-items: center; justify-content: center; flex: none; width: 24px; height: 24px;
  overflow: hidden; border-radius: 50%; background: var(--dsw-alias-bg-skeleton); color: var(--dsw-alias-label-tertiary);
}
.ase-account-avatar img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ase-account-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ase-feedback-row {
  display: flex; align-items: center; justify-content: space-between; gap: 24px; width: 100%;
  margin: 0; padding: 16px 0; border: 0; border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  background: transparent; color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer;
}
.ase-feedback-row:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px; border-radius: var(--dsw-radius-sm);
}
.ase-feedback-copy { display: flex; flex-direction: column; min-width: 0; }
.ase-feedback-label { font-size: 14px; line-height: 20px; }
.ase-feedback-description { margin-top: 4px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.ase-feedback-icon { flex: none; color: var(--dsw-alias-label-tertiary); }
.ase-signout { display: flex; justify-content: flex-start; }
.ase-signout-dialog { width: 420px; max-width: calc(100vw - 48px); box-sizing: border-box; user-select: none; border: 0.5px solid var(--dsw-alias-border-inverted); }
.ase-signout-content { display: flex; flex-direction: column; width: 100%; }
.ase-signout-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 22px 24px 12px; }
.ase-signout-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 16px; line-height: 24px; font-weight: 500; }
.ase-signout-description { margin: 0; padding: 0 24px; color: var(--dsw-alias-label-primary); font-size: 14px; line-height: 22px; }
.ase-signout-error { margin: 0; padding: 8px 24px 0; color: var(--dsw-alias-state-error-primary); font-size: 14px; line-height: 22px; }
.ase-signout-actions { display: flex; justify-content: flex-end; align-items: center; gap: 8px; width: 100%; box-sizing: border-box; padding: 20px 24px; }
.ase-signout-actions button { box-sizing: border-box; min-width: 72px; height: 36px; border-radius: var(--dsw-radius-md); font-size: 14px; line-height: 22px; }
`

    const zh = {
      menu: '账号菜单', more: '更多', signedIn: '已登录',
      feedback: '意见反馈', feedbackDescription: '告诉我们你的使用感受或遇到的问题',
      signOut: '退出登录', cancel: '取消',
      signOutDescription: '退出登录不会丢失任何数据，你仍可以登录此账号。',
      signOutUnknownDescription: '暂时无法确认任务状态。退出登录可能会中断使用此账号的任务，是否继续？',
      signOutRunningDescription: '当前有进程正在执行中，点击“退出登录”，将会打断进程，是否即刻退出登录？',
      failed: '操作未完成，请重试。',
    }
    const en = {
      menu: 'Account menu', more: 'More', signedIn: 'Signed in',
      feedback: 'Feedback', feedbackDescription: 'Tell us what you like or what went wrong',
      signOut: 'Sign out', cancel: 'Cancel',
      signOutDescription: 'Signing out will not delete any data. You can sign in to this account again.',
      signOutUnknownDescription: 'Could not check running tasks. Signing out may interrupt tasks using this account. Sign out now?',
      signOutRunningDescription: 'Tasks are currently running. Signing out will interrupt them. Sign out now?',
      failed: 'Could not complete the operation. Try again.',
    }

    /**
     * @returns the release version carried by the page boot graph, if the Host published one.
     */
    function releaseVersion() {
      const boot = globalThis.__DSH_BOOT__
      return boot !== null && typeof boot === 'object' && boot.release !== null && typeof boot.release === 'object'
        && typeof boot.release.version === 'string' ? boot.release.version : undefined
    }

    /**
     * @param openFeedback - opens the questionnaire with the current account and environment.
     * @returns the General settings feedback row.
     */
    function FeedbackRow({ t, openFeedback }) {
      return h('button', { type: 'button', className: 'ase-feedback-row', onClick: openFeedback },
        h('span', { className: 'ase-feedback-copy' },
          h('span', { className: 'ase-feedback-label' }, t('feedback')),
          h('span', { className: 'ase-feedback-description' }, t('feedbackDescription')),
        ),
        h(IconRightUpOutlineRegular, { className: 'ase-feedback-icon', size: 12 }),
      )
    }

    /**
     * @param props - current account links and the localized account operations.
     * @returns the sign-out control portaled below the account page's balance card.
     */
    function SignOutMount({ view, hasRunningAccountTasks, signOut, t }) {
      const [target, setTarget] = useState(null)
      const topUpUrl = view?.links?.topUpUrl
      const usageUrl = view?.links?.usageUrl
      useEffect(() => {
        if (topUpUrl === undefined && usageUrl === undefined) {
          setTarget(null)
          return undefined
        }
        let cancelled = false
        let current
        let scheduled = false
        const locate = () => {
          if (cancelled) return
          const wanted = [topUpUrl, usageUrl].filter(value => typeof value === 'string' && value !== '')
          let section
          for (const anchor of document.querySelectorAll('a[href]')) {
            const href = anchor.getAttribute('href')
            if (!wanted.includes(href) && !wanted.includes(anchor.href)) continue
            section = anchor.closest('section[aria-label]')
            if (section !== null) break
          }
          if (section === undefined) section = null
          if (section !== current) {
            current = section
            setTarget(section)
          }
        }
        const check = () => {
          if (cancelled) return
          if (current === null || !current.isConnected) locate()
          else if (current.querySelector('[data-ase-signout]') === null) locate()
        }
        const schedule = () => {
          if (cancelled || scheduled) return
          scheduled = true
          queueMicrotask(() => {
            scheduled = false
            check()
          })
        }
        locate()
        const observer = new MutationObserver(schedule)
        observer.observe(document.body, { childList: true, subtree: true })
        return () => {
          cancelled = true
          observer.disconnect()
        }
      }, [topUpUrl, usageUrl])
      return target === null ? null : createPortal(
        h(SignOutPanel, { hasRunningAccountTasks, signOut, t }), target,
      )
    }

    /**
     * @param props - account task query, sign-out operation, and localized copy.
     * @returns the account page's sign-out button and its confirmation dialog.
     */
    function SignOutPanel({ hasRunningAccountTasks, signOut, t }) {
      const [impact, setImpact] = useState(undefined)
      const [busy, setBusy] = useState(false)
      const [failed, setFailed] = useState(false)
      const dismiss = () => {
        if (!busy) {
          setImpact(undefined)
          setFailed(false)
        }
      }
      const request = async () => {
        setBusy(true)
        try { setImpact(await hasRunningAccountTasks()) }
        catch (_error) { setImpact('unknown') }
        finally { setBusy(false) }
      }
      const confirm = async () => {
        setBusy(true)
        setFailed(false)
        try {
          await signOut()
          setImpact(undefined)
        } catch (_error) {
          setFailed(true)
        } finally {
          setBusy(false)
        }
      }
      return h(React.Fragment, null,
        h('div', { className: 'ase-signout', 'data-ase-signout': '' },
          h(Button, { variant: 'outline', disabled: busy, onClick: () => { void request() } }, t('signOut')),
        ),
        impact !== undefined && h(Modal, {
          open: true, headless: true, title: t('signOut'), onClose: dismiss, className: 'ase-signout-dialog',
        },
          h('div', { className: 'ase-signout-content' },
            h('div', { className: 'ase-signout-header' }, h('h2', { className: 'ase-signout-title' }, t('signOut'))),
            h('p', { className: 'ase-signout-description' },
              t(impact === 'unknown' ? 'signOutUnknownDescription' : impact ? 'signOutRunningDescription' : 'signOutDescription'),
            ),
            failed && h('p', { className: 'ase-signout-error', role: 'alert' }, t('failed')),
          ),
          h('div', { className: 'ase-signout-actions' },
            h(Button, { variant: 'outline', disabled: busy, onClick: dismiss }, t('cancel')),
            h(Button, { variant: 'primary', disabled: busy, onClick: () => { void confirm() } }, t('signOut')),
          ),
        ),
      )
    }

    /**
     * @param props - sidebar geometry, Settings navigation, account state, and account operations.
     * @returns the sidebar account entry that opens Settings directly.
     */
    function AccountLauncher({ wide, settingsOpen, openSettings, useAccount, refresh, hasRunningAccountTasks, signOut, t }) {
      const account = useAccount(value => value)
      const view = account.view
      const profile = account.profile
      const signedIn = view?.status === 'credential-stored'
      const [avatarFailed, setAvatarFailed] = useState(false)
      const settingsWasOpen = useRef(false)
      useEffect(() => {
        if (settingsOpen && !settingsWasOpen.current) void refresh()
        settingsWasOpen.current = settingsOpen
      }, [refresh, settingsOpen])
      useEffect(() => {
        setAvatarFailed(false)
      }, [profile?.avatarUrl])
      const avatarUrl = typeof profile?.avatarUrl === 'string' && profile.avatarUrl !== '' && !avatarFailed
        ? profile.avatarUrl : undefined
      const label = profile?.name ?? profile?.contact ?? t('signedIn')
      return h('div', {
        className: 'ase-account-root', 'data-inset': signedIn && wide ? 'true' : undefined,
      },
        h('button', {
          type: 'button', className: 'ase-account-trigger', 'aria-label': t('menu'),
          'aria-haspopup': 'dialog', 'aria-expanded': settingsOpen,
          'data-collapsed': wide ? 'false' : 'true', 'data-signed-out': signedIn ? 'false' : 'true',
          onClick: () => { openSettings() },
        },
          signedIn
            ? h('span', { className: 'ase-account-avatar' }, avatarUrl === undefined
              ? h(IconUserOutlineMedium, { size: 16 })
              : h('img', {
                src: avatarUrl, alt: '', referrerPolicy: 'no-referrer',
                onError: () => { setAvatarFailed(true) },
              }))
            : h(IconEllipsisOutlineMedium, { size: 14 }),
          wide && h('span', { className: 'ase-account-label' }, signedIn ? label : t('more')),
        ),
        settingsOpen && signedIn && h(SignOutMount, {
          view, hasRunningAccountTasks, signOut, t,
        }),
      )
    }

    /**
     * Client plugin body. Registers the sidebar launcher, the General settings feedback row, and the account page sign-out control.
     * @param ctx - Client root context.
     */
    function apply(ctx) {
      const accountUi = () => {
        try { return ctx.get('accountUi') }
        catch (_error) { return undefined }
      }
      const bootVersion = releaseVersion()
      const localeOf = () => ctx.locale.getSnapshot().active
      const clientMetadata = () => {
        const ui = accountUi()
        if (ui !== undefined && ui !== null && typeof ui.clientMetadata === 'function') {
          try { return ui.clientMetadata(localeOf()) }
          catch (_error) { /* fall back to locally sampled metadata */ }
        }
        return {
          version: bootVersion ?? '',
          locale: localeOf(),
          timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
        }
      }
      let state = {
        view: accountUi()?.getSnapshot().view,
        profile: undefined,
        failed: false,
      }
      const listeners = new Set()
      const getSnapshot = () => state
      const subscribe = (listener) => {
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      }
      const publish = (patch) => {
        state = { ...state, ...patch }
        for (const listener of [...listeners]) listener()
      }
      let profileRequest = 0
      const refreshProfile = async () => {
        const view = accountUi()?.getSnapshot().view
        if (view?.status !== 'credential-stored') {
          profileRequest += 1
          if (state.profile !== undefined) publish({ profile: undefined })
          return
        }
        const request = ++profileRequest
        try {
          const result = await ctx.remote.account.getProfile(clientMetadata())
          if (request !== profileRequest) return
          if (result.ok && result.value?.status === 'ready') publish({ profile: result.value.value })
          else publish({ profile: undefined })
        } catch (_error) {
          if (request === profileRequest) publish({ profile: undefined })
        }
      }
      const hasRunningAccountTasks = async () => {
        const result = await ctx.remote.account.hasRunningAccountTasks()
        if (!result.ok) throw new Error('account task query failed')
        return result.value
      }
      const signOut = async () => {
        const result = await ctx.remote.account.signOut(clientMetadata())
        if (!result.ok) throw result.error
      }
      const openFeedback = () => {
        const config = globalThis.__DSH_CONTACT_CONFIG__
        const formUrl = config !== null && typeof config === 'object' && typeof config.contactFormUrl === 'string'
          ? config.contactFormUrl : DEFAULT_CONTACT_FORM
        const source = config !== null && typeof config === 'object' && typeof config.contactSource === 'string'
          ? config.contactSource : ''
        const profile = state.profile
        const uid = profile !== null && typeof profile === 'object' ? profile.id : null
        const version = bootVersion
        const width = window.screen.width
        const height = window.screen.height
        const pixelRatio = window.devicePixelRatio
        const openWith = (deviceInfo) => {
          const url = new URL(formUrl)
          const ratio = Number.isFinite(pixelRatio) ? pixelRatio : 1
          const scaledWidth = Math.round(width * ratio)
          const scaledHeight = Math.round(height * ratio)
          const info = [deviceInfo]
          if (scaledWidth > 0 && scaledHeight > 0) info.push('screen_resolution=' + scaledWidth + 'x' + scaledHeight)
          const fields = {
            uid, source, harness_version: version, device_info: info.filter(Boolean).join('; '),
          }
          for (const [name, value] of Object.entries(fields)) {
            url.searchParams.set('hide_' + name, '1')
            url.searchParams.delete('prefill_' + name)
            if (value) url.searchParams.set('prefill_' + name, String(value))
          }
          for (const name of ['os_version', 'device_brand', 'app_locale', 'screen_resolution', 'app_version', 'device_model']) {
            url.searchParams.delete('prefill_' + name)
            url.searchParams.delete('hide_' + name)
          }
          window.open(url.href, '_blank', 'noopener,noreferrer')
        }
        const readDeviceInfo = globalThis.dshDesktop?.deviceInfo
        if (typeof readDeviceInfo !== 'function') {
          openWith(navigator.userAgent)
          return
        }
        void readDeviceInfo().then(openWith).catch(() => { openWith('') })
      }

      ctx.effect(() => ctx.locale.register(NS, {
        zh, en, ja: en, es: en, fr: en, de: en, ru: en, pt: en,
      }), 'dsh-plugin-jiangban: dictionaries')
      ctx.effect(() => {
        const style = document.createElement('style')
        style.dataset.pluginCss = NS
        style.textContent = CSS
        document.head.appendChild(style)
        return () => { style.remove() }
      }, 'dsh-plugin-jiangban: styles')
      ctx.effect(() => {
        const off = ctx.on('account-ui/change', (next) => {
          const previousStatus = state.view?.status
          const view = next?.view
          publish({ view, failed: next?.failed === true })
          if (view?.status === 'credential-stored' && previousStatus !== 'credential-stored') void refreshProfile()
          if (view?.status !== 'credential-stored' && state.profile !== undefined) {
            profileRequest += 1
            publish({ profile: undefined })
          }
        })
        const offRefresh = ctx.on('account-ui/refresh', () => { void refreshProfile() })
        return () => { off(); offRefresh() }
      }, 'dsh-plugin-jiangban: account snapshots')
      void refreshProfile()
      ctx.slots.inject('settings.general.item', () => ctx.slots.register({
        name: 'settings.general.item', id: 'ase-feedback', order: 101, locale: NS,
        inject: () => ({ openFeedback }),
      }, FeedbackRow))
      ctx.remoteAccess.whenAccess('account/watch', () => ctx.slots.inject('settings.launcher', () => ctx.slots.register({
        name: 'settings.launcher', locale: NS, priority: -1,
        inject: () => ({
          hooks: { account: { getSnapshot, subscribe } },
          refresh: refreshProfile,
          hasRunningAccountTasks,
          signOut,
        }),
      }, AccountLauncher)))
    }

    return { inject: ['slots', 'locale', 'remote', 'remote.account', 'remoteAccess'], apply }
  },
})
