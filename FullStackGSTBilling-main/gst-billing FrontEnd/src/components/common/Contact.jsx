import { FcCellPhone } from "react-icons/fc";
import { TbDeviceLandlinePhone } from "react-icons/tb";

const Contact = () => {
  return (
    <div className="py-4">
      <div className="card col-md-8 col-sm-11 col-12 mx-auto shadow-lg contactUs">
        <div className="card-body ">
          <h2 className="d-flex justify-content-center">Contact Us</h2>
          <hr />
          <div className="px-4">
            <p>
              &nbsp;&nbsp;&nbsp;&nbsp; We'd love to hear from you! Whether you
              have a project inquiry, need technical consultation, or want to
              collaborate, feel free to reach out.
            </p>
            <main>
              <ul style={{ listStyle: "none", marginLeft: "0px" }}>
                <div className="row">
                  <div className="col-lg-6 col-12">
                    <p className="mb-2 col-8">
                      <p>
                        📍 <b>Office Address</b>
                      </p>
                      <a
                        href="https://maps.app.goo.gl/kQMdqfH2C8RNDqNa9"
                        target="_blank"
                      >
                        <p className="mb-0">Full Stack Java Developer</p>
                        <p className="mb-0">[Research & Development Center]</p>
                        <p className="mb-0">Inspiria Mall, Level- 04,</p>
                        <p className="mb-0"> Near Bhakti Shakti Chowk,</p>
                        <p className="mb-0">Nigdi, Pimpri Chinchwad, </p>
                        <p className="mb-0">Pune - 411044</p>
                      </a>
                    </p>
                  </div>
                  <div className="col-lg-6 col-12">
                    <p className="mb-2">
                      <p>
                        📞 <b>Contact</b>
                      </p>
                      <div>
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <span className="mb-2">
                          <FcCellPhone /> <b>Mobile:</b>
                        </span>
                        <p className="mb-2">
                          &nbsp;&nbsp;&nbsp;&nbsp;
                          <span>
                            <a href="tel:+91 7887575991">+91 7887575991</a>
                            <span> / </span>
                            <a href="tel:+91 9356943970"> +91 9356943970</a>
                          </span>
                        </p>
                      </div>
                      <span className="mb-2">
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <TbDeviceLandlinePhone /> <b>Office:</b>
                      </span>
                      <p className="mb-2">
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <span>
                          <a href="tel:020 4721 2644">020 4721 2644</a>
                        </span>
                      </p>
                    </p>
                  </div>
                  <div className="col-lg-6 col-12">
                    <p className="mb-2 mt-4">
                      <p className="mb-2">
                        📧 <b>Email</b>
                      </p>
                      <a href="mailto:contact@fullstackjavadeveloper.in">
                        <span> contact@fullstackjavadeveloper.in</span>
                      </a>
                    </p>
                  </div>
                  <div className="col-lg-6 col-12">
                    <p className="mb-2 mt-4">
                      <p className="mb-2">
                        🌐 <b>Website</b>
                      </p>
                      <a
                        href="http://www.fullstackjavadeveloper.in"
                        target="_blank"
                      >
                        www.fullstackjavadeveloper.in
                      </a>
                    </p>
                  </div>
                </div>
              </ul>
            </main>
            <p>
              &nbsp;&nbsp;&nbsp;&nbsp; Feel free to visit us or get in touch for
              any inquiries. We are always ready to assist you! 🚀
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
