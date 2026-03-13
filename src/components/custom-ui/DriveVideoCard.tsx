'use client';
import React, { useState, useEffect } from "react";
import { PlayCircle, HardDrive } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

interface DriveVideoCardProps {
    caption: string;
    driveLink: string;
}

export default function DriveVideoCard({ caption, driveLink }: DriveVideoCardProps) {
    const [imageError, setImageError] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    // --- LOGIC HISTORY BROWSER (Back Button) ---
    useEffect(() => {
        const handlePopState = () => {
            setIsOpen(false);
        };
        window.addEventListener('popstate', handlePopState);
        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, []);

    const handleOpenModal = () => {
        window.history.pushState(null, "", window.location.href);
        setIsOpen(true);
    };

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            window.history.back();
        }
    };

    // --- Helper Get File ID ---
    const getFileId = (url: string) => {
        try {
            const idMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
            return idMatch ? idMatch[1] : null;
        } catch (e) {
            return null;
        }
    };

    const fileId = getFileId(driveLink);

    // KEMBALI KE PREVIEW (IFRAME) - LEBIH STABIL
    const embedUrl = fileId ? `https://drive.google.com/file/d/${fileId}/preview` : null;

    const thumbnailUrl = fileId
        ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w640`
        : "";

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <div
                onClick={handleOpenModal}
                className="block w-full sm:max-w-[320px] group outline-none cursor-pointer text-left"
            >
                <Card className="border-0 shadow-none bg-transparent space-y-3">
                    {/* Thumbnail */}
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                        {!imageError && thumbnailUrl && (
                            <img
                                src={thumbnailUrl}
                                alt={caption}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                onError={() => setImageError(true)}
                                referrerPolicy="no-referrer"
                                loading="lazy"
                            />
                        )}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/30">
                            <PlayCircle className="w-12 h-12 text-white/80 group-hover:text-white transition-colors" />
                        </div>
                        <Badge variant="secondary" className="absolute top-2 right-2 gap-1 bg-black/60 text-white backdrop-blur-md border-none shadow-sm pointer-events-none z-10">
                            <HardDrive className="w-3 h-3" />
                            <span className="text-[10px] font-bold">DRIVE</span>
                        </Badge>
                    </div>

                    <div className="flex gap-3 px-1">
                        <div className="flex flex-col gap-1">
                            <h3 className="text-base font-semibold leading-snug line-clamp-2 text-foreground">
                                {caption}
                            </h3>
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <PlayCircle className="w-4 h-4" />
                                <span>Putar Video</span>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* ISI MODAL */}
            <DialogContent className="sm:max-w-[850px] p-0 bg-black border-slate-800 overflow-hidden">
                <DialogHeader className="sr-only">
                    <DialogTitle>{caption}</DialogTitle>
                </DialogHeader>
                <div className="relative w-full pb-[56.25%] bg-black">
                    {embedUrl ? (
                        <iframe
                            src={embedUrl}
                            className="absolute top-0 left-0 w-full h-full"
                            allow="autoplay; encrypted-media; fullscreen"
                            allowFullScreen
                            title={caption}
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-white">
                            <p>Link Video rusak atau tidak valid</p>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}