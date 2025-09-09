function BreedCard({ breed }) {
  const { attributes } = breed;
  
  const formatWeight = (maleWeight, femaleWeight) => {
    if (!maleWeight && !femaleWeight) return 'Not specified';
    
    let result = '';
    if (maleWeight && maleWeight.min && maleWeight.max) {
      result += `Male: ${maleWeight.min}-${maleWeight.max} kg`;
    }
    if (femaleWeight && femaleWeight.min && femaleWeight.max) {
      if (result) result += ', ';
      result += `Female: ${femaleWeight.min}-${femaleWeight.max} kg`;
    }
    
    return result || 'Not specified';
  };

  const formatLifespan = (lifespan) => {
    if (!lifespan) return 'Not specified';
    if (lifespan.max && lifespan.min) {
      return `${lifespan.min} - ${lifespan.max} years`;
    }
    if (lifespan.max) return `Up to ${lifespan.max} years`;
    if (lifespan.min) return `From ${lifespan.min} years`;
    return 'Not specified';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800 truncate">
            {attributes.name}
          </h3>
          {attributes.hypoallergenic && (
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
              Hypoallergenic
            </span>
          )}
        </div>

        <div className="space-y-3">
          <div>
            <span className="text-sm font-medium text-gray-600">Description:</span>
            <p className="text-gray-700 text-sm mt-1 line-clamp-3">
              {attributes.description || 'No description available'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div>
              <span className="text-sm font-medium text-gray-600">Lifespan:</span>
              <p className="text-gray-700 text-sm">
                {formatLifespan(attributes.life)}
              </p>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-600">Weight:</span>
              <p className="text-gray-700 text-sm">
                {formatWeight(attributes.male_weight, attributes.female_weight)}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Hypoallergenic:</span>
              <span className={`font-medium ${attributes.hypoallergenic ? 'text-green-600' : 'text-red-600'}`}>
                {attributes.hypoallergenic ? 'Yes' : 'No'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BreedCard;
