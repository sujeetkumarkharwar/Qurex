// import React from 'react'
// import NavBar from './NavBar'
// const About = () => {
//   return (
//     <div>
//         <NavBar/>
//       About
//     </div>
//   )
// }

// export default About
import React from 'react';
import NavBar from './NavBar';

const About = () => {
  return (
    <div style={styles.wrapper}>
      <NavBar />
      <div style={styles.container}>
        <h1 style={styles.heading}>About Quirex Real Estate Platform</h1>

        <section style={styles.section}>
          <h2 style={styles.subheading}>What is Quirex?</h2>
          <p style={styles.paragraph}>
            Quirex is a modern real estate platform designed to simplify the process of buying, selling, and renting properties. 
            Leveraging the power of the MERN stack, Quirex offers a seamless, fast, and reliable experience for users looking to explore real estate opportunities in one convenient place.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.subheading}>Why Choose Quirex?</h2>
          <ul style={styles.list}>
            <li>User-friendly Interface: Navigate easily through listings with intuitive design.</li>
            <li>Comprehensive Listings: Find a wide variety of properties tailored to your needs.</li>
            <li>Secure & Reliable: Powered by modern technology ensuring data safety and performance.</li>
            <li>24/7 Support: Our team is always ready to assist you in your real estate journey.</li>
            <li>Trusted by Thousands: Join a growing community of satisfied buyers and sellers.</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.subheading}>Our Services</h2>
          <ul style={styles.list}>
            <li>Property Listings: Browse homes, apartments, commercial spaces, and rentals.</li>
            <li>Property Management: Easily list and manage your properties with our platform.</li>
            <li>User Accounts: Personalized profiles for buyers, sellers, and agents.</li>
            <li>Secure Messaging: Connect with buyers, sellers, or agents safely within the platform.</li>
            <li>Advanced Search & Filters: Find properties based on location, price, type, and more.</li>
          </ul>
        </section>

        <div style={styles.signature}>
          <hr style={styles.line} />
          <p style={styles.signatureText}>Created by <strong>Sujeet Kharwar</strong></p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    backgroundColor: '#f9f9f9',
    minHeight: '100vh',
  },
  container: {
    padding: '2rem',
    maxWidth: '900px',
    margin: '0 auto',
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    marginTop: '2rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  heading: {
    fontSize: '2.2rem',
    marginBottom: '1.5rem',
    color: '#2c3e50',
    textAlign: 'center',
  },
  subheading: {
    fontSize: '1.6rem',
    marginBottom: '1rem',
    color: '#34495e',
  },
  paragraph: {
    fontSize: '1.1rem',
    lineHeight: '1.7',
    marginBottom: '1rem',
    color: '#555',
    textAlign: 'justify',
  },
  section: {
    marginBottom: '2rem',
  },
  list: {
    listStyleType: 'disc',
    paddingLeft: '1.5rem',
    color: '#555',
    fontSize: '1.1rem',
    lineHeight: '1.6',
  },
  signature: {
    marginTop: '3rem',
    textAlign: 'center',
  },
  line: {
    border: 'none',
    borderTop: '1px solid #ddd',
    margin: '1rem 0',
  },
  signatureText: {
    fontSize: '1rem',
    color: '#777',
  },
};

export default About;



