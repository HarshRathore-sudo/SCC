import sccLogo from '../assets/SCC_logo.png';
import ytMusicLogo from '../assets/icons8-youtube-music.svg';
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter, FaSpotify, FaApple, FaMusic } from 'react-icons/fa';

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/shillongchamberchoir",
    icon: <FaFacebook />,
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@ShillongChamberChoir",
    icon: <FaYoutube />,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/shillongchamberchoir",
    icon: <FaInstagram />,
  },
  {
    name: "X (Twitter)",
    url: "https://x.com/Shillong_SCC",
    icon: <FaTwitter />,
  },
];

const streamingLinks = [
  {
    name: "Spotify",
    url: "https://open.spotify.com/artist/7gkmvNNfD8KJXAwePUNpDU",
    icon: <FaSpotify />,
  },
  {
    name: "Apple Music",
    url: "https://music.apple.com/us/artist/shillong-chamber-choir/912008663",
    icon: <FaApple />,
  },
  {
    name: "YouTube Music",
    url: "https://music.youtube.com/channel/UCyEZvbsFMbECXQ0ui5WamlA",
    icon: <img src={ytMusicLogo} alt="YouTube Music" className="custom-icon" />,
  },
  {
    name: "Gaana",
    url: "https://gaana.com/artist/shillong-chamber-choir",
    icon: <FaMusic />,
  },
];


function Footer() {
    return (
        <footer className="footer">
            <img src={sccLogo} alt="Shillong Chamber Choir" className="footer-logo-image" />
            <div className="footer-content">
                <p className="footer-logo">Shillong Chamber Choir</p>
                <p>&copy; 2026 Shillong Chamber Choir. All Rights Reserved.</p>
                <p>Celebrating 25 Years of Harmony (2001–2026)</p>
            </div>
            <div className="footer-links">
                <div className="social-links">
                <p className="footer-logo">Connect With Us</p>
                    <div className="social-icons-grid">
                    {socialLinks.map((link) => (
                        <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" title={link.name}>
                            {link.icon}
                        </a>
                    ))}
                    </div>
                </div>
                <div className="social-links">
                <p className="footer-logo">Stream Our Music</p>
                   <div className="social-icons-grid">
                    {streamingLinks.map((link) => (
                        <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" title={link.name}>
                            {link.icon}
                        </a>
                    ))}
                   </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
