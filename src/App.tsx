import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle, Users, Truck, Home, Sparkles, Shield, Award, Star } from 'lucide-react';
import ScrollToTop from './components/ScrollToTop';
import ConfirmationModal from './components/ConfirmationModal';
import StatsSection from './components/StatsSection';
import FAQSection from './components/FAQSection';
import SocialLinks from './components/SocialLinks';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  price: string;
}

interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
  service: string;
}

export default function App() {
  const [selectedService, setSelectedService] = useState<number>(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '1',
    message: '',
  });
  const [showModal, setShowModal] = useState(false);
  const [submittedService, setSubmittedService] = useState('');

  const services: Service[] = [
    {
      id: 1,
      title: 'Профессиональный клининг',
      description: 'Комплексная уборка квартир, домов и офисов с использованием профессионального оборудования и экологичных средств',
      icon: <Sparkles className="h-8 w-8" />,
      features: ['Генеральная уборка', 'Послеремонтная уборка', 'Ежедневная уборка', 'Химчистка мебели и ковров'],
      price: 'от 2 500 ₽',
    },
    {
      id: 2,
      title: 'Квартирные и офисные переезды',
      description: 'Организация переездов любой сложности: от упаковки вещей до полной сборки мебели на новом месте',
      icon: <Truck className="h-8 w-8" />,
      features: ['Упаковка и маркировка', 'Транспортировка', 'Сборка/разборка мебели', 'Вывоз мусора'],
      price: 'от 5 000 ₽',
    },
    {
      id: 3,
      title: 'Бытовые услуги',
      description: 'Широкий спектр услуг для дома: от мелкого ремонта до установки техники и ухода за растениями',
      icon: <Home className="h-8 w-8" />,
      features: ['Мелкий бытовой ремонт', 'Установка техники', 'Уход за растениями', 'Стирка и глажка'],
      price: 'от 1 500 ₽',
    },
    {
      id: 4,
      title: 'Коммерческая уборка',
      description: 'Регулярное обслуживание бизнес-центров, магазинов, ресторанов и других коммерческих помещений',
      icon: <Shield className="h-8 w-8" />,
      features: ['Ежедневная уборка', 'Мытье окон и фасадов', 'Уборка после мероприятий', 'Санобработка'],
      price: 'от 8 000 ₽/мес',
    },
  ];

  const reviews: Review[] = [
    {
      id: 1,
      name: 'Анна Петрова',
      rating: 5,
      text: 'Отличная работа! Переехали в новую квартиру за один день. Ребята аккуратно упаковали все вещи, ничего не повредили. Очень рекомендую!',
      date: '15.01.2024',
      service: 'Переезд',
    },
    {
      id: 2,
      name: 'Иван Сидоров',
      rating: 5,
      text: 'Заказывал генеральную уборку после ремонта. Квартира сияет! Использовали профессиональное оборудование, убрали даже самые труднодоступные места.',
      date: '10.01.2024',
      service: 'Клининг',
    },
    {
      id: 3,
      name: 'Мария Козлова',
      rating: 4,
      text: 'Очень довольна бытовыми услугами. Мастер быстро починил протекающий кран и установил новую розетку. Цены адекватные.',
      date: '05.01.2024',
      service: 'Бытовые услуги',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceName = services.find(s => s.id === parseInt(formData.service))?.title || '';
    setSubmittedService(serviceName);
    setShowModal(true);
    setFormData({ name: '', phone: '', email: '', service: '1', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const selectedServiceData = services.find(s => s.id === selectedService);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">CleanMove</h1>
                <p className="text-sm text-gray-600">Клининг, переезды и бытовые услуги</p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-blue-600" />
                <a href="tel:+78001234567" className="text-lg font-semibold text-gray-900 hover:text-blue-600">
                  8 (800) 123-45-67
                </a>
              </div>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 hover:scale-105 active:scale-95">
                Заказать звонок
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Профессиональные услуги для вашего комфорта
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Клининг, переезды и бытовые услуги от проверенных специалистов с гарантией качества
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 active:scale-95">
                Заказать услугу
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95">
                Узнать цены
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Почему выбирают нас
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Shield />, title: 'Гарантия качества', desc: '100% гарантия на все виды работ' },
              { icon: <Clock />, title: 'Работаем 24/7', desc: 'Круглосуточная поддержка и выезд' },
              { icon: <Users />, title: 'Опытные специалисты', desc: 'Профессионалы с опытом от 3 лет' },
              { icon: <Award />, title: 'Страхование', desc: 'Страхуем ответственность на 1 млн рублей' },
            ].map((item, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-lg mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Наши услуги
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Service Tabs */}
            <div className="space-y-4">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={`w-full text-left p-6 rounded-xl transition-all duration-300 hover:scale-[1.02] ${
                    selectedService === service.id
                      ? 'bg-white shadow-lg border-l-4 border-blue-600'
                      : 'bg-white/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${
                      selectedService === service.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {service.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600 mb-3">{service.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                        {selectedService === service.id && (
                          <CheckCircle className="h-6 w-6 text-green-500" />
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Service Details */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              {selectedServiceData && (
                <>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                      {selectedServiceData.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedServiceData.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{selectedServiceData.description}</p>
                  
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Что входит в услугу:</h4>
                    <ul className="space-y-3">
                      {selectedServiceData.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Стоимость: {selectedServiceData.price}</h4>
                    <p className="text-gray-600 mb-4">Точная цена рассчитывается после осмотра объекта</p>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 hover:scale-105 active:scale-95">
                      Заказать расчет
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <FAQSection />

      {/* Reviews */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Отзывы клиентов
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div 
                key={review.id} 
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.service} • {review.date}</p>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 italic">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="md:flex">
                {/* Form */}
                <div className="md:w-1/2 p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Оставьте заявку
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Ваше имя
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Иван Иванов"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Телефон
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="+7 (999) 123-45-67"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Услуга
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Сообщение
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Опишите вашу задачу..."
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Отправить заявку
                    </button>
                  </form>
                </div>
                
                {/* Contact Info */}
                <div className="md:w-1/2 bg-blue-600 text-white p-8">
                  <h2 className="text-2xl font-bold mb-6">Контакты</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-3">
                      <Phone className="h-6 w-6 text-blue-200 mt-1" />
                      <div>
                        <h3 className="font-semibold">Телефон</h3>
                        <p className="text-blue-100">8 (800) 123-45-67</p>
                        <p className="text-sm text-blue-200">Бесплатный звонок по России</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Mail className="h-6 w-6 text-blue-200 mt-1" />
                      <div>
                        <h3 className="font-semibold">Email</h3>
                        <p className="text-blue-100">info@cleanmove.ru</p>
                        <p className="text-sm text-blue-200">Ответим в течение 2 часов</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-6 w-6 text-blue-200 mt-1" />
                      <div>
                        <h3 className="font-semibold">Адрес</h3>
                        <p className="text-blue-100">г. Москва, ул. Примерная, д. 123</p>
                        <p className="text-sm text-blue-200">Работаем по всей Москве и области</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Clock className="h-6 w-6 text-blue-200 mt-1" />
                      <div>
                        <h3 className="font-semibold">Режим работы</h3>
                        <p className="text-blue-100">Пн-Вс: 8:00 - 22:00</p>
                        <p className="text-sm text-blue-200">Экстренные вызовы - круглосуточно</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">CleanMove</h3>
              </div>
              <p className="text-gray-400">
                Профессиональные услуги клининга, переездов и бытового обслуживания с 2015 года.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Услуги</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Клининг</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Переезды</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Бытовые услуги</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Коммерческая уборка</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Компания</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">О нас</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Отзывы</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Вакансии</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Контакты</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Контакты</h4>
              <div className="space-y-2 text-gray-400">
                <p>8 (800) 123-45-67</p>
                <p>info@cleanmove.ru</p>
                <p>г. Москва, ул. Примерная, д. 123</p>
              </div>
              <SocialLinks />
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2024 CleanMove. Все права защищены.</p>
          </div>
        </div>
      </footer>
      
      <ScrollToTop />
      
      <ConfirmationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        serviceName={submittedService}
      />
    </div>
  );
}