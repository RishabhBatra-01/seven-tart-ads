(() => {
  const $ = (s, el = document) => el.querySelector(s)
  const $$ = (s, el = document) => [...el.querySelectorAll(s)]
  document.documentElement.classList.add('js')

  const ads = $$('.ad').map(el => ({ slug: el.dataset.slug, title: el.dataset.title, el }))
  const indexOf = slug => ads.findIndex(a => a.slug === slug)
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true

  /* ---------- Silent previews ---------- */

  function previewIn(box, slug) {
    let v = $('video', box)
    if (v) return v
    v = document.createElement('video')
    v.muted = true
    v.playsInline = true
    v.setAttribute('muted', '')
    v.setAttribute('playsinline', '')
    v.tabIndex = -1
    v.preload = 'auto'
    v.src = `media/${slug}-preview.mp4`
    v.addEventListener('playing', () => v.classList.add('is-live'))
    $('img', box).after(v)
    return v
  }
  const quietPlay = v => v.play().catch(() => {})

  /* ---------- The row ---------- */

  const row = $('.row')
  const sachets = $$('.sachet')
  const caps = $$('.cap')
  const toggle = $('[data-previews]')
  const packOf = i => $('.pack', sachets[i])
  let open = 0
  let running = !calm
  let hovering = false
  let onScreen = true

  const canPreview = () => running && onScreen && !theatre.open && !document.hidden

  function openSachet(i) {
    open = i
    sachets.forEach((s, n) => {
      s.classList.toggle('is-open', n === i)
      caps[n].classList.toggle('is-on', n === i)
      if (n === i) return
      const v = $('video', s)
      if (v) { v.pause(); v.classList.remove('is-live') }
    })
    syncRow(true)
  }

  function syncRow(restart) {
    if (!canPreview()) { $('video', sachets[open])?.pause(); return }
    const v = previewIn(packOf(open), ads[open].slug)
    if (!v.onended) v.onended = () => {
      if (!canPreview()) return
      // Someone looking at this one keeps it; otherwise the next sachet opens.
      if (hovering || row.contains(document.activeElement)) { v.currentTime = 0; quietPlay(v) }
      else openSachet((open + 1) % ads.length)
    }
    if (restart) v.currentTime = 0
    quietPlay(v)
    if (!hovering) previewIn(packOf((open + 1) % ads.length), ads[(open + 1) % ads.length].slug)
  }

  let hoverTimer
  sachets.forEach((s, i) => {
    s.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return
      clearTimeout(hoverTimer)
      hoverTimer = setTimeout(() => { if (i !== open) openSachet(i) }, 90)
    })
    s.addEventListener('focusin', e => { if (e.target.matches(':focus-visible') && i !== open) openSachet(i) })
  })
  row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovering = true })
  row.addEventListener('pointerleave', () => { hovering = false; clearTimeout(hoverTimer) })

  const labelToggle = () => { toggle.textContent = running ? 'Pause previews' : 'Play previews' }
  toggle.addEventListener('click', () => { running = !running; labelToggle(); syncRow() })
  labelToggle()

  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; syncRow() }, { threshold: .25 }).observe(row)
  document.addEventListener('visibilitychange', () => syncRow())

  // Catalogue covers preview on hover, for people using a mouse.
  $$('.thumb').forEach(t => {
    t.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !calm) quietPlay(previewIn(t, t.dataset.ad)) })
    t.addEventListener('pointerleave', () => { const v = $('video', t); if (v) { v.pause(); v.classList.remove('is-live') } })
  })

  /* ---------- The player ---------- */

  const theatre = $('.theatre')
  const stage = $('.t-stage')
  const video = $('video', stage)
  const seek = $('.t-seek')
  const endCard = $('.t-end')
  const unmute = $('.t-unmute')
  const nextBtn = $('[data-next]')
  const playBtn = $('.t-play')
  const muteBtn = $('.t-mute')
  const side = $('.t-side')
  const steps = $$('[data-step]')
  let now = -1
  let playAll = false
  let wantMuted = false
  let returnTo = null

  const sharp = () => innerWidth >= 900 && video.canPlayType('video/mp4; codecs="av01.0.08M.08, mp4a.40.2"') === 'probably'

  async function start() {
    endCard.hidden = true
    video.muted = wantMuted
    try { await video.play() } catch (err) {
      if (err.name !== 'NotAllowedError' || wantMuted) return
      // Browsers block sound until a tap (for example when arriving from a shared link).
      video.muted = true
      unmute.hidden = false
      video.play().catch(() => {})
    }
  }

  function show(i) {
    now = i
    const { slug, title, el } = ads[i]
    unmute.hidden = true
    endCard.hidden = true
    theatre.setAttribute('aria-label', title)
    $('.t-name').textContent = title
    $('h2', side).textContent = title
    $('.meta', side).textContent = $('.meta', el).textContent
    $('.idea', side).textContent = $('.idea', el).textContent
    const script = $('.script', side)
    script.innerHTML = $('.script', el).innerHTML
    script.scrollTop = 0
    $('[data-share]', side).dataset.share = slug
    steps.forEach((b, n) => n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))
    setProgress(0)
    stage.classList.add('is-waiting')
    video.poster = `media/${slug}.jpg`
    video.src = `media/${slug}-${sharp() ? 1080 : 720}.mp4`
    start()
  }

  // One address per ad, so links can be shared and the phone's back button closes the player.
  function openAd(slug, { all = false, fromHistory = false } = {}) {
    const i = indexOf(slug)
    if (i < 0) return
    playAll = all
    if (!theatre.open) {
      returnTo = document.activeElement
      theatre.showModal()
      playBtn.focus({ focusVisible: false })
      syncRow()
      if (!fromHistory) history.pushState({ player: true }, '', `#${slug}`)
    } else if (!fromHistory) history.replaceState(history.state, '', `#${slug}`)
    show(i)
  }
  const go = step => openAd(ads[(now + step + ads.length) % ads.length].slug, { all: playAll })

  function closeAd() {
    if (history.state?.player) history.back() // popstate finishes the job
    else { history.replaceState(null, '', location.pathname + location.search); theatre.close() }
  }
  theatre.addEventListener('cancel', e => { e.preventDefault(); closeAd() })
  theatre.addEventListener('close', () => {
    video.pause()
    video.removeAttribute('src')
    video.load()
    now = -1
    if (location.hash) history.replaceState(null, '', location.pathname + location.search)
    returnTo?.focus?.({ preventScroll: true })
    syncRow()
  })
  addEventListener('popstate', () => {
    const slug = location.hash.slice(1)
    if (indexOf(slug) >= 0) openAd(slug, { fromHistory: true })
    else if (theatre.open) theatre.close()
  })

  const togglePlay = () => {
    if (video.ended || video.paused) start()
    else video.pause()
  }
  const setMuted = m => { wantMuted = m; video.muted = m; unmute.hidden = true }
  function setProgress(p) { seek.value = p; seek.style.setProperty('--p', `${p}%`) }

  video.addEventListener('timeupdate', () => { if (video.duration && !seek.matches(':active')) setProgress(video.currentTime / video.duration * 100) })
  const syncPlay = () => { theatre.classList.toggle('is-playing', !video.paused); playBtn.setAttribute('aria-label', video.paused ? 'Play' : 'Pause') }
  video.addEventListener('play', syncPlay)
  video.addEventListener('pause', syncPlay)
  video.addEventListener('playing', () => stage.classList.remove('is-waiting'))
  video.addEventListener('waiting', () => stage.classList.add('is-waiting'))
  video.addEventListener('volumechange', () => { theatre.classList.toggle('is-muted', video.muted); muteBtn.setAttribute('aria-label', video.muted ? 'Unmute' : 'Mute') })
  video.addEventListener('error', () => {
    // If the sharper file won't play here, use the one that plays everywhere.
    if (now >= 0 && video.src.endsWith('-1080.mp4')) { video.src = video.src.replace('-1080.mp4', '-720.mp4'); start() }
  })
  video.addEventListener('ended', () => {
    const last = now === ads.length - 1
    if (playAll && !last) return go(1)
    nextBtn.textContent = last ? 'Back to the start' : `Next: ${ads[now + 1].title}`
    endCard.hidden = false
    nextBtn.focus({ focusVisible: false })
  })

  seek.addEventListener('input', () => {
    seek.style.setProperty('--p', `${seek.value}%`)
    if (video.duration) { video.currentTime = seek.value / 100 * video.duration; endCard.hidden = true }
  })
  playBtn.addEventListener('click', togglePlay)
  muteBtn.addEventListener('click', () => setMuted(!video.muted))
  unmute.addEventListener('click', e => { e.stopPropagation(); setMuted(false) })
  $('.t-close').addEventListener('click', closeAd)
  $('[data-again]').addEventListener('click', e => { e.stopPropagation(); start(); playBtn.focus({ focusVisible: false }) })
  nextBtn.addEventListener('click', e => { e.stopPropagation(); go(1); playBtn.focus({ focusVisible: false }) })
  $$('[data-go]').forEach(b => b.addEventListener('click', () => go(+b.dataset.go)))
  steps.forEach(b => b.addEventListener('click', () => openAd(b.dataset.step, { all: playAll })))

  // Tap to pause. Swipe left or up for the next ad, right for the last one, down to close.
  let from = null
  let swiped = false
  stage.addEventListener('pointerdown', e => { from = e.isPrimary ? [e.clientX, e.clientY] : null; swiped = false })
  stage.addEventListener('pointerup', e => {
    if (!from || e.pointerType === 'mouse') return
    const dx = e.clientX - from[0]
    const dy = e.clientY - from[1]
    from = null
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 48) return
    swiped = true
    if (Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
    else if (dy < 0) go(1)
    else closeAd()
  })
  stage.addEventListener('click', e => {
    if (swiped) { swiped = false; e.stopPropagation(); e.preventDefault(); return }
    if (!e.target.closest('button') && endCard.hidden) togglePlay()
  }, true)

  theatre.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const onSeek = e.target === seek
    if (e.key === 'ArrowRight' && !onSeek) go(1)
    else if (e.key === 'ArrowLeft' && !onSeek) go(-1)
    else if (e.key === 'm') setMuted(!video.muted)
    else if (e.key === ' ' && !e.target.closest('button')) togglePlay()
    else return
    e.preventDefault()
  })

  /* ---------- Buttons on the page ---------- */

  $$('a[data-ad]').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
    e.preventDefault()
    openAd(a.dataset.ad)
  }))
  $$('[data-play-all]').forEach(b => b.addEventListener('click', () => openAd(ads[0].slug, { all: true })))

  const nativeShare = navigator.share && matchMedia('(pointer: coarse)').matches
  $$('[data-share]').forEach(b => {
    const label = nativeShare ? 'Share' : 'Copy link'
    b.textContent = label
    b.addEventListener('click', async () => {
      const ad = ads[indexOf(b.dataset.share)]
      const url = `${location.origin}${location.pathname}#${ad.slug}`
      try {
        if (nativeShare) return await navigator.share({ title: ad.title, url })
        await navigator.clipboard.writeText(url)
        b.textContent = 'Link copied'
      } catch (err) {
        if (err.name === 'AbortError') return
        b.textContent = 'Couldn’t copy'
      }
      setTimeout(() => { b.textContent = label }, 2000)
    })
  })

  if (indexOf(location.hash.slice(1)) >= 0) openAd(location.hash.slice(1), { fromHistory: true })
})()
