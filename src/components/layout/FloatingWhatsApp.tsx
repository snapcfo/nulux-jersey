"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: { transition: { delayChildren: 0.5 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

export default function FloatingWhatsApp() {
  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      <motion.a
        variants={item}
        href="https://wa.me/923390762724"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-shadow duration-300 hover:shadow-xl sm:bottom-8 sm:right-8"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7 text-white"
          aria-hidden="true"
        >
          <path d="M12.001 2c-5.523 0-10 4.477-10 10 0 1.766.462 3.501 1.34 5.026L2 22l5.11-1.323A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.524 2 12.001 2zm0 18.29a8.24 8.24 0 01-4.201-1.148l-.301-.179-3.03.784.809-2.955-.196-.303A8.24 8.24 0 013.71 12c0-4.577 3.714-8.29 8.291-8.29 4.577 0 8.29 3.713 8.29 8.29 0 4.577-3.713 8.29-8.29 8.29z" />
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        </svg>
      </motion.a>
    </motion.div>
  );
}
