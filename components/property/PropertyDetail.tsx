import { PropertyProps } from "@/interfaces";
import ReviewSection from "./ReviewSection";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Your existing property detail content */}
      
      {/* Add ReviewSection */}
      <ReviewSection propertyId={property.id} />
    </div>
  );
};

export default PropertyDetail;