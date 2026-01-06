import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const AboutContainer = styled.section`
  padding: 5rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const AboutContent = styled(motion.div)`
  h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: ${props => props.theme.primary};
  }

  p {
    font-size: 1.1rem;
    line-height: 1.6;
    margin-bottom: 2rem;
  }
`;

const Stats = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Stat = styled.div`
  text-align: center;

  h3 {
    font-size: 2rem;
    color: ${props => props.theme.primary};
  }

  span {
    color: ${props => props.theme.secondary};
  }
`;

const AboutImage = styled(motion.div)`
  img {
    width: 100%;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  }
`;

const About = () => {
  return (
    <AboutContainer>
      <AboutGrid>
        <AboutContent
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>About Me</h2>
          <p>
            I am a dedicated web developer with a passion for creating innovative solutions.
            With expertise in HTML, CSS, JavaScript, and various frameworks, I bring ideas to life through code.
          </p>
          <Stats>
            <Stat>
              <h3>2+</h3>
              <span>Years Experience</span>
            </Stat>
            <Stat>
              <h3>10+</h3>
              <span>Projects Completed</span>
            </Stat>
            <Stat>
              <h3>5+</h3>
              <span>Happy Clients</span>
            </Stat>
          </Stats>
        </AboutContent>
        <AboutImage
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img src="/path/to/image.jpg" alt="Makalo" />
        </AboutImage>
      </AboutGrid>
    </AboutContainer>
  );
};

export default About;