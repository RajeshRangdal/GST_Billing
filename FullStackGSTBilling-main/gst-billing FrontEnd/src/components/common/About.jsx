const About = () => {
  return (
    <div className="py-4">
      <div className="card  col-md-9 col-12 mx-auto shadow-lg">
        <div className="card-body aboutUs">
          <h2 className="d-flex justify-content-center">About Us</h2>
          <hr />
          <div className="px-4">
            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; We are a passionate team of Full
              Stack Java Developers based in{" "}
              <a
                href="https://maps.app.goo.gl/kQMdqfH2C8RNDqNa9"
                target="_blank"
              >
                Pune, MH, India
              </a>
              {}, dedicated to building scalable, high-performance applications.
              With expertise in Java, Spring Boot, React JS, and modern web
              technologies, we specialize in delivering end-to-end software
              solutions tailored to business needs.
            </p>
            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; At the core of our vision is{" "}
              <a
                href="https://www.linkedin.com/in/kiran-jadhav-22649b99/"
                target="_blank"
              >
                Mr. Kiran Jadhav
              </a>
              {}, our Director, Software Architect, Book Author, and{" "}
              <a
                href="https://www.youtube.com/@fullstackjavadeveloper"
                target="_blank"
              >
                YouTuber
              </a>
              {}, who brings 10+ years of industry experience and technical
              expertise. His leadership ensures that we follow best coding
              practices, industry standards, and the latest technological
              advancements.
            </p>
            <main>
              <p className="mb-3">
                <span>We focus on: </span>
                <a
                  href="http://www.fullstackjavadeveloper.in/curriculum.html"
                  target="_blank"
                >
                  Full Stack Development
                </a>
              </p>
              <ul style={{ listStyle: "none", marginLeft: "0px" }}>
                <p className="mb-2">
                  ✅ Robust Backend Development – Java, Spring Boot,
                  Microservices, RESTful APIs
                </p>
                <p className="mb-2">
                  ✅ Dynamic Frontend Solutions – React JS, UI/UX enhancements
                </p>
                <p className="mb-2">
                  ✅ Secure & Scalable Databases – MySQL, PostgreSQL NoSQL, ORM
                  tools
                </p>
                <p className="mb-2">
                  ✅ Cloud & DevOps Integration – CI/CD, Docker, Kubernetes, AWS
                </p>

                <p className="mb-2">
                  ✅ Enterprise-Level Software – Custom applications, Edtech,
                  Finance Banking, HealthCare, Insurance, Telecom, Airlines, CRM
                  solutions, etc
                </p>
              </ul>
            </main>

            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Driven by innovation, we believe in
              delivering excellence through clean code, agile development, and
              client-centric solutions. Whether it's developing a GST billing
              system, creating insightful financial reports, or integrating
              advanced security measures, we ensure quality and performance in
              every project.
            </p>
            <p>
              Connect with us to discuss your next project and take your
              career/business to the next level!
            </p>

            <div className="mt-2 pt-2 mb-2">
              <div className="container text-center">
                <div className="row">
                  <p className="col-1  mb-2">Email:-</p>
                  <p className="col-4  mb-2">
                    <a href="mailto:contact@fullstackjavadeveloper.in">
                      <span> contact@fullstackjavadeveloper.in</span>
                    </a>
                  </p>
                  <div className="w-100"></div>
                  <p className="col-1  mb-2 pe-1">Contact:</p>
                  <p className="col-4  mb-2">
                    <a href="tel:+91 7887575991">+91 7887575991</a>
                    <span>/</span>
                    <a href="tel:+91 9356943970"> +91 9356943970</a>
                  </p>
                  <div className="w-100"></div>
                  <p className="col-1  mb-2">Office:</p>
                  <p className="col-4  mb-2">
                    <a href="tel:020 4721 2644">020 4721 2644</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
