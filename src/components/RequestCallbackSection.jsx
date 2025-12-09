import React from "react";
import styled from "styled-components";

const Section = styled.section`
  background-color: #fff5f0;
  text-align: center;
  padding: 5rem 2rem 0;
  font-family: "Poppins", sans-serif;
`;

const Illustration = styled.img`
  width: 120px;
  margin-bottom: 2rem;

  @media (max-width: 600px) {
    width: 90px;
  }
`;

const Heading = styled.h2`
  font-size: 1.6rem;
  color: #111;
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: 3rem;

  @media (max-width: 600px) {
    font-size: 1.3rem;
  }
`;

const Button = styled.button`
  background-color: #f96939;
  color: #fff;
  border: none;
  width: 100%;
  padding: 1.2rem;
  font-weight: 600;
  font-size: 1rem;
  border-radius: 8px 8px 0 0;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: #ff4f00;
  }
`;

// ---------- Component ----------
const RequestCallbackSection = () => {
  return (
    <Section>
      <Illustration
        src="https://cdn-icons-png.flaticon.com/512/5977/5977585.png"
        alt="Call illustration"
      />
      <Heading>
        Have questions? <br />
        Request a call from our counselors.
      </Heading>
      <Button>Request callback</Button>
    </Section>
  );
};

export default RequestCallbackSection;
