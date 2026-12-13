import TactileButton from "./TactileButton";

function Contact() {
    return (
        <>
            <section id="contact" className="contact">

                <div className="contact-inner">

                    <div className="section-label">
                        05 / CONTACT
                    </div>

                    <h2>
                        Let's build{" "}
                        <span>
                            something.
                        </span>
                    </h2>

                    <p>
                        Have an idea, opportunity or project?
                        Let's talk.
                    </p>

                    <TactileButton
                        href="mailto:your-email@example.com"
                        className="uiverse-pill-btn--contact"
                    >
                        Get In Touch ↗
                    </TactileButton>

                </div>

            </section>

            <footer>
                <span>
                    © 2026 Sankeerth
                </span>

                <span>
                    Designed & built with intention.
                </span>
            </footer>
        </>
    );
}

export default Contact;