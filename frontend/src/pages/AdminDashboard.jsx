const AdminDashboard = () => {
  const stats = [
    { label: 'إجمالي المستخدمين', value: '1,245', change: '+12%', icon: '👥' },
    { label: 'إجمالي الطلبات', value: '567', change: '+8%', icon: '📋' },
    { label: 'إجمالي المزودين', value: '89', change: '+5%', icon: '👨‍🔧' },
    { label: 'الإيرادات', value: '45,230 درهم', change: '+15%', icon: '💰' }
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navbar */}
      <nav className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-blue-600">HomeServe Hub - لوحة التحكم</div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <button className="text-gray-600 hover:text-blue-600">الإشعارات</button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center ml-3">👤</div>
                <span className="font-medium">المدير</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* التبويبات */}
        <div className="mb-8">
          <div className="flex space-x-4 space-x-reverse border-b border-gray-200">
            {['نظرة عامة', 'المستخدمين', 'المزودين', 'الطلبات', 'التقارير', 'الإعدادات'].map((tab) => (
              <button
                key={tab}
                className="pb-4 px-6 border-b-2 border-blue-600 text-blue-600 font-bold"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* نظرة عامة */}
        <div className="space-y-8">
          {/* الإحصائيات */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-2xl font-bold text-gray-800 mb-2">{stat.value}</div>
                    <div className="text-gray-600 mb-2">{stat.label}</div>
                    <div className="text-green-600 text-sm">{stat.change}</div>
                  </div>
                  <div className="text-3xl">{stat.icon}</div>
                </div>
              </div>
            ))}
          </div>

          {/* الرسوم البيانية والمحتوى */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* الطلبات الحديثة */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">الطلبات الحديثة</h2>
                  <button className="text-blue-600 hover:text-blue-800">عرض الكل</button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="pb-3 text-right text-gray-600 font-medium">المستخدم</th>
                        <th className="pb-3 text-right text-gray-600 font-medium">الخدمة</th>
                        <th className="pb-3 text-right text-gray-600 font-medium">التاريخ</th>
                        <th className="pb-3 text-right text-gray-600 font-medium">الحالة</th>
                        <th className="pb-3 text-right text-gray-600 font-medium">المبلغ</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4">أحمد محمد</td>
                        <td className="py-4">سباكة</td>
                        <td className="py-4">15/02/2024</td>
                        <td className="py-4">
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">
                            مكتمل
                          </span>
                        </td>
                        <td className="py-4 font-bold">120 درهم</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4">فاطمة الزهراء</td>
                        <td className="py-4">كهرباء</td>
                        <td className="py-4">14/02/2024</td>
                        <td className="py-4">
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
                            قيد التنفيذ
                          </span>
                        </td>
                        <td className="py-4 font-bold">200 درهم</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* أفضل المزودين */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">أفضل المزودين</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-bold text-gray-800">ك. منديز</div>
                      <div className="text-gray-600 text-sm">سباكة</div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center justify-end">
                        <span className="text-yellow-400 ml-1">★</span>
                        <span className="font-bold">4.9</span>
                      </div>
                      <div className="text-gray-600 text-sm">234 مهمة</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;