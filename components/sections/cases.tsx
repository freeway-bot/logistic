"use client"

import { useState } from "react"

export function Cases() {
  const [activeCase, setActiveCase] = useState(0)

  return (
    <section id="cases" className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-6">Кейсы</h2>
        <p>Реальные примеры работы с клиентами</p>
      </div>
    </section>
  )
}