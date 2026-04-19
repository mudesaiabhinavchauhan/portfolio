import React from 'react';
import './Home.css';

function Home() {
  return (
    <main className="home">

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-greeting">HI, I'M</span>
          <span className="hero-name">MUDE SAI<br />ABHINAV<br />CHAUHAN.</span>
        </div>
      </section>

      <div className="scroll-hint">MORE ABOUT ME BELOW</div>

      <div className="container">

        {/* ABOUT ME */}
        <section className="section">
          <h2 className="section-title">ABOUT ME</h2>
          <div className="divider" />

          <div className="about-grid">
            <div className="profile-card">
              <div className="profile-pic">
                <img src={require('../assets/photo.jpeg')} alt="Mude Sai Abhinav Chauhan" />
              </div>
              <p className="profile-bio">
                <strong>Motivated Computer Science and Engineering undergraduate</strong> with a strong
                foundation in programming and ML algorithms. Passionate about problem-solving, AI, and ML,
                with hands-on experience from internships and academic projects. Quick learner and team
                player, committed to continuous growth in the tech industry.
              </p>
            </div>

            {/* PERSONAL DETAILS */}
            <div className="card">
              <div className="card-title">Personal Details</div>
              <table className="details-table">
                <tbody>
                  <tr>
                    <td className="detail-label">Name</td>
                    <td className="detail-value">Mude Sai Abhinav Chauhan</td>
                  </tr>
                  <tr>
                    <td className="detail-label">Phone</td>
                    <td className="detail-value">+91 9059285551</td>
                  </tr>
                  <tr>
                    <td className="detail-label">Personal Email</td>
                    <td className="detail-value">
                      <a href="mailto:saiabhinavchauhan@gmail.com">saiabhinavchauhan@gmail.com</a>
                    </td>
                  </tr>
                  <tr>
                    <td className="detail-label">College Email</td>
                    <td className="detail-value">
                      <a href="mailto:se23ucse198@mahindrauniversity.edu.in">se23ucse198@mahindrauniversity.edu.in</a>
                    </td>
                  </tr>
                  <tr>
                    <td className="detail-label">LinkedIn</td>
                    <td className="detail-value">
                      <a href="https://www.linkedin.com/in/m-sac/" target="_blank" rel="noreferrer">linkedin.com/in/m-sac</a>
                    </td>
                  </tr>
                  <tr>
                    <td className="detail-label">GitHub</td>
                    <td className="detail-value">
                      <a href="https://github.com/mudesaiabhinavchauhan" target="_blank" rel="noreferrer">github.com/mudesaiabhinavchauhan</a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* RESEARCH INTERESTS */}
        <section className="section">
          <h2 className="section-title">RESEARCH INTERESTS</h2>
          <div className="divider" />
          <div className="interests-grid">
            {[
              { title: 'Artificial Intelligence', desc: 'Building intelligent systems using LLMs, multi-agent frameworks, and conversational AI tools.' },
              { title: 'Machine Learning', desc: 'Exploring supervised and unsupervised learning algorithms including KNN, Logistic Regression, K-Means Clustering, and SMOTE.' },
              { title: 'Automation & Workflows', desc: 'Designing automation pipelines using n8n and OpenAI APIs to reduce manual intervention in real-world tasks.' },
              { title: 'Natural Language Processing', desc: 'Understanding transformer-based LLMs and their practical applications in text and data processing.' },
            ].map((item) => (
              <div className="interest-card" key={item.title}>
                <div className="interest-dot" />
                <div>
                  <div className="interest-title">{item.title}</div>
                  <p className="interest-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="section">
          <h2 className="section-title">SKILLS</h2>
          <div className="divider" />
          <div className="skills-grid">
            <div className="card">
              <div className="card-title">Programming & Development</div>
              <div className="tag-group">
                {['Python', 'C Language', 'Microsoft Office', 'Photo & Video Editing', 'Data Structures', 'Algorithms'].map(s => (
                  <span className="tag" key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-title">AI & ML</div>
              <div className="tag-group">
                {['Logistic Regression', 'K-Means Clustering', 'KNN', 'SMOTE', 'WOE Encoding', 'OpenAI', 'CrewAI', 'n8n', 'LLMs'].map(s => (
                  <span className="tag" key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-title">Soft Skills</div>
              <div className="tag-group">
                {['Communication', 'Leadership', 'Critical Thinking', 'Teamwork', 'Problem-Solving', 'Time Management'].map(s => (
                  <span className="tag" key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-title">Languages</div>
              <div className="tag-group">
                {['English', 'Hindi', 'Telugu', 'French'].map(s => (
                  <span className="tag" key={s}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section">
          <h2 className="section-title">EDUCATION</h2>
          <div className="divider" />
          <div className="edu-list">
            <div className="edu-card">
              <div className="edu-degree">B.Tech in Computer Science and Engineering (2023 – 2027)</div>
              <div className="edu-school">Mahindra University</div>
              <div className="edu-meta">7.07 CGPA</div>
            </div>
            <div className="edu-card">
              <div className="edu-degree">Senior Secondary School (2021 – 2023)</div>
              <div className="edu-school">Delhi Public School, Hyderabad</div>
              <div className="edu-meta">76%</div>
            </div>
            <div className="edu-card">
              <div className="edu-degree">Secondary School Graduation (2021)</div>
              <div className="edu-school">Delhi Public School, Hyderabad</div>
              <div className="edu-meta">83.8%</div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section">
          <h2 className="section-title">EXPERIENCE</h2>
          <div className="divider" />
          <div className="exp-list">
            <div className="exp-card">
              <div className="exp-top">
                <div className="exp-company">IIT Jammu Summer Internship</div>
                <div className="exp-period">Jun 2025 – Aug 2025</div>
              </div>
              <div className="exp-location">Hyderabad, India</div>
              <ul className="bullet-list">
                <li>Built automation workflows using n8n</li>
                <li>Created conversational bots and AI tools with OpenAI APIs</li>
                <li>Explored practical applications of LLMs in real-world tasks</li>
              </ul>
            </div>
            <div className="exp-card">
              <div className="exp-top">
                <div className="exp-company">HPCL Internship</div>
                <div className="exp-period">Jun 2025 – Jul 2025</div>
              </div>
              <div className="exp-location">Hyderabad, India</div>
              <ul className="bullet-list">
                <li>Developed a credit score prediction model using Logistic Regression, SMOTE, and WOE encoding on a real-world loan dataset</li>
                <li>Achieved over 90% accuracy with interpretable credit scores scaled to the 300–850 range</li>
              </ul>
            </div>
            <div className="exp-card">
              <div className="exp-top">
                <div className="exp-company">Cargo Exchange</div>
                <div className="exp-period">Jun 2024 – Jul 2024</div>
              </div>
              <div className="exp-location">Hyderabad, India</div>
              <ul className="bullet-list">
                <li>Gained experience in data handling and understanding company workflows</li>
                <li>Enhanced teamwork, cognitive skills, and logical thinking</li>
              </ul>
            </div>
            <div className="exp-card">
              <div className="exp-top">
                <div className="exp-company">AWS – Solutions Architect Internship</div>
                <div className="exp-period">April 2024</div>
              </div>
              <div className="exp-location">Forage</div>
              <ul className="bullet-list">
                <li>Gained client-handling experience and understanding of AWS architecture</li>
              </ul>
            </div>
          </div>
        </section>

        {/* EXTRACURRICULAR */}
        <section className="section">
          <h2 className="section-title">EXTRACURRICULAR & VOLUNTEERING</h2>
          <div className="divider" />
          <div className="extra-list">
            {[
              { text: '2 Guinness World Record Taekwondo Events', meta: 'Jan 2014 & Nov 2014' },
              { text: 'TEDx Mahindra University Volunteer', meta: 'Mar 2024' },
              { text: 'Director, Mastershot Club — Technical aspects of filmmaking, shooting, and screening', meta: '2023 – Present' },
              { text: 'Je te deteste short film — Made an English-French 16 min short film for the Francophonie event to promote French culture and its language', meta: '' },
            ].map((item, i) => (
              <div className="extra-item" key={i}>
                <div className="extra-dot" />
                <div>
                  <span className="extra-text">{item.text}</span>
                  {item.meta && <span className="extra-meta">{item.meta}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}

export default Home;
