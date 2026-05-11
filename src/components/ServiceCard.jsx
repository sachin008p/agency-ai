import React from 'react';

const ServiceCard = ({ service }) => {

  return (
    <div className='group relative max-w-lg m-2 sm:m-4'>

      {/* Gradient Border */}
      <div className='absolute inset-0 rounded-xl bg-gradient-to-r 
      from-blue-500 via-indigo-500 to-purple-500 opacity-0 
      group-hover:opacity-100 blur-sm transition duration-300'></div>

      {/* Main Card */}
      <div className='relative rounded-xl border border-gray-200 dark:border-gray-700
      bg-white dark:bg-gray-900 p-6 flex items-center gap-6
      transition-all duration-300 group-hover:scale-105'>

        {/* Icon */}
        <div className='bg-gray-100 dark:bg-gray-700 rounded-4xl p-3'>
          <img src={service.icon} alt={service.title} className='w-11 h-10' />
        </div>

        {/* Text */}
        <div>
          <h3 className='font-bold text-lg'>{service.title}</h3>
          <p className='text-sm text-gray-600 dark:text-gray-300'>
            {service.description}
          </p>
        </div>

      </div>
    </div>
  );
};

export default ServiceCard;