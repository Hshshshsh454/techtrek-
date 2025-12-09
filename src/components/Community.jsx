import React from "react";
import styled from "styled-components";

const Section = styled.section`
  padding: 5rem 2rem;
  background: #fffaf8;
`;

const Title = styled.h2`
  font-size: 2rem;
  text-align: center;
  font-weight: 700;
  margin-bottom: 3rem;
  color: #111;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
  justify-items: center;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.1);
  }

  &.wide {
    grid-column: span 2;
  }
`;

const CardContent = styled.div`
  padding: 1.8rem;
`;

const Image = styled.img`
  width: 100%;
  height: 260px;
  object-fit: cover;
`;

const Badge = styled.span`
  position: absolute;
  top: 16px;
  left: 16px;
  background: #fff;
  color: #ff5722;
  font-weight: 600;
  font-size: 0.9rem;
  border-radius: 999px;
  padding: 0.4rem 1rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
`;

const CardTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #222;
  margin-bottom: 0.4rem;
`;

const CardText = styled.p`
  color: #666;
  font-size: 0.95rem;
  margin-bottom: 1rem;
`;

const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
`;

const Tag = styled.span`
  background: #fff3ed;
  color: #ff5722;
  font-weight: 500;
  border-radius: 999px;
  padding: 0.4rem 0.9rem;
  font-size: 0.85rem;
`;

const SmallCard = styled(Card)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  img {
    width: 48px;
    height: 48px;
    object-fit: contain;
  }
  div {
    text-align: left;
  }
`;

const CommunitySection = () => {
  return (
    <Section>
      <Title>Your one stop destination to code, create & connect</Title>
      <Grid>
        {/* 10X CLUB */}
        <Card>
          <CardContent>
            <img
              src="https://files.codingninjas.in/10x-club-logo-9823.png"
              alt="10X Club"
              style={{ width: "100px", marginBottom: "1rem" }}
            />
            <CardTitle>
              Unlock learning, career opportunities & success from X to 10X
            </CardTitle>
            <CardText>Join our 10X Club for growth & networking</CardText>
            <TagRow>
              <Tag>Industry Expert Session</Tag>
              <Tag>CXO Cafe</Tag>
              <Tag>Tech Conference</Tag>
            </TagRow>
          </CardContent>
        </Card>

        {/* Hackathons */}
        <Card>
          <Badge>🔥 Hackathons</Badge>
          <Image
            src="https://files.codingninjas.in/hackathon-banner-9824.jpg"
            alt="Hackathon"
          />
        </Card>

        {/* Learn from CXOs */}
        <Card>
          <CardContent>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="CXOs"
              style={{ width: "40px", marginBottom: "0.8rem" }}
            />
            <CardTitle>Learn from CXOs, founders & more</CardTitle>
            <CardText>Exclusive insights from industry leaders</CardText>
          </CardContent>
        </Card>

        {/* Hands-on workshops */}
        <Card>
          <CardContent>
            <CardTitle>Hands on workshops</CardTitle>
            <CardText>
              Learn latest tools, make open-source contributions and more!
            </CardText>
          </CardContent>
        </Card>

        {/* Partner events */}
        <Card>
          <CardContent>
            <img
              src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
              alt="Partner Events"
              style={{ width: "40px", marginBottom: "0.8rem" }}
            />
            <CardTitle>Partner events with clubs from IITs, IIMs</CardTitle>
            <CardText>Network with top student communities</CardText>
          </CardContent>
        </Card>
      </Grid>
    </Section>
  );
};

export default CommunitySection;
