import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import {} from 'motion/react'

const Services = () => {

  const servicesData = [
    {
      title: "Advertising",
      description: "We turn bold ideas into powerful digital solution that connect, engage...",
      icon: assets.ads_icon
    },
    {
      title: "Content marketing",
      description: "We help you execute your plan and deliver results.",
      icon: assets.marketing_icon
    },
    {
      title: "Content writing",
      description: "We help you create a marketing strategy that drives results.",
      icon: assets.content_icon,
    },
    {
      title: "Social media",
      description: "We help you build a strong social media presence and engage with your audience.",
      icon: assets.social_icon,
    },
  ]

  return (
    <div id='services' className='relative flex flex-col items-center gap-7 px-4
      sm:px-12 lg:px-24 xl:px-40 pt-28 text-gray-700 dark:text-white'>

      <img
        src={assets.bgImage2}
        alt=""
        className='absolute -top-[110px] -left-[70px] -z-10 dark:hidden'
      />

      <Title
        title='How can we help?'
        desc='We offer a range of services to help you grow your business and reach your goals.'
      />

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {servicesData.map((service, index) => (
          <ServiceCard key={index} service={service} />
        ))}
      </div>

    </div>
  )
}

export default Services