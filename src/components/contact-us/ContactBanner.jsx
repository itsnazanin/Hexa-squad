
import ContactImg from "@/assets/images/contact.png";

function ContactBanner() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-0 px-5 sm:px-8 md:px-10 pt-8 md:pt-12 bg-gradient-to-r from-[#E3F2FD] to-[#FAFBFC] w-full min-h-[320px]">
      {/* Text */}
      <div className="w-full md:w-1/2 flex gap-3 items-center flex-col text-center">
        <h1 className="font-bold text-2xl sm:text-3xl lg:text-[40px] flex flex-wrap items-center justify-center">
          با ما در
          <span className="text-[#2196F3] px-2">
            ارتباط
          </span>
          باشید!
        </h1>

        <p className="text-sm sm:text-base text-center leading-7">
          هر سوالی دارید، ما اینجا هستیم تا به شما کمک کنیم.
        </p>
      </div>

      {/* Image */}
      <div className="w-full md:w-1/2 flex items-center justify-center">
        <img
          className="w-[180px] sm:w-[220px] md:w-[240px] lg:w-[260px] max-w-full object-contain"
          src={ContactImg}
          alt="contact image"
        />
      </div>
    </div>
  );
}

export default ContactBanner;
