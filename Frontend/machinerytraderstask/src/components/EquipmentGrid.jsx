const EquipmentGrid = ({ equipment, onSelectEquipment }) => {
  if (equipment.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No equipment found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {equipment.map(item => (
        <div 
          key={item.id} 
          className="border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onSelectEquipment(item)}
        >
          <img 
            src={item.images[0]} 
            alt={item.title}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-2">Year: {item.year} | Hours: {item.hours}</p>
            <p className="text-gray-600 mb-2">{item.location}</p>
            <p className="text-blue-600 font-bold">${item.price.toLocaleString()}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EquipmentGrid;