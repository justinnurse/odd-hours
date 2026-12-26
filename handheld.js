// True on phones and tablets. iPads call themselves Macs, so count their touch points.
// Anything else that only has a touchscreen counts too. Touchscreen laptops have a trackpad, so they don't.
window.handheld = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1) ||
  (matchMedia('(any-pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches)
