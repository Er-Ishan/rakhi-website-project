import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Gift,
  Heart,
  Music,
  Music2,
  RotateCcw,
  Share2,
  Sparkles,
} from "lucide-react";

/* =========================================================
   RAKHI QUOTES
========================================================= */

const quotes = [
  {
    image: "/images/rakhi-4.png",
    quote:
      "A sister is a little bit of childhood that can never be lost.",
    subtitle: "Some bonds only become stronger with time.",
  },
  {
    image: "/images/rakhi-5.png",
    quote:
      "No matter how far life takes us, the bond between us will always remain close to my heart.",
    subtitle: "Distance changes places, never relationships.",
  },
  {
    image: "/images/rakhi-6.png",
    quote:
      "Raksha Bandhan is not just a thread. It is a promise of love, care and a lifetime of memories.",
    subtitle: "A beautiful bond tied with love.",
  },
  {
    image: "/images/rakhi-6.png",
    quote:
      "May your life always be filled with happiness, success, peace and everything your heart wishes for.",
    subtitle: "Today and always, stay blessed.",
  },
];

/* =========================================================
   GIFT HAMPERS
========================================================= */

const hampers = [
  {
    id: 1,
    image: "/images/hamper.png",
    title: "A Box Full of Sweetness",
    subtitle: "Because every celebration deserves chocolate ❤️",
  },
  {
    id: 2,
    image: "/images/plussey.png",
    title: "Something Cute For You",
    subtitle: "A little bundle of happiness 🧸",
  },
  {
    id: 3,
    image: "/images/chocolates.png",
    title: "Made With Love",
    subtitle: "A special Rakhi surprise just for you 💕",
  }
];

/* =========================================================
   FALLING PETALS
========================================================= */

const petals = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 17 + 5) % 100}%`,
  delay: (index % 9) * 0.65,
  duration: 7 + (index % 6),
  size: 9 + (index % 5) * 3,
}));

function FloatingBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

      {/* Background Glow */}

      <div
        className="
        absolute -left-40 -top-40
        h-[350px] w-[350px]
        rounded-full bg-pink-300/30 blur-3xl
        sm:h-[500px] sm:w-[500px]
        "
      />

      <div
        className="
        absolute -right-40 top-1/3
        h-[350px] w-[350px]
        rounded-full bg-rose-300/30 blur-3xl
        sm:h-[500px] sm:w-[500px]
        "
      />

      <div
        className="
        absolute bottom-[-150px] left-1/3
        h-[400px] w-[400px]
        rounded-full bg-fuchsia-200/30 blur-3xl
        "
      />

      {/* Falling Petals */}

      {petals.map((petal) => (
        <motion.span
          key={petal.id}
          className="
          absolute top-[-40px]
          block
          rounded-[70%_30%_70%_30%]
          bg-gradient-to-br
          from-pink-300 to-rose-500
          opacity-40
          "
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.4,
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, 35, -20, 25],
            rotate: [0, 180, 360, 540],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

/* =========================================================
   JOURNEY MAP
========================================================= */

function JourneyMap({ stage }) {

  const getCurrentStep = () => {
    if (stage === "rakhi" || stage === "opening") return 1;
    if (stage === "message") return 2;
    if (stage === "quotes") return 3;
    if (stage === "gift") return 4;
    if (stage === "final") return 5;

    return 1;
  };

  const currentStep = getCurrentStep();

  const progress =
    ((currentStep - 1) / (journeySteps.length - 1)) * 100;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -100,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 1,
        delay: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        fixed
        left-0
        top-0
        z-[100]

        w-full

        border-b
        border-white/60

        bg-white/70

        px-3
        py-3

        shadow-[0_8px_30px_rgba(190,24,93,0.08)]

        backdrop-blur-xl

        sm:px-6
        sm:py-4
      "
    >

      <div
        className="
          relative
          mx-auto
          w-full
          max-w-5xl
        "
      >

        {/* =========================
            DESKTOP ROADMAP
        ========================= */}

        <div
          className="
            relative
            hidden
            items-start
            justify-between
            sm:flex
          "
        >

          {/* BACK LINE */}

          <div
            className="
              absolute
              left-[7%]
              right-[7%]
              top-[18px]

              h-[3px]

              rounded-full

              bg-rose-100
            "
          />

          {/* ANIMATED PROGRESS LINE */}

          <div
            className="
              absolute
              left-[7%]
              right-[7%]
              top-[18px]
            "
          >

            <motion.div
              initial={{
                width: "0%",
              }}
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="
                h-[3px]

                rounded-full

                bg-gradient-to-r
                from-pink-500
                via-rose-500
                to-rose-600
              "
            />

          </div>


          {/* STEPS */}

          {journeySteps.map((item) => {

            const completed =
              item.number < currentStep;

            const active =
              item.number === currentStep;

            return (

              <div
                key={item.number}
                className="
                  relative
                  z-10

                  flex
                  w-[14%]
                  flex-col
                  items-center

                  text-center
                "
              >

                {/* NUMBER */}

                <motion.div
                  animate={{
                    scale: active
                      ? [1, 1.12, 1]
                      : 1,
                  }}
                  transition={{
                    duration: 2,
                    repeat: active
                      ? Infinity
                      : 0,
                  }}
                  className={`
                    flex
                    h-9
                    w-9

                    items-center
                    justify-center

                    rounded-full

                    border-2

                    text-xs
                    font-bold

                    transition-all
                    duration-500

                    ${
                      completed
                        ? `
                          border-rose-500
                          bg-rose-500
                          text-white
                          shadow-[0_5px_15px_rgba(225,29,72,0.25)]
                        `
                        : active
                        ? `
                          border-rose-500
                          bg-white
                          text-rose-600
                          shadow-[0_0_0_6px_rgba(244,63,94,0.12)]
                        `
                        : `
                          border-rose-200
                          bg-white
                          text-rose-300
                        `
                    }
                  `}
                >

                  {completed ? "✓" : item.number}

                </motion.div>


                {/* TITLE */}

                <p
                  className={`
                    mt-2

                    text-[11px]
                    font-bold

                    ${
                      active || completed
                        ? "text-rose-700"
                        : "text-rose-300"
                    }
                  `}
                >
                  {item.title}
                </p>


                {/* SMALL TEXT */}

                <p
                  className={`
                    mt-0.5

                    text-[9px]
                    font-medium

                    ${
                      active
                        ? "text-rose-500"
                        : "text-rose-300"
                    }
                  `}
                >
                  {item.subtitle}
                </p>

              </div>

            );

          })}

        </div>


        {/* =========================
            MOBILE ROADMAP
        ========================= */}

        <div
          className="
            flex
            items-center
            gap-3

            sm:hidden
          "
        >

          {/* CURRENT NUMBER */}

          <motion.div
            key={currentStep}
            initial={{
              scale: 0.6,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            className="
              flex
              h-10
              w-10
              shrink-0

              items-center
              justify-center

              rounded-full

              bg-gradient-to-br
              from-pink-500
              to-rose-600

              text-sm
              font-bold
              text-white

              shadow-lg
            "
          >
            {currentStep}
          </motion.div>


          {/* TEXT + PROGRESS */}

          <div
            className="
              min-w-0
              flex-1
            "
          >

            <div
              className="
                flex
                items-center
                justify-between
                gap-3
              "
            >

              <div className="min-w-0">

                <p
                  className="
                    truncate
                    text-xs
                    font-bold
                    text-rose-700
                  "
                >
                  {journeySteps[currentStep - 1].title}
                </p>

                <p
                  className="
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.18em]
                    text-rose-400
                  "
                >
                  {journeySteps[currentStep - 1].subtitle}
                </p>

              </div>


              <p
                className="
                  shrink-0
                  text-[10px]
                  font-bold
                  text-rose-400
                "
              >
                {currentStep} / {journeySteps.length}
              </p>

            </div>


            {/* MOBILE PROGRESS */}

            <div
              className="
                mt-2
                h-[4px]
                overflow-hidden
                rounded-full
                bg-rose-100
              "
            >

              <motion.div
                animate={{
                  width: `${
                    (currentStep /
                      journeySteps.length) *
                    100
                  }%`,
                }}
                transition={{
                  duration: 0.7,
                  ease: "easeInOut",
                }}
                className="
                  h-full
                  rounded-full
                  bg-gradient-to-r
                  from-pink-500
                  to-rose-600
                "
              />

            </div>

          </div>

        </div>

      </div>

    </motion.div>
  );
}

/* =========================================================
   MAIN APP
========================================================= */

function App() {
  const [stage, setStage] = useState("rakhi");

  const [quoteIndex, setQuoteIndex] = useState(0);

  const [musicOn, setMusicOn] = useState(false);

  const [giftOpened, setGiftOpened] = useState(false);

  const [hamperIndex, setHamperIndex] = useState(0);
const [hamperSequenceDone, setHamperSequenceDone] = useState(false);

/* =========================================================
   AUTOMATIC HAMPER SEQUENCE
========================================================= */

/* =========================================================
   JOURNEY / ROADMAP
========================================================= */

const journeySteps = [
  {
    number: 1,
    title: "Rakhi",
    subtitle: "Begin",
  },
  {
    number: 2,
    title: "Message",
    subtitle: "From Heart",
  },
  {
    number: 3,
    title: "Wishes",
    subtitle: "For You",
  },
  {
    number: 4,
    title: "Surprise",
    subtitle: "A Gift",
  },
  {
    number: 5,
    title: "Final Wish",
    subtitle: "With Love",
  },
];

useEffect(() => {
  if (!giftOpened) return;

  setHamperIndex(0);
  setHamperSequenceDone(false);

  const interval = setInterval(() => {
    setHamperIndex((current) => {
      if (current === hampers.length - 1) {
        clearInterval(interval);

        setTimeout(() => {
          setHamperSequenceDone(true);
        }, 3000);

        return current;
      }

      return current + 1;
    });
  }, 3000);

  return () => clearInterval(interval);
}, [giftOpened]);

  /* =======================================================
     QUOTE NAVIGATION
  ======================================================= */

  const nextQuote = () => {
    setQuoteIndex((current) => (current + 1) % quotes.length);
  };

  const previousQuote = () => {
    setQuoteIndex(
      (current) => (current - 1 + quotes.length) % quotes.length
    );
  };

  /* =======================================================
     RESTART
  ======================================================= */

  const restart = () => {
  setStage("rakhi");
  setQuoteIndex(0);

  setGiftOpened(false);
  setHamperIndex(0);
  setHamperSequenceDone(false);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

  /* =======================================================
     SHARE
  ======================================================= */

  const shareWebsite = async () => {
    const shareData = {
      title: "Happy Raksha Bandhan ❤️",
      text: "A little Raksha Bandhan surprise made especially for you ❤️",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);

        alert("Link copied!");
      }
    } catch (error) {
      console.log("Sharing cancelled", error);
    }
  };

  return (
    <main
      className="
      relative
      min-h-screen
      overflow-hidden
      bg-gradient-to-br
      from-[#fff8fc]
      via-[#ffe7f1]
      to-[#ffcddd]
      text-[#671638]
      "
    >

      <FloatingBackground />
      

      {/* =====================================================
    STAGE 5
    3D GIFT HAMPER
===================================================== */}

{/* =====================================================
    STAGE 5 - GIFT HAMPER
===================================================== */}

{stage === "gift" && (
  <motion.section
    key="gift"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.6 }}
    className="
      relative z-10
      flex min-h-screen
      items-center justify-center
      overflow-hidden
      px-4 py-16
      sm:px-6
    "
  >

    {/* BACKGROUND GLOW */}

    <motion.div
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.3, 0.55, 0.3],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
      }}
      className="
        pointer-events-none
        absolute
        left-1/2 top-1/2
        h-[450px] w-[450px]
        -translate-x-1/2 -translate-y-1/2
        rounded-full
        bg-pink-300/40
        blur-[100px]
        md:h-[650px]
        md:w-[650px]
      "
    />

    <div
      className="
        relative
        mx-auto
        w-full
        max-w-6xl
        text-center
      "
    >

      {/* =========================
          TITLE
      ========================= */}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >

        <p
          className="
            text-[10px]
            font-bold
            uppercase
            tracking-[0.35em]
            text-rose-500
            sm:text-xs
          "
        >
          {giftOpened
            ? "Made especially for you"
            : "Before you go..."}
        </p>

        <h2
          className="
            mt-3
            font-serif
            text-3xl
            font-bold
            leading-tight
            text-[#76183d]
            sm:text-4xl
            md:text-5xl
          "
        >
          {giftOpened
            ? "A Few Surprises For You ❤️"
            : "One Last Surprise!"}
        </h2>

        <p
          className="
            mx-auto
            mt-3
            max-w-xl
            text-sm
            font-medium
            leading-6
            text-[#8b3155]
            sm:text-base
          "
        >
          {giftOpened
            ? "Sit back and enjoy — each little surprise will appear automatically."
            : "Something special is waiting inside. Tap the gift box to unwrap it."}
        </p>

      </motion.div>


      {/* =====================================================
          MAIN GIFT AREA
      ===================================================== */}

      <div
        className="
          relative
          mx-auto
          mt-5
          flex
          h-[500px]
          w-full
          max-w-[1000px]
          items-center
          justify-center

          sm:h-[560px]
          md:h-[600px]
        "
        style={{
          perspective: "1400px",
        }}
      >

        {/* ===================================================
            CLOSED GIFT BOX
        =================================================== */}

        <AnimatePresence>

          {!giftOpened && (

            <motion.button
              type="button"
              onClick={() => setGiftOpened(true)}

              initial={{
                opacity: 0,
                scale: 0.7,
              }}

              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -10, 0],
                rotateY: [0, -4, 0, 4, 0],
              }}

              exit={{
                opacity: 0,
                scale: 0.5,
                y: 150,
              }}

              transition={{
                y: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },

                rotateY: {
                  duration: 3,
                  repeat: Infinity,
                },

                opacity: {
                  duration: 0.5,
                },

                scale: {
                  duration: 0.5,
                },
              }}

              whileHover={{
                scale: 1.07,
              }}

              whileTap={{
                scale: 0.94,
              }}

              className="
                relative
                h-[210px]
                w-[240px]
                cursor-pointer

                sm:h-[240px]
                sm:w-[280px]
              "
            >

              {/* GLOW */}

              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="
                  absolute
                  left-1/2 top-1/2
                  h-[220px]
                  w-[220px]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-amber-200/60
                  blur-[60px]
                "
              />


              {/* LID */}

              <div
                className="
                  absolute
                  left-[-8px]
                  top-[20px]
                  z-20

                  h-[60px]
                  w-[256px]

                  rounded-xl

                  bg-gradient-to-b
                  from-pink-400
                  via-rose-500
                  to-rose-600

                  shadow-xl

                  sm:w-[296px]
                "
              >

                <div
                  className="
                    absolute
                    left-0 top-1/2
                    h-3 w-full
                    -translate-y-1/2
                    bg-amber-300
                  "
                />

                {/* BOW */}

                <div
                  className="
                    absolute
                    left-1/2
                    top-[-35px]
                    -translate-x-1/2
                  "
                >

                  <div className="relative h-14 w-24">

                    <div
                      className="
                        absolute
                        left-0 top-2
                        h-9 w-12
                        -rotate-[25deg]
                        rounded-[50%]
                        border-4
                        border-amber-300
                      "
                    />

                    <div
                      className="
                        absolute
                        right-0 top-2
                        h-9 w-12
                        rotate-[25deg]
                        rounded-[50%]
                        border-4
                        border-amber-300
                      "
                    />

                    <div
                      className="
                        absolute
                        left-1/2 top-4
                        h-7 w-7
                        -translate-x-1/2
                        rounded-full
                        bg-amber-300
                      "
                    />

                  </div>

                </div>

              </div>


              {/* BOX BODY */}

              <div
                className="
                  absolute
                  bottom-0 left-0

                  h-[160px]
                  w-full

                  overflow-hidden

                  rounded-b-[25px]
                  rounded-t-lg

                  bg-gradient-to-br
                  from-pink-500
                  via-rose-500
                  to-rose-700

                  shadow-[0_30px_50px_rgba(190,24,93,0.35)]
                "
              >

                {/* GOLD RIBBON */}

                <div
                  className="
                    absolute
                    left-1/2 top-0

                    h-full
                    w-10

                    -translate-x-1/2

                    bg-gradient-to-r
                    from-amber-300
                    via-yellow-200
                    to-amber-400
                  "
                />

                {/* SHINE */}

                <div
                  className="
                    absolute
                    left-5 top-3
                    h-[80%]
                    w-10
                    -rotate-12
                    bg-white/10
                    blur-md
                  "
                />

              </div>

            </motion.button>

          )}

        </AnimatePresence>


        {/* ===================================================
            AUTOMATIC LARGE HAMPER
        =================================================== */}

        <AnimatePresence mode="wait">

          {giftOpened && !hamperSequenceDone && (

            <motion.div
              key={`hamper-${hamperIndex}`}

              initial={{
                opacity: 0,
                x: 150,
                scale: 0.75,
                filter: "blur(12px)",
              }}

              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
                filter: "blur(0px)",
              }}

              exit={{
                opacity: 0,
                x: -150,
                scale: 0.85,
                filter: "blur(8px)",
              }}

              transition={{
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}

              className="
                absolute
                inset-0

                flex
                flex-col
                items-center
                justify-center
              "
            >

              {/* HAMPER GLOW */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.5,
                }}

                animate={{
                  opacity: 0.7,
                  scale: 1,
                }}

                className="
                  pointer-events-none
                  absolute

                  h-[300px]
                  w-[300px]

                  rounded-full

                  bg-gradient-to-br
                  from-amber-200/70
                  via-pink-200/70
                  to-rose-200/60

                  blur-[70px]

                  sm:h-[420px]
                  sm:w-[420px]
                "
              />


              {/* ===========================
                  LARGE IMAGE
              =========================== */}

              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}

                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}

                className="
                  relative
                  z-20

                  flex

                  h-[290px]
                  w-full

                  max-w-[600px]

                  items-center
                  justify-center

                  sm:h-[340px]
                  sm:max-w-[700px]

                  md:h-[370px]
                  md:max-w-[800px]
                "
              >

                <motion.img
                  src={hampers[hamperIndex].image}
                  alt={hampers[hamperIndex].title}

                  initial={{
                    scale: 0.75,
                  }}

                  animate={{
                    scale: [0.75, 1.07, 1],
                  }}

                  transition={{
                    duration: 1,
                    ease: "easeOut",
                  }}

                  className="
                    h-full
                    w-full

                    object-contain

                    drop-shadow-[0_30px_30px_rgba(88,28,58,0.30)]
                  "
                />

              </motion.div>


              {/* ===========================
                  TEXT
              =========================== */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 25,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay: 0.35,
                }}

                className="
                  relative
                  z-30

                  -mt-2

                  w-[95%]
                  max-w-[600px]

                  rounded-[24px]

                  border
                  border-white

                  bg-white/90

                  px-5
                  py-4

                  shadow-[0_15px_40px_rgba(136,19,55,0.15)]

                  backdrop-blur-xl

                  sm:px-8
                  sm:py-5
                "
              >

                <p
                  className="
                    text-[10px]
                    font-extrabold
                    uppercase
                    tracking-[0.3em]
                    text-rose-500
                    sm:text-xs
                  "
                >
                  Surprise {hamperIndex + 1} of {hampers.length}
                </p>

                <h3
                  className="
                    mt-2
                    font-serif
                    text-2xl
                    font-bold
                    leading-tight
                    text-[#76183d]

                    sm:text-3xl
                  "
                >
                  {hampers[hamperIndex].title}
                </h3>

                <p
                  className="
                    mt-2
                    text-sm
                    font-medium
                    leading-6
                    text-[#8c3b5b]

                    sm:text-base
                  "
                >
                  {hampers[hamperIndex].subtitle}
                </p>


                {/* DOTS */}

                <div
                  className="
                    mt-4
                    flex
                    items-center
                    justify-center
                    gap-2
                  "
                >

                  {hampers.map((_, index) => (

                    <motion.span
                      key={index}

                      animate={{
                        width:
                          index === hamperIndex
                            ? 34
                            : 9,
                      }}

                      className={`
                        h-[7px]
                        rounded-full

                        ${
                          index === hamperIndex
                            ? "bg-rose-600"
                            : "bg-rose-300"
                        }
                      `}
                    />

                  ))}

                </div>

              </motion.div>

            </motion.div>

          )}

        </AnimatePresence>


        {/* ===================================================
            FINISHED MESSAGE
        =================================================== */}

        <AnimatePresence>

          {giftOpened && hamperSequenceDone && (

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.8,
                y: 40,
              }}

              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}

              transition={{
                type: "spring",
                stiffness: 100,
              }}

              className="
                absolute
                inset-0

                flex
                items-center
                justify-center

                px-4
              "
            >

              <div
                className="
                  w-full
                  max-w-xl

                  rounded-[32px]

                  border
                  border-white

                  bg-white/90

                  px-6
                  py-10

                  shadow-[0_25px_70px_rgba(136,19,55,0.18)]

                  backdrop-blur-xl
                "
              >

                <motion.div
                  animate={{
                    scale: [1, 1.15, 1],
                  }}

                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                  }}

                  className="
                    mx-auto

                    flex
                    h-16
                    w-16

                    items-center
                    justify-center

                    rounded-full

                    bg-rose-100
                  "
                >

                  <Heart
                    size={30}
                    className="
                      fill-rose-500
                      text-rose-500
                    "
                  />

                </motion.div>

                <p
                  className="
                    mt-5

                    text-xs
                    font-bold
                    uppercase

                    tracking-[0.3em]

                    text-rose-500
                  "
                >
                  Just for you
                </p>

                <h3
                  className="
                    mt-3

                    font-serif

                    text-3xl
                    font-bold

                    text-[#76183d]

                    sm:text-4xl
                  "
                >
                  Hope You Loved Your Surprises ❤️
                </h3>

                <p
                  className="
                    mx-auto
                    mt-3

                    max-w-md

                    text-sm
                    font-medium
                    leading-7

                    text-[#8c3b5b]

                    sm:text-base
                  "
                >
                  A little sweetness, a little happiness,
                  and lots of love — especially for you.
                </p>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

      </div>


      {/* =====================================================
          BOTTOM BUTTON
      ===================================================== */}

      <div className="mt-3">

        {!giftOpened ? (

          <motion.button
            onClick={() => setGiftOpened(true)}

            whileHover={{
              scale: 1.05,
            }}

            whileTap={{
              scale: 0.95,
            }}

            className="
              inline-flex
              items-center
              gap-2

              rounded-full

              bg-gradient-to-r
              from-pink-600
              to-rose-600

              px-8
              py-3.5

              font-bold
              text-white

              shadow-[0_15px_35px_rgba(225,29,72,0.3)]
            "
          >

            <Gift size={18} />

            Open My Gift

            <Sparkles size={17} />

          </motion.button>

        ) : !hamperSequenceDone ? (

          <motion.p
            initial={{
              opacity: 0,
            }}

            animate={{
              opacity: 1,
            }}

            className="
              text-sm
              font-semibold
              text-[#8b3155]
            "
          >
            Your surprises are opening automatically ✨
          </motion.p>

        ) : (

          <motion.button
            initial={{
              opacity: 0,
              y: 15,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            onClick={() => setStage("final")}

            whileHover={{
              scale: 1.05,
              y: -3,
            }}

            whileTap={{
              scale: 0.96,
            }}

            className="
              inline-flex
              items-center
              gap-2

              rounded-full

              bg-gradient-to-r
              from-pink-600
              via-rose-600
              to-pink-600

              px-9
              py-4

              font-bold
              text-white

              shadow-[0_15px_35px_rgba(225,29,72,0.3)]
            "
          >

            Open Final Wish

            <ArrowRight size={18} />

          </motion.button>

        )}

      </div>

    </div>

  </motion.section>
)}

      <AnimatePresence mode="wait">

        {/* =====================================================
            STAGE 1
            MAIN RAKHI
        ====================================================== */}

        {stage === "rakhi" && (
          <motion.section
            key="rakhi"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.08,
            }}
            transition={{ duration: 0.7 }}
            className="
            relative z-10
            flex min-h-screen
            items-center justify-center
            px-4
            pb-10 pt-24
            sm:px-6
            "
          >

            <div
              className="
              mx-auto
              w-full
              max-w-6xl
              text-center
              "
            >

              {/* SMALL TITLE */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: -15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.2,
                }}
                className="
                mb-3
                flex items-center
                justify-center
                gap-3
                "
              >

                <span
                  className="
                  hidden h-px w-10
                  bg-rose-300
                  sm:block
                  "
                />

                <p
                  className="
                  text-[10px]
                  font-bold uppercase
                  tracking-[0.28em]
                  text-rose-500
                  sm:text-xs
                  sm:tracking-[0.4em]
                  "
                >
                  A special surprise for you
                </p>

                <span
                  className="
                  hidden h-px w-10
                  bg-rose-300
                  sm:block
                  "
                />

              </motion.div>

              {/* TITLE */}

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.8,
                }}
                className="
                mx-auto
                max-w-5xl
                font-serif
                text-4xl
                font-bold
                leading-[1.05]
                text-rose-700
                sm:text-6xl
                md:text-7xl
                lg:text-8xl
                "
              >
                Happy

                <span
                  className="
                  block
                  bg-gradient-to-r
                  from-rose-700
                  via-pink-500
                  to-rose-700
                  bg-clip-text
                  text-transparent
                  "
                >
                  Raksha Bandhan
                </span>

              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  delay: 0.6,
                }}
                className="
                mx-auto
                mt-4
                max-w-xl
                text-sm
                text-rose-500
                sm:text-base
                md:text-lg
                "
              >
                A beautiful thread. A thousand memories.
                A bond that lasts forever.
              </motion.p>

              {/* =================================================
                  RAKHI IMAGE
              ================================================= */}

              <div
                className="
                relative
                mx-auto
                mt-7
                flex
                min-h-[230px]
                w-full
                max-w-5xl
                items-center
                justify-center
                sm:min-h-[300px]
                md:mt-10
                "
              >

                {/* GLOW */}

                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.35, 0.75, 0.35],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                  }}
                  className="
                  absolute
                  h-44 w-44
                  rounded-full
                  bg-rose-300/50
                  blur-3xl
                  sm:h-64 sm:w-64
                  "
                />

                {/* LEFT THREAD */}

                <div
                  className="
                  absolute
                  left-0 right-1/2
                  h-[4px]
                  bg-gradient-to-r
                  from-transparent
                  via-pink-500
                  to-rose-600
                  sm:h-[6px]
                  "
                />

                {/* RIGHT THREAD */}

                <div
                  className="
                  absolute
                  left-1/2 right-0
                  h-[4px]
                  bg-gradient-to-l
                  from-transparent
                  via-pink-500
                  to-rose-600
                  sm:h-[6px]
                  "
                />

                {/* IMAGE BUTTON */}

                <motion.button
                  onClick={() => setStage("opening")}
                  whileHover={{
                    scale: 1.07,
                  }}
                  whileTap={{
                    scale: 0.94,
                  }}
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    y: {
                      duration: 2.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className="
                  group
                  relative z-20
                  "
                >

                  <motion.div
                    animate={{
                      rotate: [0, 2, 0, -2, 0],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                    }}
                    className="
                    relative
                    flex
                    h-44 w-44
                    items-center
                    justify-center
                    sm:h-60 sm:w-60
                    md:h-72 md:w-72
                    "
                  >

                    <img
  src="/images/rakhi-1.png"
  alt="Beautiful Rakhi"
  className="
  relative
  flex
  h-40 w-[360px]
  max-w-[95vw]
  items-center
  justify-center

  sm:h-52 sm:w-[600px]
  md:h-60 md:w-[800px]
  lg:h-64 lg:w-[1000px]
  xl:h-72 xl:w-[1150px]
"
/>

                    {/* SPARKLES */}

                    <motion.div
                      animate={{
                        scale: [0.8, 1.3, 0.8],
                        rotate: [0, 20, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="
                      absolute
                      -right-4 top-5
                      text-amber-400
                      "
                    >
                      <Sparkles size={30} />
                    </motion.div>

                    <motion.div
                      animate={{
                        scale: [1.2, 0.8, 1.2],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="
                      absolute
                      -left-4 bottom-8
                      text-pink-500
                      "
                    >
                      <Sparkles size={25} />
                    </motion.div>

                  </motion.div>

                </motion.button>

              </div>

              {/* TAP BUTTON */}

              <motion.button
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.8,
                }}
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                onClick={() => setStage("opening")}
                className="
                mx-auto
                mt-3
                flex items-center
                gap-2
                rounded-full
                bg-gradient-to-r
                from-pink-600
                to-rose-600
                px-7 py-3.5
                text-sm font-bold
                text-white
                shadow-[0_10px_30px_rgba(225,29,72,0.3)]
                transition
                sm:px-9
                sm:text-base
                "
              >
                <Heart
                  size={17}
                  className="fill-white"
                />

                Tap the Rakhi

              </motion.button>

              <p
                className="
                mt-3
                text-xs
                font-medium
                text-rose-400
                "
              >
                Click to open your surprise
              </p>

              <motion.div
                animate={{
                  y: [0, 6, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
                className="
                mt-5
                flex justify-center
                text-rose-400
                "
              >
                <ChevronDown />
              </motion.div>

            </div>

          </motion.section>
        )}

        {/* =====================================================
            STAGE 2
            RAKHI OPENING
        ====================================================== */}

        {stage === "opening" && (
          <motion.section
            key="opening"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
            relative z-10
            flex min-h-screen
            items-center justify-center
            px-4 py-24
            "
          >

            <div
              className="
              relative
              mx-auto
              w-full
              max-w-4xl
              text-center
              "
            >

              {/* OPENING RAKHI */}

              <motion.div
  initial={{
    scale: 0.3,
    rotate: -180,
    opacity: 0,
  }}
  animate={{
    scale: [0.3, 1.12, 1],
    rotate: [-180, 8, 0],
    opacity: 1,
  }}
  transition={{
    duration: 1.6,
  }}
  className="
    relative
    mx-auto
    h-[220px] w-[220px]
    sm:h-[260px] sm:w-[260px]
    md:h-[300px] md:w-[300px]
    lg:h-[340px] lg:w-[340px]
  "
>
  <img
    src="/images/rakhi-2.png"
    alt="Rakhi"
    className="
      h-full w-full
      object-contain
      drop-shadow-[0_0_50px_rgba(244,63,94,0.6)]
    "
  />
</motion.div>

              {/* EXPLODING SPARKLES */}

              {Array.from({
                length: 14,
              }).map((_, i) => (

                <motion.div
                  key={i}
                  initial={{
                    x: 0,
                    y: 0,
                    opacity: 1,
                    scale: 0,
                  }}
                  animate={{
                    x:
                      Math.cos(
                        (i / 14) * Math.PI * 2
                      ) * 220,

                    y:
                      Math.sin(
                        (i / 14) * Math.PI * 2
                      ) * 220,

                    opacity: 0,

                    scale: 1.4,
                  }}
                  transition={{
                    duration: 2,
                    delay: 0.3,
                  }}
                  className="
                  absolute
                  left-1/2
                  top-1/3
                  "
                >
                  <Sparkles className="text-amber-400" />
                </motion.div>

              ))}

              {/* MESSAGE */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 1.4,
                }}
              >

                <p
                  className="
                  mt-8
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.35em]
                  text-rose-400
                  "
                >
                  There's something inside
                </p>

                <h2
                  className="
                  mt-3
                  font-serif
                  text-4xl
                  font-bold
                  text-rose-700
                  sm:text-6xl
                  "
                >
                  A Message For You ❤️
                </h2>

                <button
                  onClick={() =>
                    setStage("message")
                  }
                  className="
                  mt-8
                  rounded-full
                  bg-gradient-to-r
                  from-pink-600
                  to-rose-600
                  px-8 py-3.5
                  font-semibold
                  text-white
                  shadow-lg
                  transition
                  hover:-translate-y-1
                  "
                >
                  Open My Message
                </button>

              </motion.div>

            </div>

          </motion.section>
        )}

        {/* =====================================================
            STAGE 3
            LETTER
        ====================================================== */}

        {stage === "message" && (
          <motion.section
            key="message"
            initial={{
              opacity: 0,
              y: 50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -30,
            }}
            className="
            relative z-10
            flex min-h-screen
            items-center justify-center
            px-4 py-24
            sm:px-6
            "
          >

            <div
              className="
              w-full
              max-w-3xl
              "
            >

              <div
                className="
                relative
                overflow-hidden
                rounded-[30px]
                border border-white
                bg-white/75
                p-6
                shadow-[0_25px_80px_rgba(190,24,93,0.16)]
                backdrop-blur-xl
                sm:p-10
                md:p-14
                "
              >

                {/* DECORATION */}

                <div
                  className="
                  absolute
                  -right-10 -top-10
                  text-[130px]
                  opacity-[0.06]
                  "
                >
                  🌸
                </div>

                {/* ICON */}

                <div
                  className="
                  mb-6
                  flex justify-center
                  "
                >

                  <div
                    className="
                    flex
                    h-14 w-14
                    items-center justify-center
                    rounded-full
                    bg-rose-100
                    "
                  >
                    <Heart
                      className="
                      fill-rose-500
                      text-rose-500
                      "
                      size={26}
                    />
                  </div>

                </div>

                <div className="text-center">

                  <p
                    className="
                    text-xs
                    font-bold uppercase
                    tracking-[0.35em]
                    text-rose-400
                    "
                  >
                    Especially for you
                  </p>

                  <h2
                    className="
                    mt-4
                    font-serif
                    text-4xl
                    font-bold
                    text-rose-700
                    sm:text-5xl
                    "
                  >
                    Dear Sister,
                  </h2>

                </div>

                {/* DIVIDER */}

                <div
                  className="
                  mx-auto
                  my-7
                  flex max-w-xs
                  items-center gap-3
                  "
                >

                  <div
                    className="
                    h-px flex-1
                    bg-rose-200
                    "
                  />

                  <Heart
                    size={14}
                    className="
                    fill-rose-400
                    text-rose-400
                    "
                  />

                  <div
                    className="
                    h-px flex-1
                    bg-rose-200
                    "
                  />

                </div>

                {/* LETTER */}

                <p
                  className="
                  mx-auto
                  max-w-xl
                  text-center
                  text-base
                  leading-8
                  text-rose-950/75
                  sm:text-lg
                  sm:leading-9
                  "
                >
                  You are not just my sister,
                  but one of the most beautiful
                  blessings in my life.
                </p>

                <p
                  className="
                  mx-auto
                  mt-5
                  max-w-xl
                  text-center
                  text-base
                  leading-8
                  text-rose-950/75
                  sm:text-lg
                  "
                >
                  May this Raksha Bandhan bring
                  endless happiness, success,
                  peace and love into your life.
                  No matter how much time passes,
                  our bond will always remain
                  special.
                </p>

                <h3
                  className="
                  mt-8
                  text-center
                  font-serif
                  text-2xl
                  font-bold
                  italic
                  text-rose-600
                  sm:text-3xl
                  "
                >
                  Happy Raksha Bandhan! ❤️
                </h3>

                {/* NEXT */}

                <div
                  className="
                  mt-9
                  flex justify-center
                  "
                >

                  <button
                    onClick={() =>
                      setStage("quotes")
                    }
                    className="
                    flex
                    items-center gap-2
                    rounded-full
                    bg-gradient-to-r
                    from-pink-600
                    to-rose-600
                    px-7 py-3.5
                    font-bold
                    text-white
                    shadow-lg
                    transition
                    hover:-translate-y-1
                    "
                  >
                    Beautiful Wishes

                    <ArrowRight size={18} />
                  </button>

                </div>

              </div>

            </div>

          </motion.section>
        )}

        {/* =====================================================
            STAGE 4
            RAKHI QUOTES
        ====================================================== */}

        {stage === "quotes" && (
          <motion.section
            key="quotes"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
            relative z-10
            flex min-h-screen
            items-center justify-center
            px-4 py-24
            sm:px-6
            "
          >

            <div
              className="
              mx-auto
              w-full
              max-w-6xl
              "
            >

              {/* HEADING */}

              <div
                className="
                mb-8
                text-center
                sm:mb-10
                "
              >

                <p
                  className="
                  text-xs
                  font-bold uppercase
                  tracking-[0.35em]
                  text-rose-400
                  "
                >
                  Words from the heart
                </p>

                <h2
                  className="
                  mt-3
                  font-serif
                  text-4xl
                  font-bold
                  text-rose-700
                  sm:text-5xl
                  md:text-6xl
                  "
                >
                  Rakhi Wishes For You
                </h2>

                <p
                  className="
                  mx-auto
                  mt-3
                  max-w-xl
                  text-sm
                  text-rose-500
                  sm:text-base
                  "
                >
                  Some feelings are difficult to
                  explain, but these words come
                  straight from the heart.
                </p>

              </div>

              {/* QUOTE CARD */}

              <div
                className="
                mx-auto
                max-w-4xl
                "
              >

                <div className="relative">

                  <AnimatePresence mode="wait">

                    <motion.div
                      key={quoteIndex}
                      initial={{
                        opacity: 0,
                        x: 80,
                        rotate: 2,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        rotate: 0,
                      }}
                      exit={{
                        opacity: 0,
                        x: -80,
                        rotate: -2,
                      }}
                      transition={{
                        duration: 0.5,
                      }}
                      className="
                      relative
                      overflow-hidden
                      rounded-[30px]
                      border-[7px]
                      border-white
                      bg-white
                      shadow-[0_25px_70px_rgba(190,24,93,0.2)]
                      "
                    >

                      {/* IMAGE */}

                      <div
                        className="
                        relative
                        min-h-[450px]
                        sm:min-h-[500px]
                        md:min-h-[540px]
                        "
                      >

                        <img
                          src={
                            quotes[quoteIndex]
                              .image
                          }
                          alt="Raksha Bandhan"
                          className="
                          absolute inset-0
                          h-full w-full
                          object-cover
                          "
                        />

                        {/* IMAGE OVERLAY */}

                        <div
                          className="
                          absolute inset-0
                          bg-gradient-to-t
                          from-rose-950/85
                          via-rose-900/25
                          to-black/5
                          "
                        />

                        {/* QUOTE */}

                        <div
                          className="
                          absolute
                          inset-x-0 bottom-0
                          p-6
                          text-center
                          text-white
                          sm:p-10
                          md:p-12
                          "
                        >

                          <Heart
                            size={28}
                            className="
                            mx-auto mb-5
                            fill-pink-300
                            text-pink-300
                            "
                          />

                          <motion.blockquote
                            initial={{
                              opacity: 0,
                              y: 20,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            transition={{
                              delay: 0.2,
                            }}
                            className="
                            mx-auto
                            max-w-2xl
                            font-serif
                            text-2xl
                            font-semibold
                            leading-relaxed
                            sm:text-3xl
                            md:text-4xl
                            "
                          >
                            “
                            {
                              quotes[
                                quoteIndex
                              ].quote
                            }
                            ”
                          </motion.blockquote>

                          <p
                            className="
                            mt-5
                            text-sm
                            text-pink-100/90
                            sm:text-base
                            "
                          >
                            {
                              quotes[
                                quoteIndex
                              ].subtitle
                            }
                          </p>

                        </div>

                      </div>

                    </motion.div>

                  </AnimatePresence>

                  {/* PREVIOUS */}

                  <button
                    onClick={previousQuote}
                    className="
                    absolute
                    left-2 top-1/2
                    z-20
                    flex
                    h-11 w-11
                    -translate-y-1/2
                    items-center justify-center
                    rounded-full
                    bg-white
                    text-rose-600
                    shadow-xl
                    transition
                    hover:scale-110
                    sm:-left-6
                    sm:h-12 sm:w-12
                    "
                  >
                    <ArrowLeft />
                  </button>

                  {/* NEXT */}

                  <button
                    onClick={nextQuote}
                    className="
                    absolute
                    right-2 top-1/2
                    z-20
                    flex
                    h-11 w-11
                    -translate-y-1/2
                    items-center justify-center
                    rounded-full
                    bg-white
                    text-rose-600
                    shadow-xl
                    transition
                    hover:scale-110
                    sm:-right-6
                    sm:h-12 sm:w-12
                    "
                  >
                    <ArrowRight />
                  </button>

                </div>

                {/* DOTS */}

                <div
                  className="
                  mt-6
                  flex justify-center
                  gap-2
                  "
                >

                  {quotes.map((_, index) => (

                    <button
                      key={index}
                      onClick={() =>
                        setQuoteIndex(index)
                      }
                      className={`
                      h-2.5
                      rounded-full
                      transition-all
                      ${
                        quoteIndex === index
                          ? "w-8 bg-rose-600"
                          : "w-2.5 bg-rose-200"
                      }
                      `}
                    />

                  ))}

                </div>

                {/* GIFT BUTTON */}

                <div
                  className="
                  mt-8
                  flex justify-center
                  "
                >

                  <button
                    onClick={() => {
  setGiftOpened(false);
  setHamperIndex(0);
  setHamperSequenceDone(false);
  setStage("gift");
}}
                    className="
                    flex
                    items-center gap-2
                    rounded-full
                    bg-rose-600
                    px-7 py-3.5
                    font-bold
                    text-white
                    shadow-lg
                    transition
                    hover:-translate-y-1
                    "
                  >
                    One Last Surprise

                    <Gift size={18} />
                  </button>

                </div>

              </div>

            </div>

          </motion.section>
        )}

        {/* =====================================================
            STAGE 5
            GIFT
        ====================================================== */}


        {/* =====================================================
            STAGE 6
            FINAL SCREEN
        ====================================================== */}

        {stage === "final" && (
          <motion.section
            key="final"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            className="
            relative z-10
            flex min-h-screen
            items-center justify-center
            px-4 py-24
            sm:px-6
            "
          >

            <div
              className="
              w-full
              max-w-4xl
              text-center
              "
            >

              {/* HEART */}

              <motion.div
                initial={{
                  scale: 0,
                }}
                animate={{
                  scale: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  delay: 0.2,
                }}
                className="
                mx-auto
                flex
                h-20 w-20
                items-center justify-center
                rounded-full
                bg-white
                shadow-xl
                "
              >

                <Heart
                  size={38}
                  className="
                  fill-rose-500
                  text-rose-500
                  "
                />

              </motion.div>

              {/* TITLE */}

              <motion.h2
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.4,
                }}
                className="
                mt-7
                font-serif
                text-5xl
                font-bold
                leading-tight
                text-rose-700
                sm:text-6xl
                md:text-7xl
                "
              >
                Happy

                <span className="block">
                  Raksha Bandhan ❤️
                </span>

              </motion.h2>

              {/* FINAL MESSAGE */}

              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: 0.7,
                }}
                className="
                mx-auto
                mt-8
                max-w-2xl
                rounded-[30px]
                border border-white
                bg-white/60
                p-6
                shadow-xl
                backdrop-blur-md
                sm:p-9
                "
              >

                <p
                  className="
                  text-base
                  leading-8
                  text-rose-950/75
                  sm:text-lg
                  "
                >
                  May this Raksha Bandhan bring
                  you countless reasons to smile,
                  beautiful opportunities,
                  happiness in every moment and
                  success in everything you do.
                </p>

                <p
                  className="
                  mt-5
                  font-serif
                  text-2xl
                  font-bold
                  italic
                  text-rose-600
                  sm:text-3xl
                  "
                >
                  Stay Happy. Stay Blessed.
                  Always. ❤️
                </p>

              </motion.div>

              {/* =====================================================
    DEVELOPER SIGNATURE
===================================================== */}

<motion.div
  initial={{
    opacity: 0,
    y: 30,
    scale: 0.9,
  }}
  animate={{
    opacity: 1,
    y: 0,
    scale: 1,
  }}
  transition={{
    delay: 1,
    duration: 0.8,
    ease: "easeOut",
  }}
  className="
    mt-8
    text-center
  "
>
  <p
    className="
      text-[10px]
      font-bold
      uppercase
      tracking-[0.4em]
      text-rose-400
      sm:text-xs
    "
  >
    Made with love by
  </p>

  <motion.h3
    animate={{
      scale: [1, 1.03, 1],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      mt-2
      font-serif
      text-4xl
      font-bold
      italic

      bg-gradient-to-r
      from-rose-700
      via-pink-500
      to-rose-700

      bg-clip-text
      text-transparent

      sm:text-5xl
      md:text-6xl
    "
  >
    Ishan Developer
  </motion.h3>

  <motion.div
    initial={{
      width: 0,
    }}
    animate={{
      width: 150,
    }}
    transition={{
      delay: 1.5,
      duration: 0.8,
    }}
    className="
      mx-auto
      mt-3
      h-[2px]
      rounded-full
      bg-gradient-to-r
      from-transparent
      via-rose-400
      to-transparent
    "
  />
</motion.div>

              {/* BUTTONS */}

              <div
                className="
                mt-9
                flex flex-col
                items-center
                justify-center
                gap-3
                sm:flex-row
                "
              >

                {/* PLAY AGAIN */}

                <button
                  onClick={restart}
                  className="
                  flex
                  w-full
                  items-center justify-center
                  gap-2
                  rounded-full
                  bg-rose-600
                  px-7 py-3.5
                  font-bold
                  text-white
                  shadow-lg
                  transition
                  hover:-translate-y-1
                  sm:w-auto
                  "
                >
                  <RotateCcw size={18} />

                  Play Again
                </button>

                {/* SHARE */}

                <button
                  onClick={shareWebsite}
                  className="
                  flex
                  w-full
                  items-center justify-center
                  gap-2
                  rounded-full
                  border border-rose-200
                  bg-white
                  px-7 py-3.5
                  font-bold
                  text-rose-600
                  shadow-lg
                  transition
                  hover:-translate-y-1
                  sm:w-auto
                  "
                >
                  <Share2 size={18} />

                  Share
                </button>

              </div>

              <p
                className="
                mt-8
                text-xs
                font-medium
                text-rose-400
                "
              >
                Made with ♥ for a very special
                sister
              </p>

            </div>

          </motion.section>
        )}

      </AnimatePresence>

      {/* =====================================================
          DESKTOP BOTTOM BAR
      ====================================================== */}

      <div
        className="
        pointer-events-none
        fixed bottom-0 left-0
        z-40
        hidden w-full
        border-t border-white/40
        bg-white/20
        px-8 py-3
        backdrop-blur-md
        md:block
        "
      >

        <div
          className="
          mx-auto
          flex max-w-7xl
          items-center
          justify-between
          text-xs
          font-semibold
          text-rose-500
          "
        >
          <span>
            ♥ Forever Siblings
          </span>

          <span className="flex items-center gap-1">
  Made with
  <Heart
    size={13}
    className="fill-rose-500 text-rose-500"
  />
  by
  <strong className="ml-1 text-rose-700">
    Ishan Developer
  </strong>
</span>

          <span>
            Love You ♥
          </span>
        </div>

      </div>

    </main>
  );
}

export default App;