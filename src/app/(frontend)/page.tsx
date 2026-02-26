import { getPayload } from 'payload'
import React from 'react'
import configPromise from '@/payload.config'

import './styles.css'

export default async function HomePage() {
  const payload = await getPayload({
    config: configPromise,
  })

  const landingPage = await payload.findGlobal({
    slug: 'landing-page',
  })
  return (
    <>
      <section>
        <div>
          <h1>{landingPage.hero.heading}</h1>
          <p>{landingPage.hero.paragraph}</p>
          <div className="flex gap-4 items-center">{landingPage.hero.links?.map((link) => '')}</div>
        </div>
      </section>
    </>
  )
}
