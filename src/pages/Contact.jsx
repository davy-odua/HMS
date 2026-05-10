function Contact() {
  return (
    <>
      <div className="contact-body">
        <div class="form-wrap">
          <div class="form-card">
            <div class="rocket-icon" aria-hidden="true">
              <i class="ti ti-rocket"></i>
            </div>
            <h2 class="form-title">Drop Us a Message</h2>
            <div class="form-grid">
              <div class="left-col">
                <div class="field">
                  <input type="text" id="name" placeholder="Your Name *" />
                </div>
                <div class="field">
                  <input type="email" id="email" placeholder="Your Email *" />
                </div>
                <div class="field">
                  <input
                    type="tel"
                    id="phone"
                    placeholder="Your Phone Number *"
                  />
                </div>
              </div>
              <div class="field">
                <textarea id="message" placeholder="Your Message *"></textarea>
              </div>
            </div>
            <button class="send-btn" onclick="handleSend()">
              Send Message
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
