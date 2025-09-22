import Head from "next/head";
import Layout from "../components/Layout";

export default function Apply() {
  return (
    <>
      <Head>
        <title>Apply - As-saadah Foundation Digital Education Initiative</title>
        <meta name="description" content="Apply for As-saadah Foundation's Digital Education Initiative. Join our community education programs in digital marketing, web development, and content creation." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <div className="apply-container">
          <section className="apply-hero">
            <div className="container">
              <h1>Join Our Digital Education Initiative</h1>
              <p>Apply to be part of As-saadah Foundation's community education project and gain valuable digital skills while contributing to community development.</p>
            </div>
          </section>

          <section className="application-form-section">
            <div className="container">
              <div className="form-container">
                <h2>Application Form</h2>
                <form className="bootcamp-application-form">
                  <div className="form-section">
                    <h3>Personal Information</h3>
                    <div className="form-row">
                      <input type="text" placeholder="First Name" required />
                      <input type="text" placeholder="Last Name" required />
                    </div>
                    <div className="form-row">
                      <input type="email" placeholder="Email Address" required />
                      <input type="tel" placeholder="Phone Number" required />
                    </div>
                    <div className="form-row">
                      <input type="text" placeholder="City" required />
                      <input type="number" placeholder="Age" min="16" max="65" required />
                    </div>
                  </div>

                  <div className="form-section">
                    <h3>Program Selection</h3>
                    <select required>
                      <option value="">Select Your Preferred Program</option>
                      <option value="digital-marketing">Digital Marketing Training</option>
                      <option value="web-development">Web Development Training</option>
                      <option value="content-creation">Content Creation Training</option>
                    </select>
                  </div>

                  <div className="form-section">
                    <h3>Background & Experience</h3>
                    <select required>
                      <option value="">Education Level</option>
                      <option value="high-school">High School</option>
                      <option value="bachelor">Bachelor's Degree</option>
                      <option value="master">Master's Degree</option>
                      <option value="other">Other</option>
                    </select>
                    <select required>
                      <option value="">Current Employment Status</option>
                      <option value="student">Student</option>
                      <option value="employed">Employed</option>
                      <option value="unemployed">Unemployed</option>
                      <option value="freelancer">Freelancer</option>
                    </select>
                  </div>

                  <div className="form-section">
                    <h3>Motivation & Goals</h3>
                    <textarea rows="4" placeholder="Why do you want to join this foundation program? How do you hope to contribute to your community?" required></textarea>
                    <textarea rows="3" placeholder="Do you have any relevant experience or skills in this field?" required></textarea>
                  </div>

                  <div className="form-section">
                    <h3>Availability</h3>
                    <div className="checkbox-group">
                      <label>
                        <input type="checkbox" required />
                        I can commit to the full program duration and requirements
                      </label>
                      <label>
                        <input type="checkbox" required />
                        I understand this is a foundation community program with social impact goals
                      </label>
                      <label>
                        <input type="checkbox" required />
                        I agree to contribute positively to my community using the skills I learn
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="submit-application-btn">Submit Application</button>
                </form>
              </div>
            </div>
          </section>
        </div>

        <style jsx>{`
          .apply-container {
            min-height: 100vh;
            background: #f8f9fa;
          }

          .apply-hero {
            background: linear-gradient(135deg, #cd871f 0%, #b57418 100%);
            color: white;
            padding: 100px 20px 80px;
            text-align: center;
          }

          .apply-hero h1 {
            font-size: 3rem;
            font-weight: bold;
            margin-bottom: 1rem;
            font-family: 'Montserrat', sans-serif;
          }

          .apply-hero p {
            font-size: 1.2rem;
            opacity: 0.9;
            max-width: 600px;
            margin: 0 auto;
          }

          .application-form-section {
            padding: 80px 20px;
          }

          .form-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 15px 35px rgba(0,0,0,0.1);
          }

          .form-container h2 {
            font-size: 2.5rem;
            font-weight: bold;
            text-align: center;
            margin-bottom: 2rem;
            color: #333;
            font-family: 'Montserrat', sans-serif;
          }

          .form-section {
            margin-bottom: 2.5rem;
            padding-bottom: 2rem;
            border-bottom: 1px solid #e1e5e9;
          }

          .form-section:last-of-type {
            border-bottom: none;
            margin-bottom: 2rem;
          }

          .form-section h3 {
            font-size: 1.3rem;
            font-weight: 600;
            color: #cd871f;
            margin-bottom: 1.5rem;
            font-family: 'Montserrat', sans-serif;
          }

          .form-row {
            display: flex;
            gap: 1rem;
            margin-bottom: 1rem;
          }

          .form-row input {
            flex: 1;
          }

          .bootcamp-application-form input,
          .bootcamp-application-form select,
          .bootcamp-application-form textarea {
            width: 100%;
            padding: 1rem;
            border: 2px solid #e1e5e9;
            border-radius: 10px;
            font-size: 1rem;
            font-family: 'Poppins', sans-serif;
            transition: all 0.3s ease;
            background: #f8f9fa;
            margin-bottom: 1rem;
          }

          .bootcamp-application-form input:focus,
          .bootcamp-application-form select:focus,
          .bootcamp-application-form textarea:focus {
            outline: none;
            border-color: #cd871f;
            background: white;
            box-shadow: 0 0 0 3px rgba(205, 135, 31, 0.1);
          }

          .bootcamp-application-form textarea {
            resize: vertical;
            min-height: 100px;
          }

          .checkbox-group {
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }

          .checkbox-group label {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            cursor: pointer;
            font-size: 0.95rem;
            color: #555;
          }

          .checkbox-group input[type="checkbox"] {
            width: auto;
            margin: 0;
            transform: scale(1.2);
          }

          .submit-application-btn {
            background: linear-gradient(135deg, #cd871f, #b57418);
            color: white;
            border: none;
            padding: 1.2rem 3rem;
            border-radius: 50px;
            font-size: 1.1rem;
            font-weight: 700;
            font-family: 'Montserrat', sans-serif;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 8px 25px rgba(205, 135, 31, 0.3);
            width: 100%;
            margin-top: 1rem;
          }

          .submit-application-btn:hover {
            background: linear-gradient(135deg, #b57418, #9e6216);
            transform: translateY(-3px);
            box-shadow: 0 15px 35px rgba(205, 135, 31, 0.4);
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
          }

          @media (max-width: 768px) {
            .apply-hero h1 {
              font-size: 2.5rem;
            }

            .form-container {
              padding: 2rem;
              margin: 0 1rem;
            }

            .form-row {
              flex-direction: column;
              gap: 0;
            }

            .form-container h2 {
              font-size: 2rem;
            }
          }

          @media (max-width: 480px) {
            .apply-hero {
              padding: 80px 20px 60px;
            }

            .apply-hero h1 {
              font-size: 2rem;
            }

            .form-container {
              padding: 1.5rem;
              margin: 0 0.5rem;
            }

            .application-form-section {
              padding: 40px 20px;
            }
          }
        `}</style>
      </Layout>
    </>
  );
}