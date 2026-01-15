import Link from 'next/link'
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Tech kamau</h3>
            <p className="text-gray-400">
              Data Analyst & Economic Graduate passionate about transforming data into insights.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-400 hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/cv" className="text-gray-400 hover:text-white transition-colors">
                  CV
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <a
                href="mailto:kamauthetech@gmail.com"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <FaEnvelope className="mr-2" />
                kamauthetech@gmail.com
              </a>
              <a
                href="https://wa.me/254799408319"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <FaWhatsapp className="mr-2" />
                +254 799 408 319
              </a>
              <a
                href="https://github.com/oness12"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <FaGithub className="mr-2" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/onesmas-muchiri-b4aa60284/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <FaLinkedin className="mr-2" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Tech kamau. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

