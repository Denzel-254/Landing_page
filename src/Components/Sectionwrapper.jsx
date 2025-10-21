function SectionWrapper({ children, className }) {
    return (
        <section className={`max-w-7xl mx-auto px-6 py-16 ${className}`}>
            {children}
        </section>
    )


}

export default SectionWrapper;