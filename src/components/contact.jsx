function Contact() {
  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-16 py-28">

      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Contact
        </h1>

        <p className="text-gray-400 text-lg leading-relaxed mb-12">
          Thank you for your interest in Blaze.
        </p>


        {/* Project Contact */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            About Contacting the Developer
          </h2>

          <p className="text-gray-400 leading-relaxed mb-4">
            Blaze is an independent personal project created for educational
            and development purposes. The developer has chosen to remain
            anonymous and does not intend to publicly associate their personal
            identity with this project.
          </p>

          <p className="text-gray-400 leading-relaxed">
            There is currently no intention to publicly launch, commercialize,
            or operate Blaze as a public streaming service. The project is
            primarily intended for learning, experimentation, and demonstrating
            web development skills.
          </p>
        </section>


        {/* Feedback */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            Feedback & Suggestions
          </h2>

          <p className="text-gray-400 leading-relaxed">
            If this project is being demonstrated to you privately and you
            have feedback about the interface, functionality, or overall
            experience, your suggestions are always welcome.
          </p>
        </section>


        {/* Privacy */}
        <section className="mb-12 border border-white/10 rounded-2xl p-6 bg-white/5">
          <h2 className="text-2xl font-semibold mb-4">
            Privacy
          </h2>

          <p className="text-gray-400 leading-relaxed mb-4">
            The developer's personal identity and private contact information
            are intentionally not displayed on this page.
          </p>

          <p className="text-gray-400 leading-relaxed">
            This is a deliberate choice because Blaze is a personal project
            with no intention of becoming a publicly operated or commercial
            service.
          </p>
        </section>


        {/* Project Status */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">
            Project Status
          </h2>

          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/10">
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
            <span className="text-gray-300">
              Personal / Educational Project
            </span>
          </div>
        </section>

      </div>
    </div>
  );
}

export default Contact;
