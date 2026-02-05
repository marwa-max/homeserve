import { useParams, Link } from "react-router-dom";

const ServiceDetails = () => {
  const { id } = useParams();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-4">Service #{id}</h1>
      <p className="mb-6">
        Description détaillée du service sélectionné.
      </p>

      <Link
        to="/create-request"
        className="bg-blue-600 text-white px-6 py-3 rounded"
      >
        Créer une demande
      </Link>
    </div>
  );
};

export default ServiceDetails;
