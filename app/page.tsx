'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0);
  const [replay, setReplay] = useState(false);

  const scenes = [
    {
      id: 1,
      duration: 5000,
      component: <Scene1 />
    },
    {
      id: 2,
      duration: 5000,
      component: <Scene2 />
    },
    {
      id: 3,
      duration: 5000,
      component: <Scene3 />
    },
    {
      id: 4,
      duration: 5000,
      component: <Scene4 />
    }
  ];

  useEffect(() => {
    if (currentScene < scenes.length - 1) {
      const timer = setTimeout(() => {
        setCurrentScene(currentScene + 1);
      }, scenes[currentScene].duration);
      return () => clearTimeout(timer);
    }
  }, [currentScene, scenes]);

  const handleReplay = () => {
    setCurrentScene(0);
    setReplay(!replay);
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentScene}-${replay}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {scenes[currentScene].component}
        </motion.div>
      </AnimatePresence>

      {currentScene === scenes.length - 1 && (
        <button
          onClick={handleReplay}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors z-50"
        >
          Replay Video
        </button>
      )}
    </main>
  );
}

function Scene1() {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Warm lighting effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900 via-amber-800 to-orange-700" />

      {/* Living room with packed boxes */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          {/* Family silhouettes */}
          <div className="flex justify-center gap-8 mb-12">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-24 h-24 rounded-full bg-amber-900/40 border-4 border-amber-700"
            />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="w-24 h-24 rounded-full bg-amber-900/40 border-4 border-amber-700"
            />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="w-20 h-20 rounded-full bg-amber-900/40 border-4 border-amber-700"
            />
          </div>

          {/* Packed boxes */}
          <div className="flex justify-center gap-6 flex-wrap">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
                className="w-32 h-32 bg-amber-800 border-4 border-amber-600 rounded-lg shadow-2xl"
                style={{ transform: `rotate(${i % 2 ? -5 : 5}deg)` }}
              >
                <div className="w-full h-full p-2">
                  <div className="w-full h-2 bg-amber-600 rounded" />
                  <div className="mt-2 w-3/4 h-2 bg-amber-600 rounded" />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-amber-100 drop-shadow-2xl"
          >
            Stressed About Moving?
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="text-3xl text-amber-200 drop-shadow-lg"
          >
            We Understand Your Struggle
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}

function Scene2() {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Bright sunlight background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-400 via-sky-300 to-sky-200" />

      <div className="relative z-10 max-w-6xl mx-auto px-8 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          {/* Moving truck */}
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative mx-auto w-96 h-64 mb-8"
          >
            {/* Truck body */}
            <div className="absolute bottom-0 left-0 w-80 h-48 bg-blue-600 rounded-lg shadow-2xl">
              <div className="absolute top-4 left-4 right-4 bottom-4 border-4 border-white/30 rounded" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-2xl font-bold">
                KUMAR PACKERS
              </div>
            </div>
            {/* Truck cab */}
            <div className="absolute bottom-0 right-0 w-24 h-32 bg-blue-700 rounded-t-lg shadow-2xl">
              <div className="absolute top-4 left-2 right-2 h-16 bg-sky-300 rounded" />
            </div>
            {/* Wheels */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-0 left-12 w-16 h-16 bg-gray-800 rounded-full border-4 border-gray-600"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-0 left-56 w-16 h-16 bg-gray-800 rounded-full border-4 border-gray-600"
            />
          </motion.div>

          {/* Professional movers */}
          <div className="flex justify-center gap-12 mb-8">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 + i * 0.3, duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <div className="w-20 h-32 bg-blue-600 rounded-t-full border-4 border-blue-500 shadow-xl" />
                <div className="w-24 h-20 bg-blue-700 rounded-b-lg border-4 border-blue-600" />
                <div className="mt-4 px-4 py-2 bg-white rounded-full text-blue-700 font-semibold text-sm">
                  Professional
                </div>
              </motion.div>
            ))}
          </div>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-blue-900 drop-shadow-lg"
          >
            Kumar Packers & Movers
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="text-3xl text-blue-800 drop-shadow"
          >
            Professional Service You Can Trust
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}

function Scene3() {
  const [truckPositions, setTruckPositions] = useState([
    { x: 20, y: 30 },
    { x: 60, y: 50 },
    { x: 40, y: 70 },
    { x: 70, y: 40 },
    { x: 30, y: 60 }
  ]);

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900" />

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-8">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold text-white mb-12 drop-shadow-2xl text-center"
        >
          All Over India Service
        </motion.h1>

        {/* India Map */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative w-[600px] h-[600px] mb-12"
        >
          {/* Stylized India map shape */}
          <svg viewBox="0 0 400 500" className="w-full h-full drop-shadow-2xl">
            <motion.path
              initial={{ pathLength: 0, fill: "rgba(59, 130, 246, 0)" }}
              animate={{ pathLength: 1, fill: "rgba(59, 130, 246, 0.3)" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              d="M 200 50 L 250 80 L 280 60 L 320 100 L 340 150 L 350 200 L 340 250 L 320 300 L 300 350 L 280 380 L 250 420 L 220 450 L 200 460 L 180 450 L 150 420 L 120 380 L 100 350 L 80 300 L 60 250 L 50 200 L 60 150 L 80 100 L 120 60 L 150 80 Z"
              stroke="rgba(96, 165, 250, 0.8)"
              strokeWidth="4"
            />
          </svg>

          {/* Animated trucks moving across routes */}
          {truckPositions.map((pos, i) => (
            <motion.div
              key={i}
              initial={{ x: `${pos.x}%`, y: `${pos.y}%`, scale: 0 }}
              animate={{
                x: [`${pos.x}%`, `${(pos.x + 30) % 80}%`, `${(pos.x + 60) % 80}%`],
                y: [`${pos.y}%`, `${(pos.y + 20) % 80}%`, `${(pos.y + 40) % 80}%`],
                scale: [0, 1, 1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "linear"
              }}
              className="absolute w-12 h-12 bg-yellow-400 rounded-lg shadow-lg flex items-center justify-center"
            >
              🚚
            </motion.div>
          ))}

          {/* Route lines */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ duration: 2, delay: i * 0.2 }}
              className="absolute top-1/2 left-1/2 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
              style={{
                transform: `rotate(${i * 45}deg) translateX(-50%)`,
                transformOrigin: 'center'
              }}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="text-center space-y-4"
        >
          <p className="text-4xl font-bold text-blue-300 drop-shadow-lg">
            From North to South • East to West
          </p>
          <p className="text-3xl text-purple-300 drop-shadow">
            We Deliver Everywhere in India
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function Scene4() {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        animate={{
          background: [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center space-y-12">
        {/* Logo animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative mx-auto"
        >
          <div className="w-64 h-64 mx-auto bg-white rounded-full shadow-2xl flex items-center justify-center">
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="text-6xl mb-4"
              >
                🚛
              </motion.div>
              <div className="text-3xl font-bold text-blue-600">KUMAR</div>
              <div className="text-xl text-blue-500">Packers & Movers</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="space-y-8"
        >
          <h1 className="text-6xl md:text-8xl font-bold text-white drop-shadow-2xl">
            Kumar Packers & Movers
          </h1>

          <div className="bg-white/90 rounded-3xl p-12 shadow-2xl backdrop-blur-sm">
            <p className="text-3xl font-semibold text-gray-800 mb-8">
              Contact Us Today!
            </p>

            <div className="space-y-6">
              <motion.a
                href="tel:9618849713"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="block w-full px-12 py-6 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl font-bold text-4xl shadow-xl hover:shadow-2xl transition-all"
              >
                📞 9618849713
              </motion.a>

              <motion.a
                href="tel:8498868686"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="block w-full px-12 py-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl font-bold text-4xl shadow-xl hover:shadow-2xl transition-all"
              >
                📞 8498868686
              </motion.a>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="text-2xl text-white drop-shadow-lg"
          >
            Safe • Reliable • Professional Service Across India
          </motion.p>
        </motion.div>
      </div>

      {/* Floating elements */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.3, 0.7, 0.3]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.3
          }}
          className="absolute w-16 h-16 bg-white/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
        />
      ))}
    </div>
  );
}
