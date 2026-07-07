import React from 'react';

const Contact = () => {
  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black">GET IN TOUCH WITH US</h1>
        <p className="text-gray-500 text-[18px] mt-2">Have order alignment queries or warranty inquiries? Write to us.</p>
      </div>
      <form onSubmit={(e) => e.preventDefault()} className="space-y-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-8 rounded-3xl">
        <div>
          <label className="block text-md font-bold uppercase text-gray-400 mb-1">Full Name</label>
          <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-950 border dark:border-gray-800 focus:outline-none focus:border-brand-light" required />
        </div>
        <div>
          <label className="block text-md font-bold uppercase text-gray-400 mb-1">Email Address</label>
          <input type="email" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-950 border dark:border-gray-800 focus:outline-none focus:border-brand-light" required />
        </div>
        <div>
          <label className="block text-md font-bold uppercase text-gray-400 mb-1">Message Body</label>
          <textarea rows="4" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-950 border dark:border-gray-800 focus:outline-none focus:border-brand-light" required></textarea>
        </div>
        <button type="submit" className="w-full bg-black dark:bg-white text-white dark:text-black py-3.5 rounded-xl font-bold hover:bg-[#ff5722] dark:hover:bg-[#ff5722] dark:hover:text-white transition-colors">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;