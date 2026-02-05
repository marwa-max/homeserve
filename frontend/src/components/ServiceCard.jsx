import { Link } from "react-router-dom";

const ServiceCard = ({ service }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">

      <img
        src={service.image}
        alt={service.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">
          {service.title}
        </h3>

        <p className="text-gray-600 mb-4">
          {service.description}
        </p>

        <div className="flex justify-between">
          <span className="text-yellow-500">
            ⭐ {service.rating}
          </span>

          <span className="text-green-600 font-bold">
            {service.price}
          </span>
        </div>

        <Link
          to="/"
          className="block mt-4 text-center bg-blue-600 text-white py-2 rounded"
        >
          التفاصيل
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;