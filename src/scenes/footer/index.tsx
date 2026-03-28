import Logo from "@/assets/Logo-A.png";

const Footer = () => {
  return (
    <footer className="bg-primary-100 py-16">
      <div className="justify-content mx-auto w-5/6 gap-16 md:flex">
        <div className="mt-16 basis-1/2 md:mt-0">
          <img alt="logo" src={Logo} />
          <p className="my-5">
            Przekształć swoje ciało i umysł dzięki moim profesjonalnie przygotowanym programom 
            fitness i poradom żywieniowym.
          </p>
          <p>© GiorgiB.</p>
        </div>
        <div className="mt-16 basis-1/4 md:mt-0">
          <h4 className="font-bold">Obserwuj mnie</h4>
          <p className="my-5"></p>
          <a 
          href="https://www.instagram.com/https://www.instagram.com/aniciorrr_do_gory_nogami" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-pink-500 transition-colors"
        >
          Instagram
        </a>
        </div>
        <div className="mt-16 basis-1/4 md:mt-0">
          <h4 className="font-bold">Kontakt</h4>
          <p className="my-5"></p>
          <p>
            <a 
            href="tel:+48513492525" 
            className="hover:text-pink-500 transition-colors"
            >
              +48 513 492 525
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;