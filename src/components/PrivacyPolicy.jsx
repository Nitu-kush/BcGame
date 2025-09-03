import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function PrivacyPolicy() {
  return (
    <nav>
      <div className="bg-gradient-to-br from-green-800 to-green-950  flex flex-col items-center px-8 py-12 text-white">
        <h1 className="text-4xl font-bold mb-8 text-center">Privacy Policy </h1>

        <div className="max-w-3xl mx-auto space-y-6 text-left">
          <p>Welcome to BC Game. Your privacy is very important to us.</p>

          <p>
            We do not collect any personal information such as your name, email,
            or sensitive data unless you voluntarily provide it to us. We may
            collect non-personal information like your browser type, device
            details, and website usage to help improve our services.
          </p>

          <p>
            Our website uses cookies to enhance your experience. You can disable
            cookies through your browser settings, but some features of the
            website may not function properly.
          </p>

          <p>
            We use third-party tools like Google Analytics to analyze website
            traffic and user behavior. We do not share or sell your personal
            information to any third parties.
          </p>
          <p>
            We take reasonable technical and organizational measures to protect
            your information; however, no online system can be completely
            secure.
          </p>
        </div>
      </div>
    </nav>
  );
}

export default PrivacyPolicy;
