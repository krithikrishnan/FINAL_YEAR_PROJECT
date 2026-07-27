function Layout({children}) {

return (
    <>
        <Navbar />

        <Sidebar />

        <div className="main-content">
            {children}
        </div>

    </>
)

}