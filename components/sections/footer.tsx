import { Globe, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

const footerLinks = {
  Услуги: [
    { label: "Поиск поставщиков", href: "#" },
    { label: "Инспекция фабрик", href: "#" },
    { label: "Международная логистика", href: "#" },
    { label: "Таможенное оформление", href: "#" },
    { label: "Бизнес туры в Китай", href: "#" },
  ],
  Компания: [
    { label: "О нас", href: "#" },
    { label: "Команда", href: "#" },
    { label: "Кейсы", href: "#" },
    { label: "Отзывы", href: "#" },
    { label: "Карьера", href: "#" },
  ],
  Ресурсы: [
    { label: "Блог", href: "#" },
    { label: "Гайды", href: "#" },
    { label: "Калькулятор", href: "#" },
    { label: "База знаний", href: "#" },
    { label: "Вопросы и ответы", href: "#" },
  ],
  Контакты: [
    { label: "Гуанчжоу, Китай", href: "#", icon: MapPin },
    { label: "Москва, Россия", href: "#", icon: MapPin },
    { label: "Алматы, Казахстан", href: "#", icon: MapPin },
    { label: "hello@freewaychina.com", href: "mailto:hello@freewaychina.com", icon: Mail },
    { label: "+7 (999) 123-45-67", href: "tel:+79991234567", icon: Phone },
  ],
}

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-freeway-dark/50">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-freeway-blue/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-freeway-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Main footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Logo and description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-freeway-blue to-freeway-purple flex items-center justify-center">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold gradient-text">FreewayChina</div>
                <div className="text-sm text-white/60">Ваш партнёр по работе с Китаем</div>
              </div>
            </div>
            <p className="text-white/70 mb-6 max-w-md">
              12 услуг под ключ для бизнеса с Китаем. От поиска поставщика до доставки товара — 
              единый ответственный партнёр вместо 5 разных подрядчиков.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5 text-white/60 hover:text-white transition-colors" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Footer links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-bold text-lg mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link: any) => {
                  const Icon = link.icon
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
                      >
                        {Icon && <Icon className="h-4 w-4" />}
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="rounded-2xl glass-effect p-8 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">Подпишитесь на рассылку</h3>
              <p className="text-white/70">
                Получайте полезные материалы о бизнесе с Китаем, новости рынка и специальные предложения
              </p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <input
                type="email"
                placeholder="Ваш email"
                className="flex-1 md:w-64 px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-freeway-blue focus:outline-none"
              />
              <Button variant="gradient">Подписаться</Button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-white/40">
              © 2024 FreewayChina. Все права защищены.
            </div>
            
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Политика конфиденциальности
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Условия использования
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Карта сайта
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Cookies
              </a>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-white/40">
              <div className="w-2 h-2 rounded-full bg-freeway-green" />
              <span>Сайт работает стабильно</span>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-white/10">
          <div className="text-center">
            <div className="text-2xl font-bold gradient-text mb-1">10+ лет</div>
            <div className="text-sm text-white/60">На рынке</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold gradient-text mb-1">500+</div>
            <div className="text-sm text-white/60">Довольных клиентов</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold gradient-text mb-1">98%</div>
            <div className="text-sm text-white/60">Рекомендуют нас</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold gradient-text mb-1">ISO 9001</div>
            <div className="text-sm text-white/60">Сертифицировано</div>
          </div>
        </div>
      </div>
    </footer>
  )
}