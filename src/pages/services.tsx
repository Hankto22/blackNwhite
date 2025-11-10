export default function Services() {
  const services = [
    {
      id: 'wash_fold',
      name: 'Wash & Fold',
      description: 'Professional washing and folding service for your everyday laundry needs.',
      price: 500,
      turnaround: '24 hours',
      features: ['Machine wash', 'Professional folding', 'Quality detergent', 'Fabric care'],
    },
    {
      id: 'dry_clean',
      name: 'Dry Cleaning',
      description: 'Expert dry cleaning service for delicate garments and special fabrics.',
      price: 800,
      turnaround: '48 hours',
      features: ['Specialized cleaning', 'Stain removal', 'Pressing service', 'Protective packaging'],
    },
    {
      id: 'iron_only',
      name: 'Iron Only',
      description: 'Professional ironing service to ensure your clothes look crisp and presentable.',
      price: 300,
      turnaround: '12 hours',
      features: ['Steam ironing', 'Wrinkle removal', 'Fabric protection', 'Quick turnaround'],
    },
  ];

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our range of professional laundry services designed to meet your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-3xl font-bold text-black">Ksh {service.price}</span>
                    <span className="text-sm text-gray-500">{service.turnaround}</span>
                  </div>
                </div>

                <ul className="mb-6 space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-black text-white py-2 px-4 rounded-md hover:bg-gray-800 transition duration-200">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 className="font-semibold mb-2">Quality Assurance</h3>
                <p className="text-gray-600">We use premium detergents and follow strict quality control procedures.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Fast Turnaround</h3>
                <p className="text-gray-600">Quick service without compromising on quality and care.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Expert Staff</h3>
                <p className="text-gray-600">Our team consists of experienced professionals in laundry care.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Convenient Pickup</h3>
                <p className="text-gray-600">Easy scheduling and pickup/delivery options available.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}