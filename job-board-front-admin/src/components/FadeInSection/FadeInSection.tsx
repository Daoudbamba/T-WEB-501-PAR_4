import { useEffect, useRef, useState } from "react";

function FadeInSection({ children }) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(ref.current!); // 👈 Stopper après la première apparition
                }
            },
            { threshold: 0.2 } // 20% visible avant de déclencher
        );

        observer.observe(ref.current!);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`transition-all duration-700 ease-out transform ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
            {children}
        </div>
    );
}

export default FadeInSection;
