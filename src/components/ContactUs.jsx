import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import { toast } from 'react-hot-toast'

const ContactUs = () => {

  const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    formData.append("access_key", "2fb35dff-503b-4fbe-b3b1-bb82104ee8aa");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Thank you for your submission!");
        event.target.reset();
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error("Something went wrong!");
    }
  };

  return (
    <div
      id='contact-us'
      className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'
    >

      <Title
        title='Reach out to Us'
        desc='Ready to take your digital presence to the next level? Contact us today to discuss your project and discover how we can help you achieve your goals.'
      />

      <form
        onSubmit={onSubmit}
        className='grid sm:grid-cols-2 gap-3 sm:gap-5 w-full max-w-2xl'
      >

        {/* Name */}
        <div>
          <p className='mb-2 text-sm font-medium'>Your name</p>
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
            <img src={assets.person_icon} alt="" />
            <input
              name="name"
              type="text"
              placeholder='Enter your name'
              className='w-full p-3 text-sm bg-transparent outline-none'
              required
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <p className='mb-2 text-sm font-medium'>Your Email</p>
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
            <img src={assets.email_icon} alt="" />
            <input
              name="email"
              type="email"
              placeholder='Enter your Email'
              className='w-full p-3 text-sm bg-transparent outline-none'
              required
            />
          </div>
        </div>

        {/* Message */}
        <div className='sm:col-span-2'>
          <p className='mb-2 text-sm font-medium'>Message</p>
          <textarea
            name='message'
            rows={8}
            placeholder='Enter your message'
            className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600'
            required
          ></textarea>
        </div>

        {/* Button */}
        <button
          type="submit"
          className='w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-105 transition-all'
        >
          Submit
          <img src={assets.arrow_icon} alt='' className='w-4' />
        </button>

      </form>
    </div>
  )
}

export default ContactUs