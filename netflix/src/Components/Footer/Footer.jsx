import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { Box, Link, Typography } from '@mui/material';
import './Footer.css';

const footerLinks = [
  { label: 'Audio Description', href: 'https://help.netflix.com/' },
  { label: 'Help Center', href: 'https://help.netflix.com/' },
  { label: 'Gift Cards', href: 'https://www.netflix.com/gift-cards' },
  { label: 'Media Center', href: 'https://media.netflix.com/' },
  { label: 'Investor Relations', href: 'https://ir.netflix.net/' },
  { label: 'Jobs', href: 'https://jobs.netflix.com/' },
  { label: 'Terms of Use', href: 'https://www.netflix.com/legal/termsofuse' },
  { label: 'Privacy', href: 'https://www.netflix.com/privacy' },
  { label: 'Legal Notices', href: 'https://www.netflix.com/legal/notices' },
  { label: 'Cookie Preferences', href: 'https://www.netflix.com/privacy/cookie-preferences' },
  { label: 'Corporate Information', href: 'https://about.netflix.com/' },
  { label: 'Contact Us', href: 'https://help.netflix.com/contactus' },
];

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/netflix', Icon: FacebookIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/netflix/', Icon: InstagramIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/@Netflix', Icon: YouTubeIcon },
];

function Footer() {
  return (
    <Box component="footer" className="netflix-footer">
      <Box className="footer-content">
        <Box className="footer-social-links" aria-label="Netflix social media">
          {socialLinks.map(({ label, href, Icon }) => (
            <Link
              key={label}
              className="footer-social-link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
            >
              <Icon />
            </Link>
          ))}
        </Box>

        <Box component="nav" aria-label="Footer navigation">
          <Box component="ul" className="footer-link-grid">
            {footerLinks.map(({ label, href }) => (
              <li key={label}>
                <Link
                  className="footer-link"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </Link>
              </li>
            ))}
          </Box>
        </Box>

       
      </Box>
    </Box>
  );
}

export default Footer;