// "use client";

// import { motion } from "motion/react";

// const OWNER_WHATSAPP_NUMBER = "8801540767042"; // country code + number, no + or spaces
// const DEFAULT_MESSAGE = "I want to know about some products?";

// export default function WhatsAppButton() {
//   const link = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

//   return (
//     <motion.a
//       href={link}
//       target="_blank"
//       rel="noopener noreferrer"
//       initial={{ scale: 0, opacity: 0 }}
//       animate={{ scale: 1, opacity: 1 }}
//       whileHover={{ scale: 1.08 }}
//       whileTap={{ scale: 0.95 }}
//       transition={{ type: "spring", stiffness: 260, damping: 18 }}
//       className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg"
//       aria-label="Chat on WhatsApp"
//     >
//       <svg viewBox="0 0 32 32" className="w-8 h-8 fill-white">
//         <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.379.7 4.593 1.902 6.454L4 29l7.723-1.867A11.93 11.93 0 0 0 16.001 27C22.628 27 28 21.627 28 15S22.628 3 16.001 3Zm0 21.818a9.77 9.77 0 0 1-4.98-1.363l-.357-.213-4.583 1.108 1.13-4.463-.233-.367A9.77 9.77 0 0 1 6.182 15c0-5.42 4.4-9.818 9.819-9.818S25.818 9.58 25.818 15 21.42 24.818 16.001 24.818Zm5.4-7.34c-.296-.148-1.75-.864-2.022-.963-.271-.099-.469-.148-.667.148-.198.297-.766.963-.939 1.161-.173.198-.346.222-.642.074-.296-.148-1.252-.461-2.385-1.472-.882-.786-1.478-1.757-1.651-2.053-.173-.297-.018-.457.13-.605.134-.133.297-.346.445-.519.148-.173.198-.297.297-.494.099-.198.05-.371-.025-.519-.074-.148-.667-1.606-.914-2.2-.24-.578-.485-.5-.667-.51-.173-.008-.371-.01-.568-.01-.198 0-.519.074-.791.371-.271.297-1.037 1.014-1.037 2.472s1.062 2.868 1.21 3.066c.148.198 2.09 3.191 5.065 4.474.708.306 1.26.489 1.69.626.71.226 1.356.194 1.867.118.57-.085 1.75-.715 1.997-1.407.247-.692.247-1.285.173-1.407-.074-.123-.271-.198-.568-.346Z" />
//       </svg>
//     </motion.a>
//   );
// }



// "use client";

// import { motion } from "motion/react";

// const OWNER_WHATSAPP_NUMBER = "8801540767042";
// const DEFAULT_MESSAGE = "I want to know more about the product";

// export default function WhatsAppButton() {
//   const link = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
//     DEFAULT_MESSAGE
//   )}`;

//   return (
//     <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
//       {/* Hover message */}
//       <motion.div
//         initial={{ opacity: 0, x: 10, scale: 0.9 }}
//         whileHover={{ opacity: 1, x: 0, scale: 1 }}
//         className="pointer-events-none rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-lg"
//       >
//         We are here to help
//       </motion.div>

//       {/* WhatsApp button */}
//       <motion.a
//         href={link}
//         target="_blank"
//         rel="noopener noreferrer"
//         initial={{ scale: 0, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         whileHover={{ scale: 1.08 }}
//         whileTap={{ scale: 0.95 }}
//         transition={{ type: "spring", stiffness: 260, damping: 18 }}
//         className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg"
//         aria-label="Chat on WhatsApp"
//       >
//         <svg viewBox="0 0 32 32" className="h-8 w-8 fill-white">
//           <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.379.7 4.593 1.902 6.454L4 29l7.723-1.867A11.93 11.93 0 0 0 16.001 27C22.628 27 28 21.627 28 15S22.628 3 16.001 3Zm0 21.818a9.77 9.77 0 0 1-4.98-1.363l-.357-.213-4.583 1.108 1.13-4.463-.233-.367A9.77 9.77 0 0 1 6.182 15c0-5.42 4.4-9.818 9.819-9.818S25.818 9.58 25.818 15 21.42 24.818 16.001 24.818Zm5.4-7.34c-.296-.148-1.75-.864-2.022-.963-.271-.099-.469-.148-.667.148-.198.297-.766.963-.939 1.161-.173.198-.346.222-.642.074-.296-.148-1.252-.461-2.385-1.472-.882-.786-1.478-1.757-1.651-2.053-.173-.297-.018-.457.13-.605.134-.133.297-.346.445-.519.148-.173.198-.297.297-.494.099-.198.05-.371-.025-.519-.074-.148-.667-1.606-.914-2.2-.24-.578-.485-.5-.667-.51-.173-.008-.371-.01-.568-.01-.198 0-.519.074-.791.371-.271.297-1.037 1.014-1.037 2.472s1.062 2.868 1.21 3.066c.148.198 2.09 3.191 5.065 4.474.708.306 1.26.489 1.69.626.71.226 1.356.194 1.867.118.57-.085 1.75-.715 1.997-1.407.247-.692.247-1.285.173-1.407-.074-.123-.271-.198-.568-.346Z" />
//         </svg>
//       </motion.a>
//     </div>
//   );
// }




// last final

// "use client";

// import { motion } from "motion/react";

// const OWNER_WHATSAPP_NUMBER = "8801540767042";
// const DEFAULT_MESSAGE = "I want to know more about the product";

// export default function WhatsAppButton() {
//   const link = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
//     DEFAULT_MESSAGE,
//   )}`;

//   return (
//     <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
//       <span className="pointer-events-none rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-800 opacity-0 shadow-lg transition-all duration-300 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">
//         We are here to help
//       </span>

//       <motion.a
//         href={link}
//         target="_blank"
//         rel="noopener noreferrer"
//         initial={{ scale: 0, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         whileHover={{ scale: 1.08 }}
//         whileTap={{ scale: 0.95 }}
//         transition={{ type: "spring", stiffness: 260, damping: 18 }}
//         className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg"
//         aria-label="Chat on WhatsApp"
//       >
//         {/* SVG */}
//         <svg viewBox="0 0 32 32" className="h-8 w-8 fill-white">
//           <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.379.7 4.593 1.902 6.454L4 29l7.723-1.867A11.93 11.93 0 0 0 16.001 27C22.628 27 28 21.627 28 15S22.628 3 16.001 3Zm0 21.818a9.77 9.77 0 0 1-4.98-1.363l-.357-.213-4.583 1.108 1.13-4.463-.233-.367A9.77 9.77 0 0 1 6.182 15c0-5.42 4.4-9.818 9.819-9.818S25.818 9.58 25.818 15 21.42 24.818 16.001 24.818Zm5.4-7.34c-.296-.148-1.75-.864-2.022-.963-.271-.099-.469-.148-.667.148-.198.297-.766.963-.939 1.161-.173.198-.346.222-.642.074-.296-.148-1.252-.461-2.385-1.472-.882-.786-1.478-1.757-1.651-2.053-.173-.297-.018-.457.13-.605.134-.133.297-.346.445-.519.148-.173.198-.297.297-.494.099-.198.05-.371-.025-.519-.074-.148-.667-1.606-.914-2.2-.24-.578-.485-.5-.667-.51-.173-.008-.371-.01-.568-.01-.198 0-.519.074-.791.371-.271.297-1.037 1.014-1.037 2.472s1.062 2.868 1.21 3.066c.148.198 2.09 3.191 5.065 4.474.708.306 1.26.489 1.69.626.71.226 1.356.194 1.867.118.57-.085 1.75-.715 1.997-1.407.247-.692.247-1.285.173-1.407-.074-.123-.271-.198-.568-.346Z" />
//         </svg>
//       </motion.a>
//     </div>
//   );
// }



"use client";

import { motion } from "motion/react";

const OWNER_WHATSAPP_NUMBER = "8801540767042";
const DEFAULT_MESSAGE = "I want to know more about the product";

export default function WhatsAppButton() {
  const link = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    DEFAULT_MESSAGE,
  )}`;

  return (
  <div className="group fixed bottom-6 right-6 z-50 flex items-center gap-3">
    <span className="pointer-events-none translate-x-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-800 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
      We are here to help
    </span>

    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8 fill-white">
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.379.7 4.593 1.902 6.454L4 29l7.723-1.867A11.93 11.93 0 0 0 16.001 27C22.628 27 28 21.627 28 15S22.628 3 16.001 3Zm0 21.818a9.77 9.77 0 0 1-4.98-1.363l-.357-.213-4.583 1.108 1.13-4.463-.233-.367A9.77 9.77 0 0 1 6.182 15c0-5.42 4.4-9.818 9.819-9.818S25.818 9.58 25.818 15 21.42 24.818 16.001 24.818Zm5.4-7.34c-.296-.148-1.75-.864-2.022-.963-.271-.099-.469-.148-.667.148-.198.297-.766.963-.939 1.161-.173.198-.346.222-.642.074-.296-.148-1.252-.461-2.385-1.472-.882-.786-1.478-1.757-1.651-2.053-.173-.297-.018-.457.13-.605.134-.133.297-.346.445-.519.148-.173.198-.297.297-.494.099-.198.05-.371-.025-.519-.074-.148-.667-1.606-.914-2.2-.24-.578-.485-.5-.667-.51-.173-.008-.371-.01-.568-.01-.198 0-.519.074-.791.371-.271.297-1.037 1.014-1.037 2.472s1.062 2.868 1.21 3.066c.148.198 2.09 3.191 5.065 4.474.708.306 1.26.489 1.69.626.71.226 1.356.194 1.867.118.57-.085 1.75-.715 1.997-1.407.247-.692.247-1.285.173-1.407-.074-.123-.271-.198-.568-.346Z" />
      </svg>
    </motion.a>
  </div>
);


}
