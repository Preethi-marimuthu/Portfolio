import React from 'react';
import { motion } from 'framer-motion';
// No need to import CSS here - already imported in App.jsx

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            Hi, I'm <span className="highlight">Jane Doe</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="hero-subtitle">
            Full Stack Developer & UI/UX Enthusiast
          </motion.p>
          <motion.p variants={itemVariants} className="hero-description">
            I create beautiful, functional web applications with modern technologies 
            and attention to detail. Let's build something amazing together!
          </motion.p>
          <motion.div variants={itemVariants} className="hero-buttons">
            <motion.a
              href="#projects"
              className="btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn-outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="floating-card">
            <div className="card-content">
              <div className="code-symbol">{`</>`}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;