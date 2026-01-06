import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: ${props => props.theme.body};
  padding: 2rem;
  text-align: center;
  border-top: 1px solid ${props => props.theme.secondary};
`;

const FooterText = styled.p`
  color: ${props => props.theme.secondary};
  margin: 0;
`;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <FooterContainer>
      <FooterText>&copy; {currentYear} Makalo. All rights reserved.</FooterText>
    </FooterContainer>
  );
};

export default Footer;