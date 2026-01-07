import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaFacebook, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone, FaTwitter } from "react-icons/fa";

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="contact"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl text-center font-bold mb-4">
          Get in <span className="text-blue-500">Touch</span>
        </h2>
        <p className="text-center text-gray-300 max-w-2xl mx-auto mb-16">
          Have a projects in mind or want to collaborate ? Let's Talk
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form  */}
          <div>
            <form className="space-y-6 ">
              <div>
                <label htmlFor="name" className="mb-2 text-gray-300 block">
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 text-gray-300 block">
                  Your Email
                </label>
                <input
                  type="email"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 text-gray-300 block">
                  Your Message
                </label>
                <textarea
                  rows="5"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none"
                />
              </div>
              <button
                type="submit"
                className=" hover:bg-blue-400 px-6 py-3 border border-blue-500 rounded-lg w-full font-medium font-semibold transition duration-300"
              >
                Send
              </button>
            </form>
          </div>

          {/* Contact Info  */}
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="text-blue-400 text-2xl mr-4">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-1">Location</h4>
                <p className="text-gray-300">Birgunj Parsa, Nepal</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-blue-400 text-2xl mr-4">
                <FaEnvelope />
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-1">Email</h4>
                <p className="text-gray-300">vikaskushwahaji12345@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-blue-400 text-2xl mr-4">
                <FaPhone />
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-1">Phone</h4>
                <p className="text-gray-300">+977 98-15247945</p>
              </div>
            </div>


                <div className="pt-4">
                    <h3 className="text-xl font-semibold mb-4">Follow Me</h3>
                    <div className="flex space-x-4">
                        <a href="https://github.com/Vikas0579" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-500 hover:bg-blue-400 hover:text-white transition duration-300">
                            <FaGithub />
                        </a>

                        <a href="https://x.com/VikasKrKushwah1" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-500 hover:bg-blue-400 hover:text-white transition duration-300">
                            <FaTwitter />
                        </a>

                        <a href="https://www.facebook.com/share/1C9jskuoRm/" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-500 hover:bg-blue-400 hover:text-white transition duration-300">
                            <FaFacebook />
                        </a>

                        <a href="https://www.linkedin.com/in/vikas-prasad-koiri?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-500 hover:bg-blue-400 hover:text-white transition duration-300">
                            <FaLinkedin />
                        </a>
                    </div>
                </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
