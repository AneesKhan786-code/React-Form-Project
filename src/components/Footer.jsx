import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: "About Us", href: "#vision" },
    { label: "Admissions", href: "#admissions" },
    { label: "Faculty", href: "#teachers" },
    { label: "Contact", href: "#contact" },
  ]

  const contactInfo = [
    { label: "📧 info@eliteacademy.edu", href: "mailto:info@eliteacademy.edu" },
    { label: "📞 +92-300-1234567", href: "tel:+923001234567" },
    { label: "📍 Karachi, Pakistan", href: "#" },
  ]

  const socialLinks = [
    { label: "Facebook", href: "#" },
    { label: "Twitter", href: "#" },
    { label: "LinkedIn", href: "#" },
  ]

  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold text-sm">EA</div>
              <h3 className="font-bold text-lg">Elite Academy</h3>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Providing quality education and character development since 2010. Committed to nurturing tomorrow's
              leaders.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-base">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer-link text-sm hover:text-accent transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-bold mb-4 text-base">Contact</h4>
            <ul className="space-y-2">
              {contactInfo.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="footer-link text-sm hover:text-accent transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold mb-4 text-base">Hours</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="font-medium">Mon - Fri:</span>
                <p className="text-primary-foreground/80">8:00 AM - 4:00 PM</p>
              </li>
              <li>
                <span className="font-medium">Saturday:</span>
                <p className="text-primary-foreground/80">9:00 AM - 1:00 PM</p>
              </li>
              <li>
                <span className="font-medium">Sunday:</span>
                <p className="text-primary-foreground/80">Closed</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-primary-foreground/80">
              &copy; {currentYear} Elite Academy. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="footer-link px-3 py-2 hover:bg-primary-foreground/10 rounded-lg transition-colors text-sm font-medium"
                  title={social.label}
                  aria-label={social.label}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
