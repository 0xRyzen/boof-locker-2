import { motion } from "motion/react";
import { Sparkles, Shield, Zap, Gift, Heart, Twitter, Instagram, Youtube, MessageCircle } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: "Browse Cases", href: "#" },
      { name: "Battle Mode", href: "#" },
      { name: "Leaderboard", href: "#" },
      { name: "Fair Play", href: "#" },
    ],
    support: [
      { name: "Help Center", href: "#" },
      { name: "FAQ", href: "#" },
      { name: "Contact Us", href: "#" },
      { name: "Terms of Service", href: "#" },
    ],
    company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Privacy Policy", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: MessageCircle, href: "#", label: "Discord" },
  ];

  const features = [
    { icon: Shield, text: "Provably Fair" },
    { icon: Zap, text: "Instant Delivery" },
    { icon: Gift, text: "Best Odds" },
    { icon: Heart, text: "Trusted by 1M+" },
  ];

  return (
    <footer 
      className="relative mt-24 border-t overflow-hidden"
      style={{
        background: 'var(--lootbox-bg-secondary)',
        borderColor: 'var(--lootbox-border)',
      }}
    >
      {/* Decorative gradient background */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 50%, #ec4899 100%)',
        }}
      />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 lootbox-grid-bg opacity-5" />

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        {/* Top section with features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 mb-12 border-b"
          style={{ borderColor: 'var(--lootbox-border)' }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.2))',
                  border: '1px solid var(--lootbox-border)',
                }}
              >
                <feature.icon 
                  className="w-6 h-6"
                  style={{ color: 'var(--lootbox-accent)' }}
                />
              </motion.div>
              <span 
                className="text-sm"
                style={{ 
                  color: 'var(--lootbox-text-secondary)',
                  fontWeight: 600,
                }}
              >
                {feature.text}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
                }}
              >
                <Sparkles className="w-6 h-6 text-white" />
              </motion.div>
              <span 
                className="font-black tracking-tight"
                style={{ 
                  fontSize: '1.5rem',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                BOOF-LOCKER
              </span>
            </motion.div>
            <p 
              className="mb-6 max-w-sm"
              style={{ 
                color: 'var(--lootbox-text-secondary)',
                fontSize: '0.875rem',
                lineHeight: 1.6,
              }}
            >
              The ultimate lootbox experience. Unbox premium items, compete in battles, and win big! 
              Join millions of users worldwide in the most exciting unboxing platform.
            </p>
            
            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
                  style={{
                    background: 'var(--lootbox-bg-tertiary)',
                    border: '1px solid var(--lootbox-border)',
                    color: 'var(--lootbox-text-secondary)',
                  }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h3 
                className="mb-4 capitalize"
                style={{ 
                  color: 'var(--lootbox-text-primary)',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  letterSpacing: '0.05em',
                }}
              >
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="inline-block transition-colors"
                      style={{ 
                        color: 'var(--lootbox-text-secondary)',
                        fontSize: '0.875rem',
                      }}
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom section */}
        <div 
          className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'var(--lootbox-border)' }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ 
              color: 'var(--lootbox-text-secondary)',
              fontSize: '0.875rem',
            }}
          >
            © {currentYear} BOOF-LOCKER. All rights reserved.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
            style={{ 
              color: 'var(--lootbox-text-secondary)',
              fontSize: '0.875rem',
            }}
          >
            <a href="#" className="hover:underline">Privacy</a>
            <span>•</span>
            <a href="#" className="hover:underline">Terms</a>
            <span>•</span>
            <a href="#" className="hover:underline">Cookies</a>
          </motion.div>
        </div>

        {/* Age disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 p-4 rounded-xl text-center"
          style={{
            background: 'var(--lootbox-bg-tertiary)',
            border: '1px solid var(--lootbox-border)',
          }}
        >
          <p 
            style={{ 
              color: 'var(--lootbox-text-secondary)',
              fontSize: '0.75rem',
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: 'var(--lootbox-text-primary)' }}>18+ Only.</strong> 
            {' '}This site contains simulated gambling. Always play responsibly and within your means. 
            If you or someone you know has a gambling problem, please seek help.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
