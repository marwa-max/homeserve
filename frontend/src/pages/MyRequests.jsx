import { useState } from 'react';
import { Link } from 'react-router-dom';
import RequestCard from '../components/RequestCard';

const MyRequests = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const requests = [
    {
      id: 1,
      title: 'تصليح تسرب ماء',
      description: 'تسرب ماء تحت حوض المطبخ',
      date: '15 فبراير 2024',
      status: 'in_progress',
      price: '120 درهم'
    },
    {
      id: 2,
      title: 'تركيب إنارة',
      description: 'تركيب إضاءة LED في غرفة المعيشة',
      date: '10 فبراير 2024',
      status: 'completed',
      price: '200 درهم'
    },
    {
      id: 3,
      title: 'تنظيف السجاد',
      description: 'تنظيف سجاد المنزل كاملاً',
      date: '5 فبراير 2024',
      status: 'completed',
      price: '150 درهم'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8" dir="rtl">
      <div className="container mx-auto px-4">
        {/* الهيدر */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">طلباتي</h1>
          <p className="text-gray-600">تابع جميع طلباتك المنزلية في مكان واحد</p>
        </div>

        {/* الفلاتر */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {['الكل', 'قيد الانتظار', 'قيد التنفيذ', 'مكتملة', 'ملغاة'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full transition ${
                  activeFilter === filter
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-500'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* إحصائيات سريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-2xl font-bold text-blue-600 mb-2">{requests.length}</div>
            <div className="text-gray-600">إجمالي الطلبات</div>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-2xl font-bold text-yellow-600 mb-2">
              {requests.filter(r => r.status === 'in_progress').length}
            </div>
            <div className="text-gray-600">قيد التنفيذ</div>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-2xl font-bold text-green-600 mb-2">
              {requests.filter(r => r.status === 'completed').length}
            </div>
            <div className="text-gray-600">مكتملة</div>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-2xl font-bold text-gray-600 mb-2">
              {requests.reduce((sum, req) => sum + parseInt(req.price), 0)} درهم
            </div>
            <div className="text-gray-600">إجمالي الإنفاق</div>
          </div>
        </div>

        {/* قائمة الطلبات */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">طلباتك</h2>
            <Link 
              to="/create-request"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              + طلب جديد
            </Link>
          </div>

          {requests.length > 0 ? (
            <div className="space-y-4">
              {requests.map(request => (
                <RequestCard key={request.id} request={request} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-gray-600 mb-2">لا توجد طلبات</h3>
              <p className="text-gray-500 mb-6">لم تقم بإنشاء أي طلبات بعد</p>
              <Link 
                to="/create-request"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                إنشاء أول طلب
              </Link>
            </div>
          )}
        </div>

        {/* نصائح وإرشادات */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="text-2xl mb-4">💡</div>
            <h3 className="font-bold text-blue-800 mb-2">نصائح لطلبات ناجحة</h3>
            <p className="text-blue-700 text-sm">صف مشكلتك بدقة للحصول على أفضل خدمة</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="text-2xl mb-4">🛡️</div>
            <h3 className="font-bold text-green-800 mb-2">ضمان الجودة</h3>
            <p className="text-green-700 text-sm">جميع خدماتنا مضمونة لمدة 30 يوم</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
            <div className="text-2xl mb-4">🤖</div>
            <h3 className="font-bold text-purple-800 mb-2">مساعدة الذكاء الاصطناعي</h3>
            <p className="text-purple-700 text-sm">استخدم مساعدنا الذكي لتحسين طلباتك</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyRequests;