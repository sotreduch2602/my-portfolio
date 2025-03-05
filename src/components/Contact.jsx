import { RiFacebookBoxFill, RiGithubFill, RiLinkedinBoxFill, RiMailAddFill, RiMailAiFill, RiMailCheckFill, RiMailCloseFill, RiMailFill } from "@remixicon/react";
import { useRef } from "react";

const Contact = () => {
  const contactRef = useRef(null);
  return (
    <section className="py-16" id="contact" ref={contactRef}>
      <div className="px-4 text-center">
        <h2 className="mb-8 text-3xl font-medium lg:text-4xl">Contact</h2>
        <p className="mb-4 text-lg lg:text-xl">
          Feel free to reach out to me via email at{" "}
          <a href="mailto:sotreduch26022001@gmail.com" className="border-b">
            sotreduch26022001@gmail.com
          </a>
        </p>
        <div className="mt-8 flex justify-center space-x-6">
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="contact-icon"
          >
            <RiFacebookBoxFill className="text-3xl" />
          </a>
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="contact-icon"
          >
            <RiGithubFill className="text-3xl" />
          </a>
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="contact-icon"
          >
            <RiMailFill className="text-3xl" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
