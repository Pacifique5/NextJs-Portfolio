"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaPlus, FaTimes, FaArrowUp } from "react-icons/fa";

const FloatingActions = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const actions = [
    {
      icon: <FaArrowUp />,
      label: "↑",
      onClick: scrollToTop,
      color: "bg-ink text-paper dark:bg-paper dark:text-ink",
    },
    {
      icon: <FaEnvelope />,
      label: "Email Me",
      onClick: () => window.location.href = "mailto:Pacifiquem58@gmail.com",
      color: "bg-ink text-paper dark:bg-paper dark:text-ink",
    },
    {
      icon: <FaGithub />,
      label: "GitHub",
      onClick: () => window.open("https://github.com/Pacifique5", "_blank"),
      color: "bg-ink text-paper dark:bg-paper dark:text-ink",
    },
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      onClick: () => window.open("https://www.linkedin.com/in/pacifique-mugisha-449a4a3b0", "_blank"),
      color: "bg-ink text-paper dark:bg-paper dark:text-ink",
    },
  ];

  return (
    <div className="fixed right-6 bottom-6 z-50 flex flex-col items-end gap-3">
      {/* Action Buttons */}
      <AnimatePresence>
        {isOpen && (
          <>
            {actions.map((action, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: 50, scale: 0.5 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 50, scale: 0.5 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                onClick={action.onClick}
                className="group flex items-center gap-3"
              >
                {/* Label */}
                <span className="px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg shadow-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  {action.label}
                </span>
                
                {/* Icon Button */}
                <div className={`w-12 h-12 rounded-full ${action.color} flex items-center justify-center shadow-lg transition-opacity duration-300 hover:opacity-80`}>
                  {action.icon}
                </div>
              </motion.button>
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-ink text-paper dark:bg-paper dark:text-ink flex items-center justify-center shadow-xl transition-opacity duration-300 hover:opacity-90"
        whileHover={{ rotate: 180 }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FaTimes className="text-2xl" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FaPlus className="text-2xl" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default FloatingActions;
