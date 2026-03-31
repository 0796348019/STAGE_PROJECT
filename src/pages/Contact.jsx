import React from "react";
import { Link } from 'react-router-dom';
function Contact() {
  return (
    <div className="max-w-2xl mx-auto py-20 px-4">
      <h2 className="text-3xl font-bold mb-6 text-center">Contact Us</h2>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <textarea placeholder="Your Message..." className="w-full p-4 border rounded-lg h-32 mb-4 outline-none focus:ring-2 focus:ring-blue-400"></textarea>
        <button className="bg-slate-800 text-white w-full py-3 rounded-lg hover:bg-slate-900 transition">
          Send Message
        </button>
      </div>
    </div>
  );
}
export default Contact;
