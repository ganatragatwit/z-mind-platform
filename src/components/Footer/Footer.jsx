import { Link } from 'react-router-dom';
import { SocialIcon } from 'react-social-icons';

const Footer = () => {
  return (
    <footer className="bg-[#081017] text-[#d6e9ff] py-12">
      <div className="mx-auto max-w-screen-xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <img src="/zcsif_official_logo.png" alt="Z-MIND logo" className="h-16 w-auto" />
            <div>
              <p className="text-lg font-semibold text-white">Z-MIND</p>
              <p className="text-sm text-[#9fc6f4]">A national digital mental health ecosystem for Zambia.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <SocialIcon url="https://www.linkedin.com/company/zambian-cyber-security-initiative-foundation-zcsif/posts/?feedView=all" style={{ height: 34, width: 34 }} className="!rounded-full" />
            <SocialIcon url="https://www.instagram.com/cyberzambia/" style={{ height: 34, width: 34 }} className="!rounded-full" />
            <SocialIcon url="mailto:tshinseki@zcsi-foundation.org" style={{ height: 34, width: 34 }} className="!rounded-full" />
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-xl font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#b8d5ff]">
              <li><Link to="/about-us" className="hover:text-white">About Us</Link></li>
              <li><Link to="/book-session" className="hover:text-white">Find Support</Link></li>
              <li><Link to="/blogs" className="hover:text-white">Blogs & Stories</Link></li>
              <li><Link to="/more" className="hover:text-white">More</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Support</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#b8d5ff]">
              <li><Link to="/who-needs-help" className="hover:text-white">Who Needs Help?</Link></li>
              <li><Link to="/book-session" className="hover:text-white">Book a Session</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#b8d5ff]">
              <li><Link to="/dream-analyzer" className="hover:text-white">AI Dream Analyzer</Link></li>
              <li><Link to="/audio-video-therapy" className="hover:text-white">Audio & Video Therapy</Link></li>
              <li><Link to="/digital-detox" className="hover:text-white">Digital Detox</Link></li>
              <li><Link to="/talk-with-ai" className="hover:text-white">Youth Corner</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Contact</h3>
            <p className="mt-4 text-sm text-[#b8d5ff]">Need support now? Reach out and we’ll connect you with the right resources.</p>
            <p className="mt-4 text-sm text-[#8fbfe8]">hello@zmind.org</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-sm text-[#8fbfe8]">
          © {new Date().getFullYear()} Z-MIND. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
