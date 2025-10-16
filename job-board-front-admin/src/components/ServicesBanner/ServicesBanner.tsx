import React from "react";

interface ServicesBannerProps {
    services: string[];
}

const ServicesBanner: React.FC<ServicesBannerProps> = ({
    services,
} : ServicesBannerProps) => {
    for (let i = 0; i < 1; i++) {
      services.push(...services);
    }

    return (
        <div
            className="relative z-0 overflow-hidden flex min-h-15 sm:min-h-20 bg-secondary title text-2xl md:text-4xl text-light-text">
            <div className="flex flex-row items-center justify-center flex-1 gap-40 animate-marquee">
                {
                    services.map((service, index) => (
                        <div
                            key={`service-${index}`}
                            className={`flex flex-row items-center justify-center gap-40`}
                        >
                            <i className="fa-solid fa-asterisk"/>
                            <p>
                                {service}
                            </p>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default ServicesBanner;