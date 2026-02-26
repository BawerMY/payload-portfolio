import configPromise from '@/payload.config'
import Link from 'next/link'
import { getPayload } from 'payload'

export default async function Header() {
  const payload = await getPayload({
    config: configPromise,
  })

  const header = await payload.findGlobal({
    slug: 'header',
  })
  return (
    <header className="mx-auto my-6 max-w-360 px-15 flex justify-between">
      <Link className="font-bebas text-[32px] " href="/">
        {header.name}
      </Link>
      <ul className="flex gap-8">
        {header.links?.map((link) => (
          <li className="font-medium text-base" key={link.id}>
            <Link href={link.url}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </header>
  )
}
