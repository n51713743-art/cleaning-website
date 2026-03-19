import { X, CheckCircle, Phone } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName: string;
}

export default function ConfirmationModal({ isOpen, onClose, serviceName }: ConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 animate-fadeIn">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-full mb-4">
              <CheckCircle className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Заявка принята!</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Закрыть"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>
        
        <div className="space-y-4">
          <p className="text-gray-600">
            Ваша заявка на услугу <span className="font-semibold text-blue-600">{serviceName}</span> успешно отправлена.
          </p>
          
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">Что дальше?</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span>Наш менеджер свяжется с вами в течение 15 минут</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span>Мы согласуем удобное время и детали услуги</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span>Подготовим точный расчет стоимости</span>
              </li>
            </ul>
          </div>
          
          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">
              Если у вас срочный вопрос, звоните прямо сейчас:
            </p>
            <a
              href="tel:+78001234567"
              className="inline-flex items-center justify-center w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              8 (800) 123-45-67
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}