import React from "react";
import styled from "styled-components";
import logo from "../assets/TechTrek-Logo.jpg";

const TopNavbarWrapper = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 70px;
  background-color: #fff;
  border-bottom: 1px solid #eee;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 3rem;
  z-index: 1000;
  transition: all 0.3s ease-in-out;

  @media (max-width: 768px) {
    padding: 0 1.5rem;
    height: 60px;
  }

  @media (max-width: 480px) {
    padding: 0 1rem;
    height: 56px;
  }

  img {
    height: 32px;

    @media (max-width: 480px) {
      height: 28px;
    }
  }

  button {
    background-color: #ff6b35;
    color: white;
    border: none;
    padding: 0.6rem 1.4rem;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.95rem;
    transition: background 0.3s;

    &:hover {
      background-color: #ff4f00;
    }

    @media (max-width: 768px) {
      padding: 0.5rem 1rem;
      font-size: 0.85rem;
    }

    @media (max-width: 480px) {
      padding: 0.4rem 0.8rem;
      font-size: 0.8rem;
    }
  }
`;

const TopNavbar = () => {
  return (
    <TopNavbarWrapper>
      <img src={logo} alt="TechTrek Logo" />
      <button>Request callback</button>
    </TopNavbarWrapper>
  );
};

export default TopNavbar;
