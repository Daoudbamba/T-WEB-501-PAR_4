import React, {useEffect, useRef} from "react";

interface AnimatedNumberProps {
    title: string;
    count: number;
    maxCount: number;
    suffix?: string;
}


const AnimatedNumber : React.FC<AnimatedNumberProps> = ({
    title,
    count,
    maxCount,
    suffix = "+",
} : AnimatedNumberProps) => {
    const countRef = useRef<HTMLParagraphElement>(null);
    const ref = useRef<HTMLDivElement>(null);


    useEffect(() => {
        function animateCountUp(target : Element, duration : number) {
            let currentCount = 0;
            const increment = Math.ceil(count / (duration /10));

            const interval = setInterval(() => {
                currentCount += increment;
                if (currentCount >= count) {
                    clearInterval(interval);
                    currentCount = count;
                    target.textContent = currentCount + suffix;
                } else {
                    target.textContent = `${currentCount}`;
                }
            }, 10);
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    const countNode = countRef.current;

                    if(!countNode)
                        return;

                    animateCountUp(countNode, 100000);

                    observer.unobserve(ref.current!);
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(ref.current!);
        return () => observer.disconnect();
    }, [maxCount, count, suffix]);

    return (
        <div ref={ref}>
            <p ref={countRef} className="body-highlight text-6xl text-accent">30+</p>
            <p className="body">{title}</p>
        </div>
    );
};

export default AnimatedNumber;