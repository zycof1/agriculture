function Navbar() {
    const menuItems = [
        { name: 'Home', active: false },
        { name: 'About', active: false },
        { name: 'Services', active: false },
        { name: 'Projects', active: true },
        { name: 'News', active: false },
        { name: 'Shop', active: false },
        { name: 'Contact', active: false }
    ]

    return (
        <nav className="navbar">
            {menuItems.map((item, index) => (
                <a
                    key={index}
                    href="#"
                    className={item.active ? 'active' : ''}
                >
                    {item.name}
                </a>
            ))}
        </nav>
    )
}

export default Navbar
