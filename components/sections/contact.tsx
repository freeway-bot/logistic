"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, Check, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const contactMethods = [
  {
    icon: Phone,
    title: "Телефон",
    value: "+7 (999) 123-45-67",
    description: "Звонок по России бесплатный",
    action: "Позвонить",
    color: "from-freeway-blue to-freeway-neon",
  },
  {
    icon: Mail,
    title: "Email",
    value: "hello@freewaychina.com",
    description: "Ответ в течение 2 часов",
    action: "Написать",
    color: "from-freeway-neon to-freeway-purple",
  },
  {
    icon: MapPin,
    title: "Офисы",
    value: "Гуанчжоу, Москва, Алматы",
    description: "Работаем по всему миру",
    action: "На карте",
    color: "from-freeway-purple to-freeway-blue",
  },
]

const faqs = [
  {
    question: "Сколько стоит ваши услуги?",
    answer: "Стоимость зависит от объёма работ. Мы предоставляем детальный расчёт после консультации. Средний чек: от $5,000 для логистики до $50,000 для полного цикла.",
  },
  {
    question: "Как быстро вы находите поставщиков?",
    answer: "В нашей базе 5000+ проверенных фабрик. Первые варианты предоставляем в течение 3-5 дней. Полный поиск с проверкой занимает 2-3 недели.",
  },
  {
    question: "Какие гарантии вы предоставляете?",
    answer: "1. Гарантия качества товара. 2. Гарантия сроков доставки. 3. Финансовая гарантия сделки. Все гарантии прописываем в договоре.",
  },
  {
    question: "Работаете ли вы с малым бизнесом?",
    answer: "Да, у нас есть решения для стартапов и малого бизнеса. Минимальный заказ от $1,000. Помогаем расти и масштабироваться.",
  },
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", phone: "", message: "", service: "" })
    }, 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <div className="w-2 h-2 rounded-full bg-freeway-neon animate-pulse" />
            <span className="text-sm font-medium">Контакты</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Готовы начать <span className="gradient-text">работу с Китаем</span>?
          </h2>
          <p className="text-xl text-white/70">
            Оставьте заявку и получите бесплатную консультацию от нашего эксперта
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact methods */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Свяжитесь с нами</h3>
            
            <div className="space-y-6 mb-12">
              {contactMethods.map((method) => {
                const Icon = method.icon
                return (
                  <div
                    key={method.title}
                    className="flex items-start gap-4 p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-white/20 transition-colors"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold mb-1">{method.title}</div>
                      <div className="text-lg mb-1">{method.value}</div>
                      <div className="text-sm text-white/60">{method.description}</div>
                    </div>
                    <Button variant="outline" size="sm">
                      {method.action}
                    </Button>
                  </div>
                )
              })}
            </div>

            {/* FAQ */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Частые вопросы</h3>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl border border-white/10 bg-white/5"
                  >
                    <div className="font-bold mb-2">{faq.question}</div>
                    <div className="text-white/70 text-sm">{faq.answer}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="rounded-2xl glass-effect p-8">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-freeway-green to-freeway-blue flex items-center justify-center mx-auto mb-6">
                      <Check className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Заявка отправлена!</h3>
                    <p className="text-white/70 mb-6">
                      Наш менеджер свяжется с вами в течение 30 минут
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">Ожидайте звонка</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold mb-2">Отправить заявку</h3>
                    <p className="text-white/60 mb-8">
                      Заполните форму, и мы подготовим индивидуальное предложение
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Ваше имя *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-freeway-blue focus:outline-none transition-colors"
                            placeholder="Иван Иванов"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Email *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-freeway-blue focus:outline-none transition-colors"
                            placeholder="ivan@example.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Телефон *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-freeway-blue focus:outline-none transition-colors"
                          placeholder="+7 (999) 123-45-67"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Какая услуга интересует?
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-freeway-blue focus:outline-none transition-colors"
                        >
                          <option value="">Выберите услугу</option>
                          <option value="logistics">Логистика и доставка</option>
                          <option value="supplier">Поиск поставщиков</option>
                          <option value="inspection">Инспекция фабрик</option>
                          <option value="full">Полный цикл</option>
                          <option value="other">Другое</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Опишите вашу задачу
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-freeway-blue focus:outline-none transition-colors resize-none"
                          placeholder="Например: Нужно найти поставщика электроники, закупить партию 1000 единиц и доставить в Москву..."
                        />
                      </div>

                      <div className="flex items-center gap-4">
                        <Button
                          type="submit"
                          size="lg"
                          variant="gradient"
                          className="flex-1 group"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            "Отправка..."
                          ) : (
                            <>
                              Отправить заявку
                              <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </>
                          )}
                        </Button>
                      </div>

                      <p className="text-xs text-white/40 text-center">
                        Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                      </p>
                    </form>
                  </>
                )}
              </div>

              {/* Guarantee badge */}
              <div className="mt-6 p-6 rounded-2xl border border-freeway-green/30 bg-freeway-green/5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-freeway-green/20 flex items-center justify-center">
                    <Check className="h-5 w-5 text-freeway-green" />
                  </div>
                  <div className="font-bold">Гарантия ответа</div>
                </div>
                <p className="text-sm text-white/70">
                  Мы свяжемся с вами в течение 30 минут в рабочее время. 
                  Если нет — следующий месяц услуг со скидкой 20%.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}