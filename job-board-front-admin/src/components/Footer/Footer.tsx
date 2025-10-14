function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="h-20 flex items-center justify-center bg-secondary">
            <p className="body-highlight sm:title text-light-text">
                © {year}, Dazu/Crisx. Tous droits réservés.
            </p>
        </footer>
    )
}

export default Footer;