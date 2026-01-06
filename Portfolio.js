import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const PortfolioContainer = styled.section`
  padding: 5rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: ${props => props.theme.primary};
`;

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const PortfolioItem = styled(motion.div)`
  background: ${props => props.theme.body};
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  }
`;

const PortfolioImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const PortfolioContent = styled.div`
  padding: 1rem;
`;

const PortfolioTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
`;

const PortfolioDescription = styled.p`
  color: ${props => props.theme.secondary};
  margin-bottom: 1rem;
`;

const PortfolioLink = styled.a`
  color: ${props => props.theme.primary};
  text-decoration: none;
  font-weight: bold;

  &:hover {
    text-decoration: underline;
  }
`;

const Portfolio = () => {
  const projects = [
    {
      title: 'Project 1',
      description: 'A web application built with React.',
      image: '/path/to/project1.jpg',
      link: '#'
    },
    {
      title: 'Project 2',
      description: 'An e-commerce site using Node.js.',
      image: '/path/to/project2.jpg',
      link: '#'
    }
  ];

  return (
    <PortfolioContainer>
      <Title>My Portfolio</Title>
      <PortfolioGrid>
        {projects.map((project, index) => (
          <PortfolioItem
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <PortfolioImage src={project.image} alt={project.title} />
            <PortfolioContent>
              <PortfolioTitle>{project.title}</PortfolioTitle>
              <PortfolioDescription>{project.description}</PortfolioDescription>
              <PortfolioLink href={project.link}>View Project</PortfolioLink>
            </PortfolioContent>
          </PortfolioItem>
        ))}
      </PortfolioGrid>
    </PortfolioContainer>
  );
};

export default Portfolio;