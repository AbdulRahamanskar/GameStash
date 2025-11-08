import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { Mail, Send, User } from "lucide-react";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      name: data.name,
      email: data.email,
      message: data.message,
    };
    try {
      await axios.post("https://getform.io/f/azynlypb", userInfo);
      toast.success("✅ Your message has been sent successfully!");
      reset();
    } catch (e) {
      toast.error("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <section
      name="Contact"
      className="relative bg-white text-gray-900 py-28 px-6 md:px-16 overflow-hidden transition-colors duration-500">
      {/* Soft Background Accent */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[700px] h-[700px] bg-blue-100/40 blur-[160px] top-[-250px] left-[-150px]"></div>
        <div className="absolute w-[600px] h-[600px] bg-pink-100/40 blur-[180px] bottom-[-150px] right-[-150px]"></div>
      </div>

      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800">
          Contact Me
        </h1>
        <p className="text-gray-500 mt-3 text-lg">
          Let's collaborate or just have a chat ☕
        </p>
      </div>

      {/* Contact Form Section */}
      <div className="flex flex-col items-center justify-center">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full max-w-lg p-8">
          <h2 className="text-2xl font-semibold text-blue-700 mb-6 flex items-center gap-2">
            <Mail className="w-6 h-6 text-blue-600" />
            Send Me a Message
          </h2>

          {/* Full Name */}
          <div className="mb-5">
            <label
              htmlFor="name"
              className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
              <User className="w-4 h-4 text-blue-500" />
              Full Name
            </label>
            <input
              type="text"
              id="name"
              {...register("name", { required: true })}
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                This field is required
              </p>
            )}
          </div>

          {/* Email Address */}
          <div className="mb-5">
            <label
              htmlFor="email"
              className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-500" />
              Email Address
            </label>
            <input
              type="email"
              id="email"
              {...register("email", { required: true })}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                This field is required
              </p>
            )}
          </div>

          {/* Message */}
          <div className="mb-6">
            <label
              htmlFor="message"
              className="block text-gray-700 font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              {...register("message", { required: true })}
              placeholder="Type your message here..."
              rows="4"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 resize-none"></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">
                This field is required
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </div>
        </form>
      </div>

      {/* Divider */}
      <div className="mt-20 border-t border-gray-200 w-3/4 mx-auto"></div>
    </section>
  );
};

export default Contact;
