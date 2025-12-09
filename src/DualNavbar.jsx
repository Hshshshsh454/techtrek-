import React, { useState, useEffect } from "react";
import styled from "styled-components";
import TopNavbar from "./components/TopNavbar";
import FloatingNavbar from "./components/FloatingNavbar";

const PageContainer = styled.div`
  font-family: "Poppins", sans-serif;
  background-color: #f8f7fc;
  min-height: 200vh; /* to allow scroll */
   margin: 0;
  padding: 0;
`;

const DualNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <PageContainer>
      <TopNavbar />
      <FloatingNavbar isScrolled={isScrolled} />
    </PageContainer>
  );
};

export default DualNavbar;
