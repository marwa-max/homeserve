import { Link } from 'react-router-dom';

const ServiceCategory = ({ title, icon, description, color, id }) => {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-2xl p-6 text-center text-white shadow-lg hover:shadow-xl transition-all duration-300`}>
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-white/80 text-sm mb-4">{description}</p>
      <Link 
        to={`/services?category=${id}`}
        className="inline-flex items-center text-white/90 hover:text-white text-sm"
      >
        <span>استكشاف الخدمات</span>
        <span className="mr-2">←</span>
      </Link>
    </div>
  );
};

export default ServiceCategory;