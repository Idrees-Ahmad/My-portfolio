import { motion } from "framer-motion";

function Loading() {
  return (
    <motion.div
      className="fixed inset-0 bg-slate-950 flex items-center justify-center z-[9999]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center">

        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
        >
          Idrees Ahmad
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 mt-4 text-lg"
        >
          MERN Stack Developer | Data Analyst
        </motion.p>

        <div className="mt-8 flex justify-center">
          <div className="w-48 h-2 bg-slate-700 rounded-full overflow-hidden">

            <motion.div
              className="h-full bg-cyan-500"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2 }}
            />

          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default Loading;