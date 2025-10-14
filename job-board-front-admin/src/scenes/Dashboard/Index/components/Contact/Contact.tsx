import {type FormEventHandler, useRef, useState} from "react";
import ReCAPTCHA from "react-google-recaptcha";
import {sendMail} from "../../../../../services/common/api";

function Contact () {
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        message: "",
        surprise: ""
    });
    const [captchaValue, setCaptchaValue] = useState<unknown>(null);
    const [status, setStatus] = useState("");
    const [error, setError] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        console.log(formData)
    };

    const handleCaptchaChange = (value : unknown) => {
        setCaptchaValue(value);
    };


    const handleSubmit : FormEventHandler = async (e) => {
        e.preventDefault();

        const formNode = formRef.current;

        if(!formNode)
            return;

        if(!captchaValue) {
            setStatus("Veuillez valider le reCAPTCHA avant d'envoyer le message");
            setError(true);
            return;
        }

        try {
            setStatus(
                await sendMail({
                    ...formData,
                    "g-recaptcha-response": captchaValue // Et pas captcha ><
                })
            );
            formNode.reset();
            setError(false);
        }
        catch (e) {
            setStatus(e.message);
            setError(true);
        }
    }


    return (
        <section id='contact' className="flex flex-col flex-1 px-13 sm:px-20 py-10 text-light-text">
            <h2 className="title text-4xl underline">Contact</h2>
            <p className="body mt-4">
                Laissez-moi, un mail. Je vous répondrai dès que possible 😉.
            </p>
            <form
                ref={formRef}
                onSubmit={handleSubmit}
                action="#"
                className="grid grid-cols-auto sm:grid-cols-2 gap-5"
            >
                {status &&
                    <div className={`
                        sm:col-span-2 p-4 mt-4  rounded-lg dark:bg-gray-800 text-sm 
                        ${
                            error 
                                ? "text-red-800 bg-red-50 dark:text-red-400" 
                                : "text-green-800 bg-green-50 dark:text-green-400"
                        }
                     `}
                     role="alert"
                    >
                        <span className="font-medium">{status}</span>
                    </div>
                }
                <div className="flex flex-col">
                    <label htmlFor="last_name" className="body-highlight p-4">Nom</label>
                    <input id="last_name" name="last_name" type="text" className="body bg-secondary p-4 rounded-xl"
                           placeholder="John" onChange={handleChange} value={formData.last_name} maxLength={25} required/>
                </div>
                <div className="flex flex-col">
                    <label htmlFor="first_name" className="body-highlight p-4">Prénom</label>
                    <input id="first_name" name="first_name" type="text" className="body bg-secondary p-4 rounded-xl"
                           placeholder="Doe" onChange={handleChange} value={formData.first_name} maxLength={100}/>
                </div>
                <div className="flex flex-col sm:col-span-2">
                    <label htmlFor="email" className="body-highlight p-4">Email</label>
                    <input id="email" name="email" type="email" className="body bg-secondary p-4 rounded-xl"
                           placeholder="johndoe@gmail.com" onChange={handleChange} value={formData.email} required/>
                </div>
                <div className="flex flex-col sm:col-span-2">
                    <label htmlFor="message" className="body-highlight p-4">Message</label>
                    <textarea id="message" name="message" className="body bg-secondary p-4 rounded-xl"
                              rows={5} onChange={handleChange} value={formData.message} required>
                    </textarea>
                </div>
                <div className="hidden">
                    <input type="text" name="surprise" onChange={handleChange} value={formData.surprise}/>
                </div>
                <div className="mx-auto sm:col-span-2">
                    <ReCAPTCHA
                        sitekey={import.meta.env.VITE_RECAPTCHA_PUBLIC_KEY}
                        onChange={handleCaptchaChange}
                    />
                </div>
                <button type="submit" className="body-highlight cta-button mx-auto sm:col-span-2">
                    Envoyer
                </button>
            </form>
        </section>
    );
}

export default Contact;