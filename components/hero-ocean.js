// Native WebGL ocean and hero interactions. Returns a cleanup function for React.
export function initHeroOcean(root) {
  const canvas = root.querySelector('.wlx-oh__ocean')
  const dust = root.querySelector('.wlx-oh__dust')
  const primary = root.querySelector('[data-magnetic]')
  if (!canvas || !dust || !primary) return () => {}

  const abort = new AbortController()
  const { signal } = abort
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const fine = matchMedia('(hover: hover) and (pointer: fine)')
  let visible = true, raf = 0, scrollRaf = 0, skillTimer = 0, skillIndex = 0
  const skills = [...root.querySelectorAll('.wlx-oh__skill')]
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true })

  if (!reduce.matches) {
    root.classList.add('is-motion')
    requestAnimationFrame(() => { if (!signal.aborted) root.classList.add('is-ready') })
    for (let i = 0; i < 26; i++) {
      const dot = document.createElement('i')
      dot.style.cssText = `--x:${(i * 37.31) % 100}%;--y:${(i * 61.57) % 100}%;--alpha:${.15 + i % 5 * .1};--duration:${5 + i % 7}s;--delay:${-i * .31}s`
      dust.append(dot)
    }
    const lightSkill = () => {
      skills.forEach((skill, i) => skill.classList.toggle('is-lit', i === skillIndex))
      skillIndex = (skillIndex + 1) % skills.length
    }
    const startSkills = () => { if (!skillTimer) skillTimer = window.setInterval(lightSkill, 2000) }
    const stopSkills = () => { clearInterval(skillTimer); skillTimer = 0 }
    lightSkill(); startSkills()
    root.addEventListener('hero:pause', stopSkills, { signal })
    root.addEventListener('hero:resume', startSkills, { signal })

    if (fine.matches) {
      root.addEventListener('pointermove', event => {
        const box = root.getBoundingClientRect()
        root.style.setProperty('--cursor-x', `${event.clientX - box.left - 260}px`)
        root.style.setProperty('--cursor-y', `${event.clientY - box.top - 260}px`)
        root.classList.add('has-pointer')
      }, { passive: true, signal })
      root.addEventListener('pointerleave', () => root.classList.remove('has-pointer'), { signal })
      primary.addEventListener('pointermove', event => {
        const box = primary.getBoundingClientRect()
        primary.style.setProperty('--mag-x', `${(event.clientX - box.left - box.width / 2) * .22}px`)
        primary.style.setProperty('--mag-y', `${(event.clientY - box.top - box.height / 2) * .22}px`)
      }, { passive: true, signal })
      primary.addEventListener('pointerleave', () => {
        primary.style.setProperty('--mag-x', '0px')
        primary.style.setProperty('--mag-y', '0px')
      }, { signal })
    }
    const onScroll = () => {
      scrollRaf = 0
      if (!visible) return
      const y = Math.max(0, scrollY), progress = Math.min(1, y / Math.max(1, innerHeight * .8))
      root.style.setProperty('--text-shift', `${-Math.min(y * .28, 200)}px`)
      root.style.setProperty('--text-opacity', String(1 - progress))
      root.style.setProperty('--bg-shift', `${Math.min(y * .12, 100)}px`)
    }
    addEventListener('scroll', () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(onScroll) }, { passive: true, signal })
  }

  if (!gl) {
    root.classList.add('is-ready')
    return () => { abort.abort(); clearInterval(skillTimer); dust.replaceChildren() }
  }

  const vertexSource = [
    'attribute vec2 a;uniform float t,asp,h,ps;uniform vec2 M;varying float vh,vz,vr;',
    'void main(){',
    ' float x=a.x*(asp>1.?18.:7.);float z=(a.y*.5+.5)*26.+1.5;',
    ' float y=sin(x*.32+t*.7)*.55+sin(z*.42-t*.55)*.5+sin((x+z)*.18+t*.35)*.85+sin(x*.9-z*.3+t*1.3)*.12;',
    ' vec2 mp=vec2(M.x*(asp>1.?10.:5.),4.+(M.y*.5+.5)*9.);float d=distance(vec2(x,z),mp);',
    ' float r=sin(d*1.5-t*4.2)*exp(-d*.3)*1.1*h;y+=r;',
    ' vec3 v=vec3(x,y-1.9,z);',
    ' float f=1.7;gl_Position=vec4(v.x*f/asp,v.y*f+.12*v.z,0.,v.z);',
    ' gl_PointSize=clamp(ps/v.z,1.2,11.);vh=y;vz=z;vr=abs(r);}'
  ].join('\n')
  const fragmentSource = [
    'precision mediump float;varying float vh,vz,vr;',
    'void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.05,d);',
    ' vec3 g=vec3(.086,.91,.06),cy=vec3(.17,.83,.93);vec3 col=mix(g,cy,smoothstep(-1.2,1.6,vh));',
    ' col+=vec3(.6,1.,.6)*smoothstep(1.1,2.,vh)*.6+vec3(.5,1.,.5)*vr*.7;',
    ' float fog=1.-smoothstep(13.,28.,vz);float near=smoothstep(1.5,3.,vz);',
    ' gl_FragColor=vec4(col,a*fog*near*(.55+.45*smoothstep(-1.,1.5,vh)));}'
  ].join('\n')
  function compile(type, source) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source); gl.compileShader(shader)
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
  }
  const vs = compile(gl.VERTEX_SHADER, vertexSource), fs = compile(gl.FRAGMENT_SHADER, fragmentSource)
  if (!vs || !fs) return () => { abort.abort(); clearInterval(skillTimer); dust.replaceChildren() }
  const program = gl.createProgram()
  gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => { abort.abort(); clearInterval(skillTimer); dust.replaceChildren() }
  gl.useProgram(program)

  const small = innerWidth < 768, nx = small ? 130 : 200, nz = small ? 100 : 110
  const points = new Float32Array(nx * nz * 2)
  let k = 0
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    points[k++] = i / (nx - 1) * 2 - 1
    points[k++] = j / (nz - 1) * 2 - 1
  }
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW)
  const location = gl.getAttribLocation(program, 'a')
  gl.enableVertexAttribArray(location); gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0)
  const U = {}
  for (const name of ['t', 'asp', 'h', 'ps', 'M']) U[name] = gl.getUniformLocation(program, name)
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.clearColor(0, 0, 0, 0)
  const dpr = Math.min(devicePixelRatio || 1, 1.5)
  function size() {
    canvas.width = Math.round(canvas.clientWidth * dpr)
    canvas.height = Math.round(canvas.clientHeight * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform1f(U.asp, canvas.clientWidth / Math.max(1, canvas.clientHeight))
    gl.uniform1f(U.ps, (small ? 24 : 44) * dpr)
  }
  size(); addEventListener('resize', size, { passive: true, signal })
  const mouse = { x: 0, y: -.3, tx: 0, ty: -.3 }
  let hover = 0, hoverTarget = 0, start = performance.now()
  if (fine.matches && !reduce.matches) {
    root.addEventListener('pointermove', event => {
      const box = canvas.getBoundingClientRect()
      mouse.tx = (event.clientX - box.left) / box.width * 2 - 1
      mouse.ty = 1 - (event.clientY - box.top) / box.height * 2
      hoverTarget = 1
    }, { passive: true, signal })
    root.addEventListener('pointerleave', () => { hoverTarget = 0 }, { signal })
  }
  function frame(time) {
    if (!fine.matches && !reduce.matches) {
      mouse.tx = Math.sin(time * .25) * .6
      mouse.ty = -.3 + Math.cos(time * .2) * .3
      hoverTarget = .7
    }
    mouse.x += (mouse.tx - mouse.x) * .05; mouse.y += (mouse.ty - mouse.y) * .05
    hover += (hoverTarget - hover) * .04
    gl.uniform1f(U.t, time); gl.uniform1f(U.h, hover); gl.uniform2f(U.M, mouse.x, mouse.y)
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, nx * nz)
  }
  function draw(now) { if (!visible || reduce.matches) return; frame((now - start) / 1000); raf = requestAnimationFrame(draw) }
  root.classList.add('is-ocean')
  if (reduce.matches) frame(2)
  else raf = requestAnimationFrame(draw)
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting
    root.classList.toggle('is-paused', !visible)
    root.dispatchEvent(new Event(visible ? 'hero:resume' : 'hero:pause'))
    if (visible && !reduce.matches && !raf) { start = performance.now(); raf = requestAnimationFrame(draw) }
    if (!visible) { cancelAnimationFrame(raf); raf = 0 }
  })
  observer.observe(root)
  return () => {
    observer.disconnect(); abort.abort(); cancelAnimationFrame(raf); cancelAnimationFrame(scrollRaf)
    clearInterval(skillTimer); dust.replaceChildren(); gl.deleteBuffer(buffer); gl.deleteProgram(program)
    gl.deleteShader(vs); gl.deleteShader(fs)
  }
}
