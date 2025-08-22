import React, { useState } from "react";
import star from "../assets/staricon.png";
import payment from "../assets/Online payment_Two Color(1).png";

const Number = ({ numbers }) => {
  const [select, setSelect] = useState(null);
  const [submit, setSubmit] = useState(false);

  function handleSubmit() {
    if (select !== null) {
      setSubmit(true);
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="h-[360px] w-[350px] bg-gradient-to-b from-[#232A34] to-[#181E27] border rounded-[15px] p-[24px]">
        {!submit ? (
          <>
            <img src={star} className="mb-[24px]" alt="star" />
            <div className="text1 mb-[16px]">How did we do?</div>
            <div className="text2 mb-[16px]">
              Please let us know how we did with your support request. All
              feedback is appreciated to help us improve our offering!
            </div>

      
            <div className="grid grid-cols-5 gap-2 mb-[16px]">
              {numbers.map((num, index) => (
                <div
                  key={index}
                  className={`rounded-full w-[42px] h-[42px] flex items-center justify-center cursor-pointer transition
                    ${
                      select === num
                        ? "bg-orange-500 text-white"
                        : "bg-[#262E38] text-[#979797] hover:bg-orange-500 hover:text-white"
                    }`}
                  onClick={() => setSelect(num)}
                >
                  {num}
                </div>
              ))}
            </div>

           
            <button
              onClick={handleSubmit}
              className="bg-orange-500 w-full py-[12px] rounded-[22px] text-gray-950 hover:bg-white transition"
            >
              SUBMIT
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <img src={payment} alt="thank you" className="mb-4" />
            <div className="text-orange-500 mb-2">
              You selected {select} out of 5
            </div>
            <h2 className="text-white text-lg mb-2">Thank you!</h2>
            <p className="text-[#979797]">
              We appreciate you taking the time to give a rating. If you ever
              need more support, don’t hesitate to get in touch!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Number;
