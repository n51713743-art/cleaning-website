import { Facebook, Instagram, Youtube, MessageCircle } from 'lucide-react';

export default function SocialLinks() {
  const socialLinks = [
    {
      icon: <Facebook className="h-5 w-5" />,
      label: 'Facebook',
      url: '#',
      color: 'hover:bg-blue-600',
    },
    {
      icon: <Instagram className="h-5 w-5" />,
      label: 'Instagram',
      url: '#',
      color: 'hover:bg-pink-600',
    },
    {
      icon: <Youtube className="h-5 w-5" />,
      label: 'YouTube',
      url: '#',
      color: 'hover:bg-red-600',
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      label: 'Telegram',
      url: '#',
      color: 'hover:bg-blue-500',
    },
  ];

  return (
    <div className="mt-8">
      <h4 className="text-lg font-semibold text-white mb-4">Мы в соцсетях</h4>
      <div className="flex space-x-3">
        {socialLinks.map((social, index) => (
          <a
            key={index}
            href={social.url}
            className={`w-10 h-10 flex items-center justify-center bg-gray-800 text-gray-300 rounded-full transition-colors ${social.color} hover:text-white`}
            aria-label={social.label}
            target="_blank"
            rel="noopener noreferrer"
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );
}