import Head from "next/head";
import Layout from "../components/Layout";

export default function Programs() {
  return (
    <>
      <Head>
        <title>Projects - As-saadah Foundation | Community Impact Initiatives</title>
        <meta name="description" content="Explore As-saadah Foundation's community impact projects including our Digital Education Initiative, Community Development programs, and Youth Empowerment efforts." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <div className="programs-container">
          <section className="hero-section">
            <div className="hero-content">
              <h1>Our Foundation Projects</h1>
              <p className="hero-subtitle">Creating Community Impact Through Targeted Initiatives</p>
            </div>
          </section>

          <section className="programs-grid">
            <div className="program-card">
              <div className="program-icon">
                <img src="/digital marketing icon.png" alt="Digital Education" width="60" height="60" />
              </div>
              <h3>Digital Education Initiative</h3>
              <div className="free-badge">FOUNDATION PROJECT</div>
              <p>Our flagship education project providing free digital literacy and technology training to underserved communities, including bootcamps in web development, digital marketing, and content creation.</p>
              <ul>
                <li>Free Technology Bootcamps</li>
                <li>Digital Literacy Training</li>
                <li>Career Support & Mentorship</li>
                <li>Community Outreach Programs</li>
                <li>Skills Development Workshops</li>
              </ul>
            </div>

            <div className="program-card">
              <div className="program-icon">
                <img src="/development icon.png" alt="Community Development" width="60" height="60" />
              </div>
              <h3>Community Development Program</h3>
              <div className="free-badge">FOUNDATION PROJECT</div>
              <p>Building stronger, more resilient communities through local partnerships, skill development initiatives, and social programs that address community needs.</p>
              <ul>
                <li>Local Partnership Building</li>
                <li>Community Needs Assessment</li>
                <li>Economic Empowerment Programs</li>
                <li>Social Cohesion Initiatives</li>
                <li>Sustainable Development Projects</li>
              </ul>
            </div>

            <div className="program-card">
              <div className="program-icon">
                <img src="/film making icon.png" alt="Youth Empowerment" width="60" height="60" />
              </div>
              <h3>Youth Empowerment Initiative</h3>
              <div className="free-badge">FOUNDATION PROJECT</div>
              <p>Supporting young people with leadership training, skill development workshops, mentorship opportunities, and career guidance to help them reach their full potential.</p>
              <ul>
                <li>Leadership Development Training</li>
                <li>Mentorship Matching Program</li>
                <li>Life Skills Workshops</li>
                <li>Career Guidance & Counseling</li>
                <li>Youth Community Projects</li>
              </ul>
            </div>
          </section>

        </div>

        <style jsx>{`
          .programs-container {
            min-height: 100vh;
          }

          .hero-section {
            background: linear-gradient(135deg, #1a472a 0%, #22543d 100%);
            color: white;
            padding: 80px 20px;
            text-align: center;
          }

          .hero-content h1 {
            font-size: 3rem;
            font-weight: bold;
            margin-bottom: 1rem;
          }

          .hero-subtitle {
            font-size: 1.2rem;
            opacity: 0.9;
            max-width: 600px;
            margin: 0 auto;
          }

          .programs-grid {
            padding: 80px 20px;
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 2rem;
          }

          .program-card {
            background: white;
            border-radius: 15px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            position: relative;
            border: 2px solid #f0f0f0;
          }

          .program-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.15);
          }

          .program-icon {
            color: #1a472a;
            margin-bottom: 1.5rem;
          }

          .program-card h3 {
            font-size: 1.5rem;
            font-weight: bold;
            margin-bottom: 1rem;
            color: #333;
          }

          .free-badge {
            display: inline-block;
            background: linear-gradient(135deg, #1a472a, #22543d);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 25px;
            font-size: 0.8rem;
            font-weight: bold;
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: 1px;
          }

          .program-card p {
            color: #666;
            margin-bottom: 1.5rem;
            line-height: 1.6;
          }

          .program-card ul {
            list-style: none;
            padding: 0;
          }

          .program-card li {
            padding: 0.5rem 0;
            color: #555;
            position: relative;
            padding-left: 1.5rem;
          }

          .program-card li:before {
            content: '✓';
            position: absolute;
            left: 0;
            color: #1a472a;
            font-weight: bold;
          }

          .cta-section {
            background: #f8f9fa;
            padding: 80px 20px;
            text-align: center;
          }

          .cta-content h2 {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 1rem;
            color: #333;
          }

          .cta-content p {
            font-size: 1.1rem;
            color: #666;
            margin-bottom: 2rem;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
          }

          .cta-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
          }

          .btn-primary, .btn-secondary {
            padding: 15px 30px;
            border: none;
            border-radius: 50px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
          }

          .btn-primary {
            background: linear-gradient(135deg, #1a472a 0%, #22543d 100%);
            color: white;
          }

          .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(26, 71, 42, 0.3);
          }

          .btn-secondary {
            background: transparent;
            color: #1a472a;
            border: 2px solid #1a472a;
          }

          .btn-secondary:hover {
            background: #1a472a;
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(26, 71, 42, 0.3);
          }

          @media (max-width: 768px) {
            .hero-content h1 {
              font-size: 2rem;
            }
            
            .programs-grid {
              grid-template-columns: 1fr;
              padding: 40px 20px;
            }
            
            .cta-content h2 {
              font-size: 2rem;
            }
            
            .cta-buttons {
              flex-direction: column;
              align-items: center;
            }
            
            .btn-primary, .btn-secondary {
              width: 100%;
              max-width: 300px;
            }
          }
        `}</style>
      </Layout>
    </>
  );
}