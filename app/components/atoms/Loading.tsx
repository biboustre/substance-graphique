'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const Loading: React.FC = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50">
      <motion.div
        className="text-white text-2xl"
        animate={{ scale: [1, 1.5, 1] }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: 'loop' }}
      >
        <Image src="/images/contact S.webp" alt="Logo" width={100} height={100} />
      </motion.div>
    </div>
  );
};

export default Loading;