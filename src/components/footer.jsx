import { Link } from 'react-router-dom'
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react"

const footerLinks = {
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
  },
  markets: {
    title: "Markets",
    links: [
      { label: "Stocks", href: "/markets/stocks" },
      { label: "Indices", href: "/markets/indices" },
      { label: "Commodities", href: "/markets/commodities" },
      { label: "Currency", href: "/markets/currency" },
    ],
  },
  accounts: {
    title: "Accounts",
    links: [
      { label: "User Account", href: "/accounts/user" },
      { label: "Demo Account", href: "/accounts/demo" },
      { label: "Broker Program", href: "/broker-program" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Terms & Conditions", href: "/legal/terms-and-conditions" },
      { label: "Risk Disclosure", href: "/legal/risk-disclosure" },
    ],
  },
}

export function Footer() {
  return (
    <footer className="bg-deep-blue text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Logo Column */}
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
            <Link to="/" className="flex items-center mb-6">
              <img 
                src="/images/stockex_logo.png" 
                alt="STOCKEX" 
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm text-white/60 mb-6">
              Trade India's Financial Markets
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, index) => (
                <Link
                  key={index}
                  to="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-yellow-accent hover:text-deep-blue transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <Link to={link.href} className="text-sm text-white/60 hover:text-yellow-accent transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Warning */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white/5 rounded-xl p-6">
            <h5 className="font-semibold text-sm mb-2 text-yellow-accent">Risk Warning</h5>
            <p className="text-xs text-white/60 leading-relaxed">
              Trading in financial markets involves substantial risk of loss and is not suitable for all investors. The high degree of leverage can work against you as well as for you. Before deciding to trade, you should carefully consider your investment objectives, level of experience, and risk appetite. You should be aware of all the risks associated with trading and seek advice from an independent financial advisor if you have any doubts.
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-xs text-white/40 text-center">
            © {new Date().getFullYear()} STOCKEX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
