"use client";
import { useState, useEffect } from "react";
import { Artifika } from "next/font/google";
import Image from "next/image";
import { FaEnvelope } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const artifika = Artifika({
  subsets: ["latin"],
  weight: ["400"],
});

// Typewriter animation hook
function useTypewriter(text, speed = 40) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => setIndex(index + 1), speed);
      return () => clearTimeout(timeout);
    }
  }, [index, text, speed]);

  return text.slice(0, index);
}

// Popup letter component with letter shape and letter-by-letter animation
function SpecialLetterPopup({ letterText, onClose }) {
  const animatedText = useTypewriter(letterText, 40);

  return (
    <div className="fixed inset-0 z-[110] flex justify-center items-center bg-black bg-opacity-50">
      <div
        className="bg-white rounded-3xl w-[550px] h-[500px] p-6 relative shadow-lg flex flex-col overflow-hidden"
        style={{
          clipPath:
            "polygon(10% 0%, 90% 0%, 100% 15%, 100% 85%, 90% 100%, 10% 100%, 0% 85%, 0% 15%)",
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-lg font-bold text-pink-500 hover:text-pink-700"
          aria-label="Close letter popup"
        >
          ×
        </button>
        <div
          className="overflow-y-auto mt-8 scrollbar-thin scrollbar-thumb-pink-400 scrollbar-track-pink-100 pr-4"
          style={{ fontFamily: "Artifika, cursive", letterSpacing: "0.04em", flexGrow: 1 }}
        >
          <pre className="text-purple-700 text-lg whitespace-pre-wrap mb-2">{animatedText}</pre>
          {/* Show cursor if text is not complete */}
          {animatedText.length !== letterText.length && <span className="text-pink-400 animate-pulse">|</span>}
        </div>
      </div>
    </div>
  );
}

function SpecialLetter() {
  const [opened, setOpened] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const letterText =
    "Happy Birthday! 💖\nI just want you to know how special you are to me.\nYour smile makes everything better and brighter.\nI wish this year brings you endless happiness and peace.\nKeep shining the way you always do, it inspires me.\nYou’re one of the best parts of my life.\nOnce again, Happy Birthday! Bala 🎉✨";

  const animatedText = useTypewriter(opened ? letterText : "", 40);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-purple-900 to-black relative">
      <h1 className="text-5xl font-bold bg-gradient-to-tr from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2 font-artifika drop-shadow-lg">
        A Special Letter
      </h1>
      <p className="text-lg text-white mb-8 flex items-center justify-center gap-2 drop-shadow">
        Just for you, on your special day <span className="ml-2">💌</span>
      </p>
      <div className="relative bg-white/80 rounded-2xl shadow-2xl py-10 px-12 w-[700px] h-[350px] border-4 border-pink-200 flex flex-col items-center transition-all duration-300">
        <span className="absolute right-6 top-6 text-pink-500 text-2xl">❤️</span>
        <span className="absolute left-6 bottom-6 text-yellow-400 text-xl">✨</span>
        {!opened ? (
          <>
            <button
              className="flex flex-col items-center focus:outline-none"
              onClick={() => setShowPopup(true)}
            >
              <Image
                src="/assets/letter.png"
                alt="Letter Envelope"
                width={110}
                height={110}
                className="mx-auto mb-4 animate-pulse"
              />
              <span className="text-pink-600 text-lg font-semibold mt-2 cursor-pointer hover:scale-105 transition-transform">
                Click to open
              </span>
            </button>
          </>
        ) : (
          <>
            <Image
              src="/assets/letter.png"
              alt="Opened Letter"
              width={110}
              height={110}
              className="mx-auto mb-4"
            />
            <div
              className="text-purple-700 font-semibold text-lg mt-2 text-left transition-opacity duration-500 whitespace-pre-line min-h-[250px] w-full px-4"
              style={{ fontFamily: "Artifika, cursive", letterSpacing: "0.04em" }}
            >
              {animatedText}
              <span className="ml-1 text-pink-400 animate-pulse">
                {opened && animatedText.length !== letterText.length ? "|" : ""}
              </span>
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            key="popup"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            <SpecialLetterPopup
              letterText={letterText}
              onClose={() => {
                setShowPopup(false);
                setOpened(true);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  const [step, setStep] = useState(1);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [showTransition, setShowTransition] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const targetDate = new Date("2025-10-04T04:48:00").getTime();

  useEffect(() => {
    const timer = setTimeout(() => {
      handleStepChange(2);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (step === 2) {
      const interval = setInterval(() => {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24));
          const hours = Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          );
          const minutes = Math.floor(
            (difference % (1000 * 60 * 60)) / (1000 * 60)
          );
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);

          setTimeLeft({ days, hours, minutes, seconds });
        } else {
          clearInterval(interval);
          handleStepChange(3);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleStepChange = (nextStep) => {
    setShowTransition(true);
    setShowConfetti(nextStep === 3);
    setTimeout(() => {
      setStep(nextStep);
      setShowTransition(false);
    }, 800);
  };

  // Close popup and do not proceed to next step automatically
  const handleClosePopupMessages = () => {
    setShowPopup(false);
  };

  return (
    <div
      className={`relative flex justify-center items-center h-screen text-white overflow-hidden ${
        showPopup ? "overflow-hidden" : ""
      }`}
    >
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-50"
      >
        <source src="/assets/Heart1.mp4" type="video/mp4" />
      </video>

      {/* Confetti overlay */}
      {showConfetti && (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-30 opacity-90 pointer-events-none"
        >
          <source src="/assets/Confetti.mp4" type="video/mp4" />
        </video>
      )}

      {/* Black transition overlay */}
      <AnimatePresence>
        {showTransition && (
          <motion.div
            key="transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-full bg-black z-50"
          />
        )}
      </AnimatePresence>

      {/* Popup Messages (Step 5) */}
      {showPopup && (
        <div className="fixed inset-0 z-[100] backdrop-blur-lg flex items-center justify-center">
          <div className="absolute inset-0" onClick={handleClosePopupMessages}></div>
          <div className="relative z-10 grid grid-cols-2 gap-8 max-w-4xl px-4">
            {[
              {
                title: "🌸 Stay Happy",
                text: "May every moment today bring a smile to your face.",
              },
              {
                title: "✨ Dream Big",
                text: "May all your dreams come true and your year be filled with magic and wonder!",
              },
              {
                title: "💕 You’re Amazing",
                text: "Never forget how special you are and how much you mean to everyone around you.",
              },
              {
                title: "💫 Adventure Awaits",
                text: "This year is full of new surprises — go explore, dream, and enjoy every moment!",
              },
            ].map(({ title, text }, index) => (
              <div
                key={index}
                className="bg-white/80 rounded-xl shadow-lg p-8 w-72 flex flex-col items-center text-center"
              >
                <h3 className="text-xl font-semibold text-pink-400 mb-3">{title}</h3>
                <p className="text-purple-800">{text}</p>
                <button
                  onClick={handleClosePopupMessages}
                  className="mt-6 bg-pink-400 text-white px-4 py-2 rounded-lg"
                >
                  Close
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main steps */}
      <div className={`relative z-40 ${showPopup ? "pointer-events-none select-none" : ""}`}>
        {step === 1 && (
          <div className="text-center">
            <h1 className="text-3xl font-bold bg-gradient-to-tr from-pink-400 to-blue-600 bg-clip-text text-transparent mb-2">
              Preparing something special
            </h1>
            <p className="text-xl text-pink-400">For someone special 💖</p>
          </div>
        )}

        {step === 2 && (
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, type: "spring" }}
              className="text-4xl font-bold bg-gradient-to-tr from-pink-600 to-blue-400 bg-clip-text text-transparent mb-4"
            >
              🎂 Birthday Countdown 🎂
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mb-6"
            >
              The magical moment approaches…
            </motion.p>
            <div className="grid grid-cols-4 gap-4">
              {[
                { value: timeLeft.days, label: "Days", color: "bg-pink-500" },
                { value: timeLeft.hours, label: "Hours", color: "bg-purple-500" },
                { value: timeLeft.minutes, label: "Minutes", color: "bg-indigo-500" },
                { value: timeLeft.seconds, label: "Seconds", color: "bg-blue-500" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.3, type: "spring" }}
                  className={`p-4 rounded-lg ${item.color} shadow-lg`}
                >
                  <p className="text-3xl font-bold">{item.value}</p>
                  <p>{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center">
            <div className="text-6xl mb-6">🎉</div>
            <h1 className="text-4xl font-bold bg-gradient-to-tr from-pink-600 to-blue-400 bg-clip-text text-transparent mb-2">
              Time to Celebrate!
            </h1>
            <p className="mb-6">The countdown is over... Let's celebrate! 🥳</p>
            <button
              onClick={() => handleStepChange(4)}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold"
            >
              🎁 Let’s Celebrate! ✨
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="text-center relative w-full h-full flex flex-col items-center justify-center">
            <div className="mb-6">
              <Image
                src="/assets/cake.png"
                alt="Birthday Cake"
                width={200}
                height={200}
                className="mx-auto"
              />
            </div>
            <h1 className="text-5xl font-bold text-pink-400 mb-2">
              Happy Birthday!
            </h1>
            <h2 className="text-2xl text-pink-300 font-semibold mb-4">
              Bala 💕
            </h2>
            <p className="text-lg mb-6">🎉 It's your special day! 🎉</p>
            <button
              onClick={() => handleStepChange(5)}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-lg hover:scale-105 transition-transform"
            >
              Continue the Magic →
            </button>
          </div>
        )}

        {step === 5 && (
          <div className="text-center flex flex-col items-center justify-center w-full h-full relative">
            <FaEnvelope className="text-pink-400 text-6xl mb-4" />
            <h1 className="text-4xl font-bold text-purple-300 mb-2">
              Special Messages
            </h1>
            <h2 className="text-lg text-pink-300 mb-8">For You 💌</h2>
            <div
              className="bg-pink-200 text-pink-700 rounded-lg shadow-lg p-6 w-80 mb-8 cursor-pointer"
              onClick={() => setShowPopup(true)}
            >
              <p className="text-center font-medium">
                ❤️ Tap to open your first message ❤️
              </p>
            </div>
            <button
              onClick={() => setStep(6)}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-lg hover:scale-105 transition-transform"
            >
              One last Surprise for you→
            </button>
          </div>
        )}

        {step === 6 && <SpecialLetter />}
      </div>
    </div>
  );
}
