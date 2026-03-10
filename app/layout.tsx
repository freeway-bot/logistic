import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/sections/header'
import { Footer } from '@/components/sections/footer'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'FreewayChina — Ваш партнёр по работе с Китаем',
  description: 'Экосистема услуг для работы с Китаем: поиск поставщиков, инспекция фабрик, международная логистика, сопровождение бизнеса. 12 услуг под ключ.',
  keywords: 'Китай, поставщики, логистика, доставка из Китая, поиск производителей, инспекция фабрик',
  openGraph: {
    title: 'FreewayChina — Ваш партнёр по работе с Китаем',
    description: 'Экосистема услуг для работы с Китаем. От поиска поставщика до доставки товара.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.className} antialiased bg-freeway-dark text-white`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}