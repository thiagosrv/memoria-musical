'use client'

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

const allowMotion = '(prefers-reduced-motion: no-preference)'

export function Vinyl() {
  const image = useRef<HTMLImageElement>(null)
  const spin = useRef<gsap.core.Tween | null>(null)
  const [paused, setPaused] = useState(false)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add(allowMotion, () => {
      // Um LP a 33⅓ rpm leva 1,8 segundo por volta.
      spin.current = gsap.to(image.current, {
        rotation: 360,
        duration: 1.8,
        repeat: -1,
        ease: 'none',
      })
      setPaused(false)
      return () => {
        spin.current = null
      }
    })
    return () => media.revert()
  }, [])

  const label = paused ? 'Retomar giro do disco' : 'Pausar giro do disco'
  return (
    <div className="disc">
      <img
        ref={image}
        src="/images/simbolo.webp"
        width="1254"
        height="1254"
        alt=""
        loading="lazy"
      />
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={() => {
          spin.current?.paused(!paused)
          setPaused(!paused)
        }}
      >
        {paused ? (
          <Play size={16} fill="currentColor" />
        ) : (
          <Pause size={16} fill="currentColor" />
        )}
      </button>
    </div>
  )
}

// Cada item tem seu próprio ponto de entrada, inclusive em listas de uma coluna.
function reveal(items: NodeListOf<Element>, stagger = 0) {
  items.forEach((element, index) => {
    const portrait = element.matches('.rarityHead img')
    gsap.from(element, {
      opacity: 0,
      y: portrait ? 30 : 22,
      ...(portrait && { rotation: -4 }),
      duration: portrait ? 0.85 : 0.6,
      delay: Math.min(index, 4) * stagger,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        once: true,
      },
    })
  })
}

export function useCardEntrances(active: number, count: number) {
  const grid = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add(allowMotion, () => {
      reveal(grid.current!.querySelectorAll('article'), 0.08)
    })
    return () => media.revert()
  }, [active, count])
  return grid
}

type StageProps = { children: ReactNode; className?: string }
export default function ScrollStage({ children, className }: StageProps) {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const main = root.current!
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(main)

    media.add(allowMotion, () => {
      reveal(main.querySelectorAll('.hero .wrap > *'), 0.055)
      reveal(main.querySelectorAll('.listen, .bandStories, .explore, .sleeve'))
      reveal(main.querySelectorAll('.newsHead > *'), 0.08)
      reveal(main.querySelectorAll('.rarityHead > div > *'), 0.055)
      reveal(main.querySelectorAll('.rarityHead img, .disc'))
      reveal(main.querySelectorAll('.tracks a'), 0.075)
      reveal(main.querySelectorAll('#newsletter > *'), 0.05)
      reveal(main.querySelectorAll('.reading article > :not(.body)'), 0.05)
      reveal(
        main.querySelectorAll(
          '.body > *, .next, .sources, .moment, .allStories',
        ),
      )
      reveal(document.querySelectorAll('.bottom .wrap'))

      // Filtros e novas matérias podem mudar a posição das seções seguintes.
      const observer = new ResizeObserver(() => ScrollTrigger.refresh())
      observer.observe(main)
      return () => observer.disconnect()
    })

    const cover = main.querySelector('.cover')
    if (cover) {
      media.add('(min-width: 681px) and ' + allowMotion, () => {
        gsap.to(cover, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: main.querySelector('.hero'),
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }

    return () => media.revert()
  }, [])

  return (
    <main id="conteudo" className={className} ref={root}>
      {children}
    </main>
  )
}
