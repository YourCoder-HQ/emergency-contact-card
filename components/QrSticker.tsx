"use client";
import React, { forwardRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Phone } from 'lucide-react';

interface QrStickerProps {
    phone: string;
}

const QrSticker = forwardRef<HTMLDivElement, QrStickerProps>(({ phone }, ref) => {
    return (
        <div
            ref={ref}
            className="w-[340px] bg-[#c1121f] rounded-[45px] p-4 shadow-2xl flex flex-col items-center"
        >
            <div className="bg-white w-full rounded-[40px] pt-10 pb-6 px-5 flex flex-col items-center shadow-inner">

                {/* QR Container with Red Brackets */}
                <div className="relative p-6 mb-2">
                    <div className="absolute top-0 left-0 w-10 h-10 border-t-[6px] border-l-[6px] border-[#c1121f] rounded-tl-2xl"></div>
                    <div className="absolute top-0 right-0 w-10 h-10 border-t-[6px] border-r-[6px] border-[#c1121f] rounded-tr-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-10 h-10 border-b-[6px] border-l-[6px] border-[#c1121f] rounded-bl-2xl"></div>
                    <div className="absolute bottom-0 right-0 w-10 h-10 border-b-[6px] border-r-[6px] border-[#c1121f] rounded-br-2xl"></div>

                    <QRCodeCanvas
                        value={phone ? `tel:+91${phone}` : "tel:+919999999999"}
                        size={170}
                        level={"H"}
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-8 w-full px-2">
                    <div className="flex-1 bg-[#c1121f] py-3 rounded-2xl flex items-center justify-center gap-2 text-white font-bold text-sm shadow-md">
                        <Phone size={18} fill="white" /> Call
                    </div>
                    <div className="flex-1 bg-[#c1121f] py-3 rounded-2xl flex items-center justify-center gap-2 text-white font-bold text-sm shadow-md">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                        </svg>
                        Message
                    </div>
                </div>

                {/* Google Lens Logo */}
                <div className="mt-8 flex flex-col items-center">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjHJ5Gd3gSO2sBpDkM70Ab9a8G_3e5s35KHA&s"
                        alt="Google Lens"
                        className="w-10 h-10 mb-2 object-contain"
                    />
                    <p className="text-[14px] text-[#c1121f] font-serif font-bold italic tracking-tight">
                        Scan using camera / Qr scanner
                    </p>
                </div>
            </div>

            {/* Bottom Heading */}
            <div className="text-center py-7 text-white w-full">
                <h2 className="text-[32px] font-serif font-medium leading-none mb-1 tracking-tight">Emergency Contacts</h2>
                <p className="text-[32px] font-serif font-medium leading-none tracking-tight">Owner</p>
            </div>
        </div>
    );
});

QrSticker.displayName = "QrSticker";
export default QrSticker;