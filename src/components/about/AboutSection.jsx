import { SITE_CONFIG } from '../../config/site.js';

export default function AboutSection() {
  const { hero, profile, contact, attendance } = SITE_CONFIG;

  return (
    <>
      <figure className="hero-static-figure">
        <div className="hero-image-container hero-image-container--static">
          <img src={hero.image} alt={hero.imageAlt} className="hero-image hero-static-image" />
        </div>
        <figcaption className="hero-static-caption">{hero.caption}</figcaption>
      </figure>

      <div className="bio-section">
        <div className="bio-image-container">
          <div className="profile-photo">
            <div className="profile-pic-wrapper">
              <img src={profile.image} alt={profile.imageAlt} className="profile-pic" />
            </div>
            {attendance.visible && (
              <div className="profile-attendance" aria-label={`Currently attending ${attendance.event} in ${attendance.location}`}>
                <span className="profile-attendance-location">
                  <span className="profile-attendance-dot" aria-hidden="true" />
                  Now in {attendance.location}
                </span>
                <strong>{attendance.event}</strong>
              </div>
            )}
          </div>

          <div className="profile-contact">
            <div className="profile-contact-title">Contact</div>
            <address className="profile-contact-email">
              <span>{contact.localPart} [at]</span>
              <span>{contact.domainParts.join(' [dot] ')}</span>
            </address>
          </div>
        </div>

        <div className="bio-content">
          <div className="bio-text">
            <p>
              With a background in design and AI, I am a second-year Master’s student in <a href="https://id.kaist.ac.kr/" target="_blank" rel="noopener noreferrer">Industrial Design at KAIST</a>, advised by Prof. <a href="https://takyeonlee.com/" target="_blank" rel="noopener noreferrer">Tak Yeon Lee</a> in the <a href="https://ai-experience-lab.github.io/" target="_blank" rel="noopener noreferrer">AI Experience Lab</a> and affiliated with the <a href="https://hci.kaist.ac.kr/" target="_blank" rel="noopener noreferrer">HCI@KAIST</a> and <a href="https://ai4good.kaist.ac.kr/" target="_blank" rel="noopener noreferrer">AI4GOOD@KAIST</a> communities. Earlier in my academic journey, I was fortunate to be mentored by Prof. <a href="https://galaxytourist.notion.site/Hwajung-Hong-cc10b0291bbe4ca38dbf4882cd687423" target="_blank" rel="noopener noreferrer">Hwajung Hong</a>, whose guidance has been deeply influential in shaping my perspective as a researcher.
            </p>
            <p>
              My research lies at the intersection of human–AI interaction and design. Recently, my interests have shifted toward multi-agent systems and agentic experience design, exploring how people interact with, monitor, guide, and collaborate with AI agents in increasingly complex workflows. I particularly enjoy envisioning and prototyping new agentic experiences, experimenting with emerging AI capabilities, and exploring how they can create meaningful human experiences.
            </p>
            <p>
              Outside of research, I enjoy tennis, football, singing, and DJing. I also love experimenting with new ideas, tools, and creative practices.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
