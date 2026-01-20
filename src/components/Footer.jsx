import sccLogo from '../assets/SCC_logo.png';

function Footer() {
    return (
        <footer className="footer">
            <img src={sccLogo} alt="Shillong Chamber Choir" className="footer-logo-image" />
            <div className="footer-content">
                <p className="footer-logo">Shillong Chamber Choir</p>
                <p>&copy; 2026 Shillong Chamber Choir. All Rights Reserved.</p>
                <p>Celebrating 25 Years of Harmony (2001–2026)</p>
            </div>
        </footer>
    );
}

export default Footer;
