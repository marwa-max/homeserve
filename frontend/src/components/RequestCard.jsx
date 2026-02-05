const RequestCard = ({ request }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'قيد الانتظار';
      case 'in_progress': return 'قيد التنفيذ';
      case 'completed': return 'مكتمل';
      case 'cancelled': return 'ملغى';
      default: return status;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{request.title || 'طلب خدمة'}</h3>
          <p className="text-gray-600 text-sm">{request.date || '2024-01-01'}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(request.status)}`}>
          {getStatusText(request.status)}
        </span>
      </div>
      
      <p className="text-gray-700 mb-4">{request.description || 'وصف الطلب'}</p>
      
      <div className="flex justify-between items-center">
        <div className="text-gray-600">
          <span className="font-bold">{request.price || '0'} درهم</span>
        </div>
        <button className="text-blue-600 hover:text-blue-800 font-medium">
          التفاصيل
        </button>
      </div>
    </div>
  );
};

export default RequestCard;