"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import ERPLoginModal from "@/components/erp/erp-login-modal"
import NNRGChatbot from "@/components/chatbot/nnrg-chatbot"

export default function Home() {
  const [isERPModalOpen, setIsERPModalOpen] = useState(false)

  return (
    <main>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-top">
            <div className="logo-container">
              <Image src="/images/download.png" alt="NNRG Logo" className="logo" width={80} height={80} />
              <div className="logo-text">
                <h1>
                  <b>NALLA NARASIMHA REDDY</b>
                </h1>
                <p>Education Society&apos;s Group of Institutions - Integrated Campus</p>
                <p className="autonomous">(UGC AUTONOMOUS INSTITUTION)</p>
              </div>
            </div>
            <div className="accreditation">
              <Image src="/images/Screenshot 2025-03-14 235240.png" alt="UGC Autonomous" width={50} height={50} />
              <Image src="/images/download.jpg" alt="NAAC A Grade" width={50} height={50} />
              <Image src="/images/download (1).jpg" alt="NBA Accredited" width={50} height={50} />
            </div>
          </div>
        </div>
        <nav className="main-nav">
          <div className="container">
            <ul className="nav-list">
              <li>
                <Link href="/">HOME</Link>
              </li>
              <li>
                <Link href="/about">ABOUT US</Link>
              </li>
              <li>
                <Link href="/academics">ACADEMICS</Link>
              </li>
              <li>
                <Link href="/programs">PROGRAMS</Link>
              </li>
              <li>
                <Link href="/facilities">FACILITIES</Link>
              </li>
              <li>
                <Link href="/placements">PLACEMENTS</Link>
              </li>
              <li>
                <Link href="/iqac">IQAC</Link>
              </li>
              <li>
                <Link href="/research">R&I</Link>
              </li>
              <li>
                <Link href="/feedback">FEEDBACK</Link>
              </li>
              <li>
                <Link href="/nirf">NIRF</Link>
              </li>
              <li>
                <Link href="/gallery">GALLERY</Link>
              </li>
              <li>
                <Link href="/naac">NAAC</Link>
              </li>
              <li>
                <Link href="/contact">CONTACT US</Link>
              </li>
              <li>
                <Link href="/webmail">WEB MAIL</Link>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setIsERPModalOpen(true)
                  }}
                >
                  ERP
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <Image src="/images/Raaga-14.webp" alt="NNRG Campus" fill style={{ objectFit: "cover" }} priority />
        <div className="latest-news">
          <div className="news-header">
            <h3>Latest News</h3>
          </div>
          <div className="news-content">
            <div className="news-item">
              <p className="news-date">November 22, 2024</p>
              <p className="news-title">
                Department of Humanities and Sciences at NNRG is organizing a photography exhibition
              </p>
            </div>
            <div className="news-item">
              <p className="news-date">November 20-21, 2024</p>
              <p className="news-title">
                Hearty Congratulations to the ECE students who won prizes in Sreenidhi&apos;s Annual Technical Fest
              </p>
            </div>
            <div className="news-item">
              <p className="news-date">Jul-Oct 2024</p>
              <p className="news-title">
                Heartly Congratulations to Mr. N. Suresh, Assistant Professor, ECE Department for certified as Topper
                (Top 2%) with Elite + Gold batch
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Schools Section */}
      <section className="schools">
        <div className="school school-engineering">
          <h2>School of Engineering</h2>
          <p>
            The School of Engineering was started at NNRG in 2009. It Offers With 5 Branches (Computer Science &
            Engineering, Electronics & Communication Engineering, Mechanical Engineering, Civil Engineering and
            Electrical & Electronics Engineering)
          </p>
          <button className="view-more">View More..</button>
        </div>
        <div className="school school-pharmacy">
          <h2>School of Pharmacy</h2>
          <p>
            The seeds were sown in 2009 for School of pharmacy and it is offering the fruits of success to hundreds of
            pharmacy graduates and post-graduates. The mantra for career for sure.
          </p>
          <button className="view-more">View More..</button>
        </div>
        <div className="school school-management">
          <h2>School of Management Sciences</h2>
          <p>
            The School of Management Sciences was started at NNRG in 2009, and the intake is 120. It offers the students
            with all the specializations approved by JNTUH and high quality hands-on experience.
          </p>
          <button className="view-more">View More..</button>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="vision-mission">
        <div className="container">
          <h2 className="section-title">VISION and MISSION</h2>
          <div className="vision-mission-content">
            <div className="vision">
              <div className="icon">
                <i className="fas fa-bullseye"></i>
              </div>
              <div className="content">
                <h3>VISION</h3>
                <p>To be a premier institution ensuring globally competent and ethically strong professionals.</p>
              </div>
            </div>
            <div className="mission">
              <div className="icon">
                <i className="fas fa-stairs"></i>
              </div>
              <div className="content">
                <h3>MISSION</h3>
                <ul>
                  <li>
                    To provide higher education by refining the traditional methods of teaching to make globally
                    competent professionals
                  </li>
                  <li>
                    To impart quality education by providing the state of the art infrastructure and innovative research
                    facilities
                  </li>
                  <li>
                    To practise and promote high standards of professional ethics, transparency and accountability
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research and Development */}
      <section className="research">
        <div className="container">
          <h2 className="section-title">Research and Development CELL</h2>
          <div className="research-content">
            <div className="research-item">
              <div className="research-header">
                <h3>Incubation Center</h3>
              </div>
              <div className="research-body">
                <div className="research-image">
                  <Image src="/images/incubation-center.webp" alt="Incubation Center" width={120} height={120} />
                </div>
                <div className="research-text">
                  <p>
                    Incubation Center is an educational project which provides specially designed incubators for
                    colleges within their own premises. Once a student registers for the course, Collab ensures an
                    overall development of the student ranging from technical training to personality development.
                  </p>
                </div>
              </div>
            </div>
            <div className="research-item">
              <div className="research-header">
                <h3>Robotics Development Centre</h3>
              </div>
              <div className="research-body">
                <div className="research-image">
                  <Image src="/images/roboicon.webp" alt="Robotics Center" width={120} height={120} />
                </div>
                <div className="research-text">
                  <p>
                    Robotics center provides our students a practical application of technology and learning from their
                    curriculum by participating in interestingly designed problem solving task.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="facilities">
        <div className="container">
          <h2 className="section-title">Our Facilities</h2>
          <div className="facilities-grid">
            <div className="facility">
              <div className="facility-image">
                <Image src="/images/libraryicon.webp" alt="Central Library" width={300} height={200} />
              </div>
              <div className="facility-header">
                <h3>Central Library</h3>
              </div>
              <div className="facility-body">
                <p>
                  NNRG is proud of its library which is spread over a floor area of 1000 Sqm having a separate lending
                  section, the reading section, journal section and digital library section. The modern library contains
                  more than 20000 volumes of books covering about 2000 titles.
                </p>
              </div>
            </div>
            <div className="facility">
              <div className="facility-image">
                <Image src="/images/labicon.webp" alt="Laboratories" width={300} height={200} />
              </div>
              <div className="facility-header">
                <h3>Laboratories</h3>
              </div>
              <div className="facility-body">
                <p>
                  NNRG offers exquisite state of art laboratories in each department, which provides the hands on
                  approach to the students, which foster their knowledge in the subjects. NNRG is highly committed to
                  impart the students with the practical experience.
                </p>
              </div>
            </div>
            <div className="facility">
              <div className="facility-image">
                <Image src="/images/sportsicon.webp" alt="Sports & Games" width={300} height={200} />
              </div>
              <div className="facility-header">
                <h3>Sports & Games</h3>
              </div>
              <div className="facility-body">
                <p>
                  NNRG encourages both outdoor and indoor games. The campus is enriched with highly spacious green
                  grounds and exquisite sports facilities like Basket Ball, Cricket, Volley Ball, Throw Ball, Football
                  etc. are offered.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-section">
              <h2>Why Choose NNRG</h2>
              <p>
                Nalla Narasimha Reddy Education Society is established and registered with a primary objective of
                educating young men and women; to prepare them for fast changing national and international
                requirements; to fund the needy and promote research in the area of science and technology.
              </p>
              <p>
                Accordingly, an Integrated Contiguous Campus with multi disciplinary Technical, Engineering, Pharmacy
                and Management programs under the banner of Nalla Narasimha Reddy Education Society&apos;s (NNRG) Group
                of Institutions is started.
              </p>
              <p>
                This Institute is affiliated to JNTU – Hyderabad. Approved by AICTE – New Delhi. NNRG was established in
                the year 2009 with sole objective of providing world class technical education.
              </p>
              <a href="#" className="read-more">
                READ MORE
              </a>
            </div>
            <div className="about-section">
              <h2>About Us</h2>
              <p>
                NNRG believes that our country can only progress through skilled manpower. Discipline, Hard work,
                Respect& Values are the hallmarks of NNRG. The motto of NNRG is "Dream Big and Aim High".
              </p>
              <p>
                Nalla Narasimha Reddy Education Society is established and registered with a primary objective of
                educating young men and women; to prepare them for fast changing national and international
                requirements; to fund the needy and promote research in the area of science and technology.
              </p>
              <p>
                Accordingly, an Integrated Contiguous Campus with multi disciplinary Technical, Engineering, Pharmacy
                and Management programs under the banner of Nalla Narasimha Reddy Education Society&apos;s (NNRG) Group
                of Institutions is started.
              </p>
              <a href="#" className="read-more">
                READ MORE
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Contact Us</h3>
              <p>Chowdariguda (V), Ghatkesar (M)</p>
              <p>Medchal-Malkajgiri (Dist.)</p>
              <p>Hyderabad - 500 088</p>
              <p>Telangana State, India.</p>
              <p>Phone: +91-8414-252644, 252645</p>
              <p>
                Email: <a href="mailto:info@nnrg.edu.in">info@nnrg.edu.in</a>
              </p>
            </div>
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul>
                <li>
                  <a href="#">Home</a>
                </li>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Academics</a>
                </li>
                <li>
                  <a href="#">Admissions</a>
                </li>
                <li>
                  <a href="#">Placements</a>
                </li>
                <li>
                  <a href="#">Contact Us</a>
                </li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Connect With Us</h3>
              <p>Follow us on social media for updates and news</p>
              <div className="social-links">
                <a href="#">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="https://www.instagram.com/nnrg_group/?hl=en">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://www.linkedin.com/school/nalla-narasimha-reddy-education-society-group-of-institutions/">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="https://www.youtube.com/channel/UCrTtkiv-E0syMdRFZJsXQkg/videos">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 NNRG. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* ERP Login Modal */}
      <ERPLoginModal isOpen={isERPModalOpen} onClose={() => setIsERPModalOpen(false)} />

      {/* Chatbot */}
      <NNRGChatbot />
    </main>
  )
}