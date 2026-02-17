import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Cookie, 
  ChevronRight, 
  Instagram, 
  Twitter, 
  Mail, 
  ArrowLeft,
  MessageCircle,
  ShoppingBag,
  Image as ImageIcon,
  Star,
  MapPin
} from 'lucide-react';
import type { ViewState } from './lib/types';
import { LegalContent } from './components/LegalContent';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('HOME');

  const goHome = () => setView('HOME');

  const renderContent = () => {
    switch (view) {
      case 'HOME':
        return <HomeView setView={setView} />;
      case 'CHAT':
        return (
          <div className="animate-fade-in-up w-full max-w-2xl mx-auto">
            <div className="mb-6 flex items-center gap-4">
               <button 
                  onClick={goHome} 
                  className="p-3 bg-white/80 hover:bg-white rounded-full shadow-sm hover:shadow-md transition-all text-slate-600 backdrop-blur-sm"
                >
                  <ArrowLeft size={24} />
               </button>
               <h2 className="text-2xl font-bold text-slate-800">مساعد لوحاتي</h2>
            </div>
          </div>
        );
      default:
        return (
          <div className="animate-fade-in-up w-full max-w-2xl mx-auto">
             <div className="mb-6 flex items-center gap-4">
               <button 
                  onClick={goHome} 
                  className="p-3 bg-white/80 hover:bg-white rounded-full shadow-sm hover:shadow-md transition-all text-slate-600 backdrop-blur-sm"
                >
                  <ArrowLeft size={24} />
               </button>
               <h2 className="text-2xl font-bold text-slate-800">الرجوع للرئيسية</h2>
            </div>
            <LegalContent type={view} />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f8] text-slate-900 pb-12 selection:bg-emerald-200 selection:text-emerald-900">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
         <div className="absolute -top-40 -left-20 w-[500px] h-[500px] bg-emerald-300/20 rounded-full blur-[100px] animate-float opacity-70"></div>
         <div className="absolute top-1/4 -right-40 w-[600px] h-[600px] bg-blue-300/20 rounded-full blur-[120px] animate-float-delayed opacity-60"></div>
         <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-purple-300/10 rounded-full blur-[80px] opacity-50"></div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-8 md:py-16">
        {renderContent()}
        
        {/* Footer */}
        <footer className="mt-20 text-center animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="flex justify-center gap-6 mb-6">
                <SocialLink icon={<Instagram size={22} />} href="#" />
                <SocialLink icon={<Twitter size={22} />} href="#" />
                <SocialLink icon={<Mail size={22} />} href="#" />
            </div>
            <p className="text-sm text-slate-500 font-medium">
                © {new Date().getFullYear()} لوحاتي. صنع بكل حب 💚
            </p>
        </footer>
      </div>
    </div>
  );
};

const SocialLink: React.FC<{icon: React.ReactNode, href: string}> = ({icon, href}) => (
    <a href={href} className="p-3 bg-white/60 hover:bg-white text-slate-500 hover:text-emerald-600 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
        {icon}
    </a>
)

const HomeView: React.FC<{ setView: (v: ViewState) => void }> = ({ setView }) => {
  const photoLinks = [
    {
        id: 1,
        title: 'أرقام منازل مضيئة',
        url: 'https://images.unsplash.com/photo-1582281597558-48b4e54806a0?w=600&h=600&fit=crop&q=80',
        link: '#'
    },
    {
        id: 2,
        title: 'لوحات أكريليك',
        url: 'https://images.unsplash.com/photo-1628149455676-136709b0b430?w=600&h=600&fit=crop&q=80',
        link: '#'
    },
    {
        id: 3,
        title: 'تصاميم معدنية',
        url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=600&fit=crop&q=80',
        link: '#'
    },
    {
        id: 4,
        title: 'لوحات مكاتب',
        url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=600&fit=crop&q=80',
        link: '#'
    }
  ];

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto">
      
      {/* Profile Header */}
      <div className="mb-10 text-center w-full animate-fade-in-up">
        <div className="relative w-36 h-36 mx-auto mb-6">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400 to-blue-400 rounded-full blur-lg opacity-40 animate-pulse"></div>
            <div className="relative w-full h-full rounded-full p-1.5 bg-white shadow-xl">
                <div className="w-full h-full rounded-full overflow-hidden relative group">
                    <img 
                        src="https://images.unsplash.com/photo-1628149455676-136709b0b430?w=400&h=400&fit=crop&q=80" 
                        alt="Lawhaty Logo" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>
            </div>
            <div className="absolute bottom-1 right-1 bg-emerald-500 text-white p-2 rounded-full border-4 border-[#f0f4f8] shadow-sm">
                <Star size={16} fill="white" />
            </div>
        </div>
        <h1 className="text-4xl font-extrabold text-slate-800 mb-3 tracking-tight">لوحاتي</h1>
        <div className="flex items-center justify-center gap-2 text-slate-500 text-sm mb-4">
            <MapPin size={16} />
            <span>الرياض، المملكة العربية السعودية</span>
        </div>
        <p className="text-slate-600 text-lg leading-relaxed max-w-sm mx-auto">
          نصنع التميز على جدران منزلك.<br/>لوحات أرقام ومسميات فاخرة.
        </p>
      </div>

      {/* Main Actions */}
      <div className="w-full space-y-4 mb-12 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
         <button 
            onClick={() => setView('CHAT')}
            className="w-full group relative overflow-hidden bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-1 rounded-3xl shadow-lg shadow-emerald-200 hover:shadow-emerald-400/40 transition-all duration-300 transform hover:-translate-y-1"
         >
            <div className="bg-white/10 backdrop-blur-sm rounded-[22px] p-4 h-full">
                <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/20 rounded-2xl text-white shadow-inner">
                            <MessageCircle size={26} />
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-xl mb-0.5">اسأل المساعد الذكي</div>
                            <div className="text-xs text-emerald-100 font-light opacity-90">استفسر عن المنتجات والسياسات</div>
                        </div>
                    </div>
                    <div className="bg-white/20 p-2 rounded-full group-hover:translate-x-1 transition-transform">
                         <ChevronRight className="w-5 h-5 text-white" />
                    </div>
                </div>
            </div>
         </button>

         <a 
            href="#"
            className="block w-full group bg-white hover:bg-emerald-50/50 border border-slate-200/60 p-5 rounded-3xl shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all duration-300 transform hover:-translate-y-1"
         >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-50 text-slate-600 rounded-2xl group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors shadow-sm">
                        <ShoppingBag size={26} />
                    </div>
                    <span className="font-bold text-lg text-slate-700 group-hover:text-slate-900">تصفح المجموعة الجديدة</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-colors" />
            </div>
         </a>
      </div>

      {/* Photo Links Grid */}
      <div className="w-full mb-12 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        <div className="flex items-center gap-2 mb-6 px-2">
            <div className="p-1.5 bg-slate-200/50 rounded-lg text-slate-500">
                <ImageIcon size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                معرض المنتجات
            </h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
            {photoLinks.map(photo => (
                <a 
                    key={photo.id} 
                    href={photo.link} 
                    className="group relative aspect-square rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                >
                    <img 
                        src={photo.url} 
                        alt={photo.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <span className="block text-white font-bold text-lg leading-tight drop-shadow-lg">{photo.title}</span>
                        <div className="h-1 w-8 bg-emerald-500 rounded-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
                    </div>
                </a>
            ))}
        </div>
      </div>

      {/* Policies Section */}
      <div className="w-full animate-fade-in-up" style={{animationDelay: '0.3s'}}>
        <div className="glass-card rounded-3xl overflow-hidden divide-y divide-slate-100/50">
            <PolicyItem 
                icon={<Lock size={20} />} 
                title="سياسة الخصوصية" 
                onClick={() => setView('PRIVACY')} 
            />
            <PolicyItem 
                icon={<ShieldCheck size={20} />} 
                title="قواعد الأمان" 
                onClick={() => setView('SECURITY')} 
            />
            <PolicyItem 
                icon={<Cookie size={20} />} 
                title="ملفات تعريف الارتباط" 
                onClick={() => setView('COOKIES')} 
            />
        </div>
      </div>
    </div>
  );
};

const PolicyItem: React.FC<{ icon: React.ReactNode; title: string; onClick: () => void }> = ({ icon, title, onClick }) => (
    <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 hover:bg-slate-50/50 transition-colors text-right group"
    >
        <div className="flex items-center gap-4">
            <div className="text-slate-400 group-hover:text-emerald-500 transition-colors bg-slate-50 group-hover:bg-emerald-50 p-2 rounded-xl">
                {icon}
            </div>
            <span className="text-slate-600 font-semibold group-hover:text-slate-900">{title}</span>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-400 transition-colors transform group-hover:-translate-x-1" />
    </button>
);

export default App;