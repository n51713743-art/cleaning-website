import { Users, Home, Award, Clock } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      icon: <Users className="h-8 w-8" />,
      value: '2,500+',
      label: 'Довольных клиентов',
      description: 'Работаем с 2015 года',
    },
    {
      icon: <Home className="h-8 w-8" />,
      value: '15,000+',
      label: 'Выполненных заказов',
      description: 'Более 1000 объектов',
    },
    {
      icon: <Award className="h-8 w-8" />,
      value: '98%',
      label: 'Положительных отзывов',
      description: 'По данным Яндекс.Отзывы',
    },
    {
      icon: <Clock className="h-8 w-8" />,
      value: '24/7',
      label: 'Работаем круглосуточно',
      description: 'Экстренные вызовы',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            CleanMove в цифрах
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Более 8 лет предоставляем качественные услуги тысячам клиентов
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow animate-fadeIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-lg font-semibold text-gray-800 mb-2">{stat.label}</div>
              <div className="text-sm text-gray-500">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}