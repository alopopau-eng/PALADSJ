import React from 'react';
import type { ViewState } from '../lib/types';

interface LegalContentProps {
  type: ViewState;
}

export const LegalContent: React.FC<LegalContentProps> = ({ type }) => {
  const content = {
    PRIVACY: {
      title: "سياسة الخصوصية",
      date: "آخر تحديث: أكتوبر 2023",
      text: `
        <h3 class="text-xl font-bold mb-3 text-slate-900 flex items-center gap-2"><span class="w-1.5 h-6 bg-emerald-500 rounded-full inline-block"></span>1. مقدمة</h3>
        <p class="mb-8 text-slate-600 leading-relaxed">نحن في "لوحاتي" نقدر خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا لمعلوماتك.</p>
        
        <h3 class="text-xl font-bold mb-3 text-slate-900 flex items-center gap-2"><span class="w-1.5 h-6 bg-emerald-500 rounded-full inline-block"></span>2. المعلومات التي نجمعها</h3>
        <p class="mb-8 text-slate-600 leading-relaxed">نقوم بجمع المعلومات التي تقدمها لنا مباشرة عند الطلب، مثل الاسم، العنوان، ورقم الهاتف لتسهيل عملية شحن اللوحات المنزلية.</p>
        
        <h3 class="text-xl font-bold mb-3 text-slate-900 flex items-center gap-2"><span class="w-1.5 h-6 bg-emerald-500 rounded-full inline-block"></span>3. مشاركة البيانات</h3>
        <p class="mb-8 text-slate-600 leading-relaxed">لا نقوم ببيع أو تأجير بياناتك الشخصية لأي طرف ثالث. تتم مشاركة البيانات فقط مع شركات الشحن المعتمدة لتوصيل طلبك.</p>
      `
    },
    SECURITY: {
      title: "قواعد الأمان",
      date: "سارية المفعول فوراً",
      text: `
        <h3 class="text-xl font-bold mb-3 text-slate-900 flex items-center gap-2"><span class="w-1.5 h-6 bg-blue-500 rounded-full inline-block"></span>1. تشفير البيانات</h3>
        <p class="mb-8 text-slate-600 leading-relaxed">نستخدم أحدث تقنيات التشفير (SSL/TLS) لحماية جميع المعاملات المالية والبيانات الشخصية عبر موقعنا.</p>
        
        <h3 class="text-xl font-bold mb-3 text-slate-900 flex items-center gap-2"><span class="w-1.5 h-6 bg-blue-500 rounded-full inline-block"></span>2. حماية الحساب</h3>
        <p class="mb-8 text-slate-600 leading-relaxed">نحث جميع المستخدمين على استخدام كلمات مرور قوية وعدم مشاركة بيانات الدخول مع أي شخص.</p>
        
        <h3 class="text-xl font-bold mb-3 text-slate-900 flex items-center gap-2"><span class="w-1.5 h-6 bg-blue-500 rounded-full inline-block"></span>3. المراقبة المستمرة</h3>
        <p class="mb-8 text-slate-600 leading-relaxed">فريقنا الأمني يقوم بمراقبة الأنظمة على مدار الساعة لاكتشاف ومنع أي محاولات اختراق مشبوهة.</p>
      `
    },
    COOKIES: {
      title: "سياسة ملفات تعريف الارتباط",
      date: "تحديث: 2024",
      text: `
        <h3 class="text-xl font-bold mb-3 text-slate-900 flex items-center gap-2"><span class="w-1.5 h-6 bg-orange-500 rounded-full inline-block"></span>1. ما هي الكوكيز؟</h3>
        <p class="mb-8 text-slate-600 leading-relaxed">ملفات تعريف الارتباط هي ملفات نصية صغيرة تُحفظ على جهازك لتحسين تجربة التصفح وتذكر تفضيلاتك.</p>
        
        <h3 class="text-xl font-bold mb-3 text-slate-900 flex items-center gap-2"><span class="w-1.5 h-6 bg-orange-500 rounded-full inline-block"></span>2. كيف نستخدمها؟</h3>
        <ul class="list-none mb-8 space-y-3 text-slate-600">
            <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>تحليل حركة المرور على الموقع.</li>
            <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>تذكر محتويات سلة التسوق الخاصة بك.</li>
            <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>تحسين سرعة تحميل الموقع.</li>
        </ul>
        
        <h3 class="text-xl font-bold mb-3 text-slate-900 flex items-center gap-2"><span class="w-1.5 h-6 bg-orange-500 rounded-full inline-block"></span>3. إدارة التفضيلات</h3>
        <p class="mb-8 text-slate-600 leading-relaxed">يمكنك تعطيل ملفات تعريف الارتباط من إعدادات المتصفح الخاص بك، ولكن قد يؤثر ذلك على بعض وظائف الموقع.</p>
      `
    }
  };

  const data = type === 'PRIVACY' ? content.PRIVACY : type === 'SECURITY' ? content.SECURITY : content.COOKIES;

  if (!data) return null;

  return (
    <div className="glass-card rounded-[32px] shadow-xl p-8 md:p-10 animate-fade-in-up border border-white/60">
      <div className="border-b border-slate-100 pb-6 mb-8 flex items-baseline justify-between flex-wrap gap-4">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">{data.title}</h2>
        <span className="text-xs font-semibold bg-slate-100 text-slate-500 px-3 py-1 rounded-full">{data.date}</span>
      </div>
      <div 
        className="prose prose-lg prose-slate max-w-none text-slate-600"
        dangerouslySetInnerHTML={{ __html: data.text }} 
      />
    </div>
  );
};