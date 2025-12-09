import React, { useState } from "react";
import styled from "styled-components";

const Section = styled.section`
  padding: 5rem 2rem;
  background: #0e0e0e;
  color: #fff;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2.2rem;
  font-weight: 700;
  margin-bottom: 3rem;
`;

const Tabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const Tab = styled.button`
  background: ${({ active }) => (active ? "#fff" : "#1a1a1a")};
  color: ${({ active }) => (active ? "#000" : "#ccc")};
  border: none;
  border-radius: 999px;
  padding: 0.6rem 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s ease;
  &:hover {
    background: ${({ active }) => (active ? "#fff" : "#222")};
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  justify-items: center;
  margin-bottom: 3rem;
`;

const Card = styled.div`
  background: #1a1a1a;
  border-radius: 20px;
  padding: 2.5rem 1.5rem 2rem;
  position: relative;
  text-align: left;
  width: 100%;
  max-width: 400px;
  color: #ddd;
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-5px);
    background: #202020;
  }
`;

const Avatar = styled.img`
  width: 75px;
  height: 75px;
  border-radius: 50%;
  border: 3px solid #fff;
  object-fit: cover;
  position: absolute;
  top: -35px;
  left: 50%;
  transform: translateX(-50%);
`;

const Name = styled.h3`
  text-align: center;
  color: #eee;
  margin-top: 50px;
  font-size: 1.1rem;
  font-weight: 600;
`;

const Role = styled.p`
  text-align: center;
  color: #999;
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const Quote = styled.p`
  font-size: 0.95rem;
  color: #ccc;
  line-height: 1.7;
  margin-bottom: 1.5rem;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: #999;
`;

const CompanyLogo = styled.img`
  width: 80px;
  height: 40px;
  object-fit: contain;
`;

const ButtonsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const Button = styled.button`
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  padding: 0.9rem 1.8rem;
  cursor: pointer;
  transition: 0.3s ease;
  ${({ primary }) =>
    primary
      ? `
    background: #ff5722;
    border: none;
    color: #fff;
    &:hover { background: #e14a17; }
  `
      : `
    background: transparent;
    border: 2px solid #fff;
    color: #fff;
    &:hover { background: #fff; color: #000; }
  `}
`;

// =============================================================

const testimonialsData = {
  "Non-tech to tech": [
    {
      name: "Samir Sayyed",
      role: "Product Engineer",
      avatar: "https://files.codingninjas.in/samir-sayyed-1-9998.jpg",
      quote:
        "As I wanted to switch my career from Mechanical to IT, I joined the bootcamp. My goal was to learn full stack development and get placed in a good company with a good package.",
      companyLogo:
        "https://upload.wikimedia.org/wikipedia/en/8/85/Phenom_People_logo.png",
    },
    {
      name: "Manikanta Sura",
      role: "Application Management Analyst",
      avatar: "https://files.codingninjas.in/manikanta-sura-10000.jpg",
      quote:
        "I was inspired by the first session which boosted my confidence. My goal was to have good technical knowledge to transform my career. It was overall a very good support and helped me gain a new job.",
      companyLogo: "https://upload.wikimedia.org/wikipedia/en/f/f5/Axa_logo.svg",
    },
    {
      name: "Rashid Khan",
      role: "Senior Software Engineer",
      avatar: "https://files.codingninjas.in/rashid-khan-10002.jpg",
      quote:
        "Before joining the program, I was trying to learn on my own but hit dead ends. Coding Ninjas helped me identify exactly what I needed to learn to build strong skills and kickstart my career.",
      companyLogo:
        "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
    },
  ],
  "Service to product": [
    {
      name: "Shubham Sharma",
      role: "Software Engineer",
      avatar: "https://files.codingninjas.in/shubham-sharma-10003.jpg",
      quote:
        "The knowledge and practical skills gained from Coding Ninjas have been invaluable. Highly recommend to anyone looking to transition into tech.",
      companyLogo:
        "https://upload.wikimedia.org/wikipedia/commons/7/70/Uplers_logo.svg",
    },
    {
      name: "Akash Pal",
      role: "Senior Software Engineer",
      avatar: "https://files.codingninjas.in/akash-pal-10004.jpg",
      quote:
        "This Program was my bridge to a high-paying career in a product-based industry. Their projects and support prepared me for the shift.",
      companyLogo:
        "https://upload.wikimedia.org/wikipedia/en/6/65/British_Petroleum_logo.svg",
    },
    {
      name: "Supratik De",
      role: "Sr. Software Engineer",
      avatar: "https://files.codingninjas.in/supratik-de-10006.jpg",
      quote:
        "From a fresher to landing a great job, Coding Ninjas gave me the understanding of web development I needed to succeed.",
      companyLogo:
        "https://upload.wikimedia.org/wikipedia/commons/8/81/Unacademy_Logo.svg",
    },
  ],
  "Landed the first job": [
    {
      name: "Himanshu Gusain",
      role: "Engineer",
      avatar: "https://files.codingninjas.in/himanshu-gusain-10007.jpg",
      quote:
        "This course can help anyone who wants to be a full stack developer and get placed in a good tech company. Their placement support was great!",
      companyLogo:
        "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    },
    {
      name: "Siddhant Singh Rathore",
      role: "Software Engineer",
      avatar: "https://files.codingninjas.in/siddhant-singh-rathore-10009.jpg",
      quote:
        "I really liked the self-paced model. The frequent doubt support and weekly webinars were incredibly helpful.",
      companyLogo:
        "https://upload.wikimedia.org/wikipedia/commons/2/2e/Upstox_logo.svg",
    },
    {
      name: "Rahul Singla",
      role: "Engineer",
      avatar: "https://files.codingninjas.in/rahul-singla-10010.jpg",
      quote:
        "I chose this program for its structured learning and clear roadmap that aligned perfectly with my career goals.",
      companyLogo:
        "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
    },
  ],
};

// =============================================================

const TestimonialsDark = () => {
  const [activeTab, setActiveTab] = useState("Non-tech to tech");

  return (
    <Section>
      <Title>Voices of Trust & Love</Title>

      <Tabs>
        {Object.keys(testimonialsData).map((tab) => (
          <Tab
            key={tab}
            active={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </Tab>
        ))}
      </Tabs>

      <Grid>
        {testimonialsData[activeTab].map((t, i) => (
          <Card key={i}>
            <Avatar src={t.avatar} alt={t.name} />
            <Name>{t.name}</Name>
            <Role>{t.role}</Role>
            <Quote>{t.quote}</Quote>
            <Footer>
              <span>Post: TechTrek</span>
              <CompanyLogo src={t.companyLogo} alt="company" />
            </Footer>
          </Card>
        ))}
      </Grid>

      <ButtonsContainer>
        <Button>Read all success stories ↗</Button>
        <Button primary>Book a free webinar</Button>
      </ButtonsContainer>
    </Section>
  );
};

export default TestimonialsDark;
