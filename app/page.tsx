import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Process } from "@/components/sections/process"
import { Advantages } from "@/components/sections/advantages"
import { Cases } from "@/components/sections/cases"
import { Team } from "@/components/sections/team"
import { Contact } from "@/components/sections/contact"

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <Advantages />
      <Cases />
      <Team />
      <Contact />
    </>
  )
}