// import Link from 'next/link'

// export default function Home() {
//   return (
//     <main className="flex min-h-screen flex-col items-center justify-between p-24 bg-gradient-to-r from-green-100 via-green-200 to-green-300">
//       <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
//         <h1 className="text-4xl font-bold text-center mb-6">Welcome to QuizNation</h1>
//         <div className="flex flex-col gap-4 mt-8">
//           <Link 
//             href="/signin" 
//             className="bg-blue-500 text-white px-6 py-3 rounded-md text-center hover:bg-blue-600 transition-colors"
//           >
//             Sign In
//           </Link>
//           <Link 
//             href="/register" 
//             className="bg-green-500 text-white px-6 py-3 rounded-md text-center hover:bg-green-600 transition-colors"
//           >
//             Register
//           </Link>
//         </div>
//       </div>
//     </main>
//   )
// }

"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/router";
import Link from 'next/link';
const Home = () => {
  // const router = useRouter();

  // const handleLoginRedirect = () => {
  //   router.push("/login");
  // };
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-500 text-gray-700">
      {/* Header Section */}
      <header className="flex flex-col items-center justify-center text-center p-8 sm:p-16">
        <motion.h1
          className="text-4xl sm:text-6xl font-extrabold mb-6"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Welcome to QuizNation
        </motion.h1>
        <motion.p
          className="text-lg sm:text-2xl max-w-2xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Test your knowledge and win exciting prizes!
        </motion.p>
        <motion.div
          className="mt-8 flex gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <button className="bg-yellow-400 text-blue-900 font-bold py-3 px-6 rounded hover:bg-yellow-500 transition">
            Start Quiz
          </button>
          <Link href="/signin" className="bg-white text-blue-900 font-bold py-3 px-6 rounded hover:bg-gray-200 transition" 
          >
            Login
          </Link >
        </motion.div>
      </header>

      {/* Features Section */}
      <main className="px-8 py-16 sm:px-16 sm:py-20">
        <motion.div
          className="grid gap-8 sm:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
        >
          {/* Feature 1 */}
          <motion.div
            className="flex flex-col items-center text-center"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Image src="/fun.svg" alt="Fun Icon" width={64} height={64} />
            <h3 className="text-xl font-bold mt-4">Fun & Interactive</h3>
            <p className="text-gray-200 mt-2">
              Enjoy engaging quizzes designed to entertain and educate.
            </p>
          </motion.div>
          {/* Feature 2 */}
          <motion.div
            className="flex flex-col items-center text-center"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Image src="/rewards.svg" alt="Rewards Icon" width={64} height={64} />
            <h3 className="text-xl font-bold mt-4">Exciting Rewards</h3>
            <p className="text-gray-200 mt-2">
              Compete for amazing prizes and become a quiz champion.
            </p>
          </motion.div>
          {/* Feature 3 */}
          <motion.div
            className="flex flex-col items-center text-center"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Image
              src="/categories.svg"
              alt="Categories Icon"
              width={64}
              height={64}
            />
            <h3 className="text-xl font-bold mt-4">Diverse Categories</h3>
            <p className="text-gray-200 mt-2">
              Choose from a wide range of quiz topics to match your interests.
            </p>
          </motion.div>
        </motion.div>
      </main>

      {/* Call-to-Action Section */}
      <section className="bg-green-200 py-12 px-8 sm:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            Ready to Challenge Yourself?
          </motion.h2>
          <motion.p
            className="text-lg mt-4 text-gray-700"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join thousands of players and test your knowledge today!
          </motion.p>
          <motion.button
            className="mt-8 bg-yellow-400 text-blue-900 font-bold py-3 px-6 rounded hover:bg-yellow-500 transition"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Start Playing
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-300 text-sm py-4">
        © {new Date().getFullYear()} QuizNation. All Rights Reserved.
      </footer>
    </div>
  );
};

export default Home;
