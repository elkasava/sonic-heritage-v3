export const easeHeroLong = [0.16, 1, 0.3, 1];
export const easeUIShort = [0.4, 0, 0.2, 1];

export const heroTitle = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.3 } }
};

export const heroLetter = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: easeHeroLong } }
};

export const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (i) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, delay: i * 0.06, ease: easeUIShort }
  }),
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.2 } },
  hover: { y: -6, transition: { duration: 0.25, ease: easeUIShort } }
};

export const modalOverlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } }
};

export const modalContent = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: easeHeroLong } },
  exit: { opacity: 0, y: 20, scale: 0.97, transition: { duration: 0.25 } }
};

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeHeroLong } }
};
