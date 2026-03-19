import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'Как быстро вы приезжаете на объект?',
      answer: 'В пределах Москвы мы приезжаем в течение 1-2 часов после заявки. В экстренных случаях возможен выезд в течение 30 минут. В Московской области время зависит от удаленности, обычно 2-4 часа.',
    },
    {
      question: 'Какие средства для уборки вы используете?',
      answer: 'Мы используем только профессиональные экологичные средства от проверенных производителей (Kärcher, Karcher, Procter & Gamble). Все средства безопасны для детей и домашних животных, имеют сертификаты качества.',
    },
    {
      question: 'Можно ли заказать уборку на выходных?',
      answer: 'Да, мы работаем 7 дней в неделю, включая выходные и праздничные дни. Стоимость услуг в выходные дни не увеличивается.',
    },
    {
      question: 'Предоставляете ли вы гарантию на услуги?',
      answer: 'Да, мы предоставляем 100% гарантию качества на все виды работ. Если вас что-то не устроит, мы бесплатно исправим недочеты в течение 24 часов.',
    },
    {
      question: 'Как рассчитывается стоимость переезда?',
      answer: 'Стоимость зависит от объема вещей, расстояния переезда, необходимости упаковки и сборки мебели. Мы предоставляем точный расчет после бесплатного осмотра вещей на объекте.',
    },
    {
      question: 'Работаете ли вы с юридическими лицами?',
      answer: 'Да, мы работаем как с физическими, так и с юридическими лицами. Предоставляем все необходимые документы для бухгалтерии (договор, акты выполненных работ, счета-фактуры).',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Часто задаваемые вопросы
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ответы на самые популярные вопросы о наших услугах
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-blue-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 animate-fadeIn">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Не нашли ответ на свой вопрос?
            </p>
            <a
              href="tel:+78001234567"
              className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Позвоните нам
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}