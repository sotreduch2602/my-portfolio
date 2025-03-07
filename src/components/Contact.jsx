import { RiFacebookBoxFill, RiGithubFill, RiMailFill } from "@remixicon/react";
import gsap from "gsap";
import { useEffect, useRef } from "react";

const Contact = () => {
  const contactRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-txt", {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".contact-icon", {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
        stagger: 0.4,
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, contactRef);

    return () => ctx.revert();
  }, []);
  return (
    <section className="py-16" id="contact" ref={contactRef}>
      <div className="px-4 text-center">
        <h2 className="mb-8 text-3xl font-medium lg:text-4xl">Contact</h2>
        <p className="contact-txt mb-4 text-lg lg:text-xl">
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
